const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);
const path = require('path');

// Serve static files from 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

// Store connected peers
const peers = new Map();

io.on('connection', (socket) => {
  console.log('Peer connected:', socket.id);
  peers.set(socket.id, socket);

  const peerIds = Array.from(peers.keys()).filter(id => id !== socket.id);
  socket.emit('peers', peerIds);

  socket.broadcast.emit('peer-joined', socket.id);

  socket.on('offer', (data) => {
    console.log('Relaying offer from', socket.id, 'to', data.to);
    io.to(data.to).emit('offer', {
      from: socket.id,
      offer: data.offer
    });
  });

  socket.on('answer', (data) => {
    console.log('Relaying answer from', socket.id, 'to', data.to);
    io.to(data.to).emit('answer', {
      from: socket.id,
      answer: data.answer
    });
  });

  socket.on('ice-candidate', (data) => {
    io.to(data.to).emit('ice-candidate', {
      from: socket.id,
      candidate: data.candidate
    });
  });

  socket.on('connect-to-peer', (targetId) => {
    console.log('Manual connection request from', socket.id, 'to', targetId);
    const targetSocket = peers.get(targetId);
    if (targetSocket) {
      socket.emit('peer-found', targetId);
    } else {
      socket.emit('peer-not-found', targetId);
    }
  });

  socket.on('disconnect', () => {
    console.log('Peer disconnected:', socket.id);
    peers.delete(socket.id);
    socket.broadcast.emit('peer-left', socket.id);
  });
});

const PORT = process.env.PORT || 3000;
http.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
