import { put } from '@vercel/blob';
import { checkToken } from './_auth.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { token, config } = req.body || {};
  if (!checkToken(token)) return res.status(401).json({ error: 'লগইন মেয়াদ শেষ, আবার লগইন করুন' });
  try {
    await put('site-config.json', JSON.stringify(config || {}), {
      access: 'public',
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: 'application/json',
      cacheControlMaxAge: 0,
    });
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
