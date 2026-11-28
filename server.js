const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Current folder ki files (index.html) dikhane ke liye
app.use(express.static(__dirname));

io.on('connection', (socket) => {
  console.log('Ek user chat room mein juda');

  // Jab koi user message bheje, sabko dikhayein
  socket.on('chat message', (msg) => {
    io.emit('chat message', msg);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server chal raha hai port ${PORT} par`);
});