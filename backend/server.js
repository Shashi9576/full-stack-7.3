const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET','POST']
  }
});

const PORT = process.env.PORT || 3000;

io.on('connection', (socket) => {
  console.log('a user connected:', socket.id);

  socket.on('join', (name) => {
    socket.data.name = name;
    console.log(name, 'joined');
    // broadcast user joined (optional)
    socket.broadcast.emit('systemMessage', { text: `${name} joined the chat.` });
  });

  socket.on('message', (msg) => {
    // msg: { name, text, time }
    io.emit('message', msg); // broadcast to all including sender
  });

  socket.on('disconnect', (reason) => {
    const name = socket.data.name || 'Someone';
    console.log('disconnect:', socket.id, reason);
    socket.broadcast.emit('systemMessage', { text: `${name} left the chat.` });
  });
});

app.get('/', (req, res) => {
  res.send({ ok: true, message: 'Socket.io chat server running' });
});

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
