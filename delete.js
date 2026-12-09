import { del } from '@vercel/blob';
import { checkToken } from './_auth.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { token, urls } = req.body || {};
  if (!checkToken(token)) return res.status(401).json({ error: 'Unauthorized' });
  try {
    const list = (Array.isArray(urls) ? urls : []).filter((u) => typeof u === 'string' && u);
    if (list.length) await del(list);
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
