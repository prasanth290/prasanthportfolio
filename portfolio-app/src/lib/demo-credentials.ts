// Older auto-filled projects stored this note even though the site has no login.
const NO_LOGIN_NOTE = /public live access/i;

/** Returns the demo login notes, or null when there is no real login to show. */
export function realDemoCredentials(value?: string | null): string | null {
  const text = value?.trim();
  return text && !NO_LOGIN_NOTE.test(text) ? text : null;
}
