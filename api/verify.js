import { checkToken } from './_auth.js';

export default function handler(req, res) {
  const { token } = req.body || {};
  if (!checkToken(token)) return res.status(401).json({ ok: false });
  res.json({ ok: true });
}
