/**
 * Vercel Serverless Function — POST /api/subscribe
 *
 * Thin Vercel adapter. All logic (validation, Brevo contact create, magnet
 * delivery email, status codes and JSON shapes) lives in
 * lib/subscribe-core.js, which the Cloudflare Pages Function at
 * functions/api/subscribe.js also imports — so the two hosts cannot drift.
 *
 * Env vars required (set in Vercel):
 *   BREVO_API_KEY              — Brevo master API key
 *   BREVO_EAA_PENDING_LIST_ID  — numeric list ID of EAA pending list
 */

import { handleSubscribe } from '../lib/subscribe-core.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  let body;
  try {
    body = req.body || {};
  } catch (err) {
    // Vercel throws on access when the JSON body is malformed. Previously this
    // was inside the handler's try and surfaced as 500 UNHANDLED — keep that.
    console.error('[subscribe] UNHANDLED:', err);
    return res.status(500).json({
      error: 'Something went wrong. Please try again.',
      code: 'UNHANDLED',
    });
  }

  const { status, body: json } = await handleSubscribe(body, process.env);
  return res.status(status).json(json);
}
