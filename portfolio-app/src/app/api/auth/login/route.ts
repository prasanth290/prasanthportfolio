import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { setAdminSession, verifyPassword, hashPassword, isLegacyHash } from "@/lib/auth";
import { checkRateLimit, isBlockedByFailures, recordFailure, clearFailures } from "@/lib/rate-limit";

// The old built-in default password. It was shown publicly, so it is never accepted,
// even if it is still stored in the database. Set a real one with `npm run seed`
// (ADMIN_EMAIL / ADMIN_PASSWORD env vars).
const BLOCKED_PASSWORDS = new Set(["admin123"]);

// Failed logins allowed per IP and per email before a 15-minute lockout. Counted in the database,
// so the limit holds across all Vercel servers.
const MAX_FAILURES = 5;
const LOCKOUT_MS = 15 * 60 * 1000;

// Checked when the email doesn't exist, so the reply takes as long as a wrong password would
// and doesn't reveal which emails are registered.
const DUMMY_HASH = "scrypt$" + "0".repeat(32) + "$" + "0".repeat(128);

function tooManyAttempts() {
  return NextResponse.json({ error: "Too many failed attempts. Please try again in 15 minutes." }, { status: 429 });
}

export async function POST(req: Request) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "anonymous-ip";
    // Quick per-server burst guard; it also limits database lookups from one source.
    if (!checkRateLimit(`login:${ip}`, 20, LOCKOUT_MS).success) {
      return tooManyAttempts();
    }

    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }

    if (BLOCKED_PASSWORDS.has(password)) {
      return NextResponse.json(
        { error: "This default password is disabled. Set a new admin password with the seed script." },
        { status: 401 }
      );
    }

    const cleanEmail = String(email).toLowerCase().trim();
    const limitKeys = [`login-ip:${ip}`, `login-email:${cleanEmail}`];
    if (await isBlockedByFailures(limitKeys, MAX_FAILURES)) {
      return tooManyAttempts();
    }

    const user = await prisma.user.findUnique({ where: { email: cleanEmail } });
    const passwordOk = await verifyPassword(String(password), user?.passwordHash ?? DUMMY_HASH);

    if (!user || !passwordOk) {
      await recordFailure(limitKeys, LOCKOUT_MS);
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }

    await clearFailures(limitKeys);

    // Upgrade old SHA-256 hashes to scrypt on successful login.
    if (isLegacyHash(user.passwordHash)) {
      try {
        await prisma.user.update({
          where: { id: user.id },
          data: { passwordHash: await hashPassword(password) },
        });
      } catch (e) {
        console.warn("Could not upgrade password hash:", e);
      }
    }

    await setAdminSession({ id: user.id, email: user.email, name: user.name, role: user.role });

    return NextResponse.json({
      success: true,
      user: { id: user.id, email: user.email, name: user.name, role: user.role },
    });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ error: "Login failed. Please try again." }, { status: 500 });
  }
}
