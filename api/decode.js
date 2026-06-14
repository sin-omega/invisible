export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' });
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: 'Missing parameter' });
  const ZW_ZERO = '\u200B', ZW_ONE = '\u200C';
  let bin = '';
  for (let i = 0; i < text.length; i++) {
    if (text[i] === ZW_ZERO) bin += '0';
    else if (text[i] === ZW_ONE) bin += '1';
  }
  if (bin.length === 0) return res.status(200).json({ secret: '', message: 'No payload' });
  let msg = '';
  for (let i = 0; i < bin.length; i += 8) {
    const byte = bin.slice(i, i + 8);
    if (byte.length === 8) msg += String.fromCharCode(parseInt(byte, 2));
  }
  return res.status(200).json({ secret: msg });
}
