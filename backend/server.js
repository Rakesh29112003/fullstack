require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');

const readingsRouter = require('./src/routes/readings');
const { createAndSaveSimulatedReading, getLatestReading } = require('./src/services/simulator');

const app = express();

const port = process.env.PORT || 4000;
const frontendOrigins = (process.env.FRONTEND_ORIGIN || '*')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(morgan('dev'));
app.use(express.json());
const allowAnyOrigin = frontendOrigins.length === 0 || frontendOrigins.includes('*');
app.use(
  cors({
    origin: allowAnyOrigin ? '*' : frontendOrigins,
    credentials: allowAnyOrigin ? false : true,
  })
);

app.get('/health', (req, res) => {
  res.json({ ok: true, service: 'iot-dashboard-backend' });
});

app.use('/api/data', readingsRouter);

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: frontendOrigins.length === 0 ? '*' : frontendOrigins,
    methods: ['GET', 'POST'],
  },
});

io.on('connection', async (socket) => {
  try {
    const latest = await getLatestReading();
    if (latest) {
      socket.emit('reading', latest);
    }
  } catch {}
});

async function connectMongo() {
  const mongoUri = process.env.MONGODB_URI;
  if (mongoUri) {
    await mongoose.connect(mongoUri, { dbName: process.env.MONGODB_DB || undefined });
    console.log('Connected to MongoDB');
    return;
  }
  // Fallback: ephemeral in-memory Mongo for local demo
  const { MongoMemoryServer } = require('mongodb-memory-server');
  const mem = await MongoMemoryServer.create();
  const uri = mem.getUri();
  await mongoose.connect(uri);
  console.log('Connected to in-memory MongoDB');
}

async function start() {
  try {
    await connectMongo();

    setInterval(async () => {
      try {
        const newReading = await createAndSaveSimulatedReading();
        io.emit('reading', newReading);
      } catch (err) {
        console.error('Simulator error:', err.message);
      }
    }, 2000);

    server.listen(port, () => {
      console.log(`Server listening on port ${port}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

start();