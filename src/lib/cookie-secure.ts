/**
 * Flag `secure` untuk cookie sesi (admin & FASIH).
 *
 * - Default: mengikuti NODE_ENV (secure saat production) — perilaku lama.
 * - Deployment di LAN via HTTP (mis. PC server kantor / Docker internal):
 *   set env `COOKIE_SECURE=false`, karena browser menolak cookie Secure di HTTP.
 * - Deployment HTTPS (Supabase web / reverse proxy TLS): biarkan default,
 *   atau set eksplisit `COOKIE_SECURE=true`.
 */
export function isCookieSecure(): boolean {
  if (process.env.COOKIE_SECURE === 'true') return true;
  if (process.env.COOKIE_SECURE === 'false') return false;
  return process.env.NODE_ENV === 'production';
}
