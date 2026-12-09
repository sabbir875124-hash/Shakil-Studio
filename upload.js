import { handleUpload } from '@vercel/blob/client';
import { checkToken } from './_auth.js';

export default async function handler(req, res) {
  try {
    const json = await handleUpload({
      body: req.body,
      request: req,
      onBeforeGenerateToken: async (pathname, clientPayload) => {
        if (!checkToken(clientPayload)) throw new Error('Unauthorized');
        return {
          addRandomSuffix: true,
          maximumSizeInBytes: 500 * 1024 * 1024, // সর্বোচ্চ 500MB
        };
      },
      onUploadCompleted: async () => {},
    });
    res.json(json);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}
