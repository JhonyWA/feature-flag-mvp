import { Server } from 'socket.io';

let io = null;

export function initWebSocket(server) {
  io = new Server(server, {
    cors: {
      origin: '*',
    },
  });

  io.on('connection', (socket) => {
    console.log('🔌 Client connected:', socket.id);

    socket.on('disconnect', () => {
      console.log('❌ Client disconnected:', socket.id);
    });
  });
}

export function emitFlagUpdated(flagKey, enabled) {
  if (!io) return;
  io.emit('flag-updated', { key: flagKey, enabled });
}
