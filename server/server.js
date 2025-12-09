import http from 'http';
import {initWebSocket} from './socket/socket.js';
import app from './app.js';
import "./config/db.js"; 

const PORT = process.env.PORT || 3000;

const server = http.createServer(app);

initWebSocket(server);

server.listen(PORT, () => {
  console.log(`HTTP + WebSocket server running on port ${PORT}`);
});