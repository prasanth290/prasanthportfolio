/**
 * Runs a lookup with a time limit and retries, and throws if every attempt fails.
 *
 * Use this when "not found" must be certain. Treating a slow database as "not found" makes Next.js
 * cache a 404 for a page that exists; throwing makes it keep serving the last good version instead.
 */
export async function queryOrThrow<T>(run: () => Promise<T>, attempts = 3, timeoutMs = 4000): Promise<T> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      return await Promise.race([
        run(),
        new Promise<never>((_, reject) => {
          timer = setTimeout(() => reject(new Error(`Query timed out after ${timeoutMs}ms`)), timeoutMs);
        }),
      ]);
    } catch (error) {
      lastError = error;
      console.warn(`[db] Lookup attempt ${attempt}/${attempts} failed:`, error);
    } finally {
      clearTimeout(timer);
    }
  }
  throw lastError;
}
