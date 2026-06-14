export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' });
  const { cover, secret } = req.body;
  if (!cover || !secret) return res.status(400).json({ error: 'Missing parameters' });
  const ZW_ZERO = '\u200B', ZW_ONE = '\u200C';
  let bin = '';
  for (let i = 0; i < secret.length; i++) bin += secret.charCodeAt(i).toString(2).padStart(8, '0');
  let hidden = '';
  for (let i = 0; i < bin.length; i++) hidden += (bin[i] === '0') ? ZW_ZERO : ZW_ONE;
  return res.status(200).json({ encoded: cover.charAt(0) + hidden + cover.slice(1) });
}
