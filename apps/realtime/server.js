import { WebSocketServer } from 'ws';

const port = Number(process.env.PORT || 3001);
const wss = new WebSocketServer({ port });

const clients = new Set();

wss.on('connection', (ws) => {
  clients.add(ws);
  ws.send(JSON.stringify({ type: 'system.connected', message: 'NaRotta realtime online' }));

  ws.on('message', (message) => {
    const text = message.toString();
    for (const client of clients) {
      if (client.readyState === 1) {
        client.send(text);
      }
    }
  });

  ws.on('close', () => {
    clients.delete(ws);
  });
});

console.log(`NaRotta realtime running on :${port}`);
