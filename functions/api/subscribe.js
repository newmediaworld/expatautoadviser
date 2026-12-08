/**
 * Cloudflare Pages Function — POST /api/subscribe
 *
 * Thin Workers adapter around lib/subscribe-core.js (shared with the Vercel
 * function in api/subscribe.js). Same contract: POST JSON in, JSON out,
 * identical status codes and bodies; 405 + `Allow: POST` for other methods.
 *
 * Env vars (Cloudflare Pages → Settings → Variables and Secrets):
 *   BREVO_API_KEY              — Brevo master API key (set as a Secret)
 *   BREVO_EAA_PENDING_LIST_ID  — numeric list ID of EAA pending list
 */

import { handleSubscribe } from '../../lib/subscribe-core.js';

const json = (status, body, extraHeaders = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...extraHeaders },
  });

export async function onRequest(context) {
  const { request, env } = context;

  if (request.method !== 'POST') {
    return json(405, { error: 'Method not allowed' }, { Allow: 'POST' });
  }

  // Mirror Vercel's body parsing: JSON content-type is parsed (malformed JSON
  // → 500 UNHANDLED, as on Vercel); anything else yields an empty body, which
  // the core rejects with 400 "Invalid email".
  let body = {};
  const contentType = request.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    try {
      const text = await request.text();
      body = text ? JSON.parse(text) : {};
    } catch (err) {
      console.error('[subscribe] UNHANDLED:', err);
      return json(500, {
        error: 'Something went wrong. Please try again.',
        code: 'UNHANDLED',
      });
    }
  }

  const { status, body: out } = await handleSubscribe(body, env);
  return json(status, out);
}
