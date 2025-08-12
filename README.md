# MERN IoT Real-Time Dashboard

A production-ready IoT monitoring dashboard that displays real-time temperature and humidity readings from simulated sensors. Built with MongoDB, Express.js, React.js, and Node.js. Live updates are delivered via Socket.IO. The backend generates simulated readings every 2 seconds, stores them in MongoDB, and broadcasts them to connected clients. The frontend displays historical data and live updates.

## Tech Stack
- Backend: Node.js, Express.js, MongoDB (Mongoose), Socket.IO, CORS, Morgan
- Frontend: React (Vite), TailwindCSS, Recharts, socket.io-client
- Database: MongoDB Atlas
- Deployment: Backend (Render/Railway), Frontend (Vercel/Netlify)

## Architecture
- REST API `GET /api/data` returns last 20 readings in reverse chronological order
- WebSockets broadcast `reading` events every 2s when new readings are generated and saved
- MongoDB collection `readings` with fields: `_id`, `timestamp`, `temperature`, `humidity`

## Local Development

### Prerequisites
- Node.js 18+
- MongoDB Atlas URI

### Backend
1. Copy env example and fill values:
   ```bash
   cp backend/.env.example backend/.env
   ```
2. Install and run:
   ```bash
   cd backend
   npm install
   npm run dev
   ```
   - Env vars:
     - `MONGODB_URI`= your Atlas connection string
     - `MONGODB_DB`= iot_dashboard (optional)
     - `PORT`= 4000 (default)
     - `FRONTEND_ORIGIN`= http://localhost:5173

### Frontend
1. Copy env example and adjust URLs:
   ```bash
   cp frontend/.env.example frontend/.env
   ```
2. Install and run:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   - `VITE_API_BASE_URL`= http://localhost:4000
   - `VITE_SOCKET_URL`= http://localhost:4000

## Deployment
- Backend
  - Set env vars on Render/Railway: `MONGODB_URI`, `MONGODB_DB`, `PORT` (4000), `FRONTEND_ORIGIN` (your frontend domain)
  - Start command: `node server.js`
- Frontend
  - On Vercel/Netlify, set `VITE_API_BASE_URL` and `VITE_SOCKET_URL` to your backend URL

## Screenshots
Add screenshots of the dashboard UI here after running locally.

## License
MIT