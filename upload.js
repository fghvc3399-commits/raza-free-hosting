export default function handler(req, res) {
  if (req.method === 'POST') {
    const html = req.body;
    const id = Math.floor(Math.random() * 100000);
    const url = `https://${req.headers.host}/site-${id}`;
    globalThis[id] = html;
    res.status(200).json({ url });
  } else {
    const id = req.url.split('/site-')[1];
    if (id && globalThis[id]) {
      res.setHeader('Content-Type', 'text/html');
      res.status(200).send(globalThis[id]);
    } else {
      res.status(404).send('<h1>404 Not Found</h1>');
    }
  }
}
