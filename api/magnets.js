/**
 * Moved to lib/magnets.js (8 Dec 2026) so the Vercel function (api/) and the
 * Cloudflare Pages Function (functions/api/) share one copy. This re-export
 * keeps the old import path working. It has no default export — exactly as
 * before — so /api/magnets is not a working endpoint on either host.
 */
export * from '../lib/magnets.js';
