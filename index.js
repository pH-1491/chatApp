const http = require('http');
const express = require('express');
const path = require('path');
const {Server} = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

//Socket.io
//io refers to all connections
io.on('connection', (socket) => {
    socket.on('message', (message) => {
        // console.log("a new user message:", message);
        io.emit('message', message);
    })
})

app.use(express.static('public'));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

server.listen(9000, () => {
    console.log('Server is running on port 9000');
});
