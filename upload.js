export default async function handler(req, res) {
  if (req.method !== 'POST')
    return res.status(405).json({ error: 'Only POST allowed' });

  const html = req.body;

  try {
    // create new bin on JSONBin
    const create = await fetch("https://api.jsonbin.io/v3/b", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Master-Key": process.env.JSONBIN_KEY
      },
      body: JSON.stringify({ html })
    });
    const data = await create.json();
    const id = data.metadata.id;
    const url = `${req.headers.origin}/site/${id}`;
    res.status(200).json({ url });
  } catch (err) {
    res.status(500).json({ error: "Failed to upload" });
  }
}
