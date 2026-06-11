import { createServer } from 'node:http';

const port = Number(process.env.PORT) || 3000;

const server = createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok' }));
    return;
  }
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({
    message: 'Hello from your new SetCloud deployment',
    path: req.url,
    time: new Date().toISOString(),
  }));
});

server.listen(port, () => {
  console.log(`template-node-api listening on port ${port}`);
});
