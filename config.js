import { list } from '@vercel/blob';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const { blobs } = await list({ prefix: 'site-config.json' });
    if (!blobs.length) return res.json({});
    const r = await fetch(blobs[0].url + '?t=' + Date.now());
    res.json(await r.json());
  } catch (e) {
    res.json({});
  }
}
