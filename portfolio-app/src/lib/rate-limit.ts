import crypto from "crypto";
import { prisma } from "@/lib/db";

// Simple in-memory sliding window rate limiter for Next.js API routes

interface RateLimitStore {
  [ip: string]: { count: number; resetTime: number };
}

const store: RateLimitStore = {};

export function checkRateLimit(
  ip: string,
  limit: number = 5,
  windowMs: number = 60 * 1000
): { success: boolean; remaining: number; resetTime: number } {
  const now = Date.now();
  const record = store[ip];

  if (!record || record.resetTime < now) {
    store[ip] = {
      count: 1,
      resetTime: now + windowMs,
    };
    return { success: true, remaining: limit - 1, resetTime: now + windowMs };
  }

  if (record.count >= limit) {
    return { success: false, remaining: 0, resetTime: record.resetTime };
  }

  record.count += 1;
  return { success: true, remaining: limit - record.count, resetTime: record.resetTime };
}

// ── Persistent limiter for failed logins ───────────────────────────────────────────────────────────
// Vercel runs many short-lived servers, so the in-memory counter above resets often. Failed logins are
// therefore counted in the database (SiteSetting rows with a "_rl_" key prefix, so no schema change is
// needed). Keys are hashed, so raw IP addresses and emails are never stored.

export const RATE_LIMIT_KEY_PREFIX = "_rl_";

interface FailureRecord {
  count: number;
  resetAt: number;
}

function storageKey(key: string): string {
  return RATE_LIMIT_KEY_PREFIX + crypto.createHash("sha256").update(key).digest("hex").slice(0, 32);
}

async function readRecord(key: string): Promise<FailureRecord | null> {
  const row = await prisma.siteSetting.findUnique({ where: { key: storageKey(key) } });
  if (!row) return null;
  try {
    const rec = JSON.parse(row.value) as FailureRecord;
    return rec.resetAt > Date.now() ? rec : null;
  } catch {
    return null;
  }
}

// true if any of the keys has reached `limit` failures within the window.
export async function isBlockedByFailures(keys: string[], limit: number): Promise<boolean> {
  try {
    const records = await Promise.all(keys.map(readRecord));
    return records.some((r) => r !== null && r.count >= limit);
  } catch (e) {
    console.warn("[rate-limit] DB check failed, using in-memory limit only:", e);
    return false;
  }
}

export async function recordFailure(keys: string[], windowMs: number): Promise<void> {
  try {
    await Promise.all(
      keys.map(async (key) => {
        const current = await readRecord(key);
        const next: FailureRecord = current
          ? { count: current.count + 1, resetAt: current.resetAt }
          : { count: 1, resetAt: Date.now() + windowMs };
        const value = JSON.stringify(next);
        await prisma.siteSetting.upsert({
          where: { key: storageKey(key) },
          update: { value },
          create: { key: storageKey(key), value },
        });
      })
    );
  } catch (e) {
    console.warn("[rate-limit] Could not record failed login:", e);
  }
}

export async function clearFailures(keys: string[]): Promise<void> {
  try {
    await prisma.siteSetting.deleteMany({ where: { key: { in: keys.map(storageKey) } } });
  } catch (e) {
    console.warn("[rate-limit] Could not clear failed logins:", e);
  }
}
