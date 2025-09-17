// server.js
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Middleware to serve static files from 'public' folder
app.use(express.static('public'));

// Middleware to parse JSON data from POST requests
app.use(express.json());

// Socket.IO connection
io.on('connection', (socket) => {
    console.log('✅ A client connected');
    
    socket.on('disconnect', () => {
        console.log('❌ A client disconnected');
    });
});

// Endpoint to receive data from MATLAB
app.post('/data', (req, res) => {
    const { soc, soh, voltage, current } = req.body;

    console.log(`Received Data → SoC: ${soc}, SoH: ${soh}, Voltage: ${voltage}, Current: ${current}`);

    // Emit data to all connected clients (browsers)
    io.emit('update', { soc, soh, voltage, current });

    res.send({ status: 'ok' });
});

// Start the server
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});
