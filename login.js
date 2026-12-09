import { checkPassword, makeToken } from './_auth.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { password } = req.body || {};
  if (!checkPassword(password)) {
    await new Promise((r) => setTimeout(r, 800)); // brute-force ধীর করার জন্য
    return res.status(401).json({ error: 'পাসওয়ার্ড ভুল' });
  }
  res.json({ token: makeToken() });
}
