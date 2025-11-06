Real-Time Chat Application (Express + Socket.io backend, Vite + React frontend)

Folders:
- backend: Node + Express + Socket.io server
- frontend: Vite + React app using socket.io-client

Run backend:
cd backend
npm install
node server.js

Run frontend (dev):
cd frontend
npm install
npm run dev

The frontend connects to http://localhost:3000 by default (backend). You can change the URL in frontend/src/socket.js
