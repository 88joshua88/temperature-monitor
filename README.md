# Energex.world — MERN Stack Homepage

Full-stack MERN application for the Energex.world energy exchange platform.

## Project Structure

```
energex-world/
├── client/          # React frontend
│   ├── public/
│   └── src/
│       ├── components/   # Navbar, Hero, Features, etc.
│       └── styles/       # Global CSS
├── server/          # Express backend
│   └── server.js
└── package.json     # Root package with dev scripts
```

## Getting Started

### Install dependencies
```bash
# Install root (server) deps
npm install

# Install client deps
cd client && npm install
```

### Run in development
```bash
# From project root — runs both server + client concurrently
npm run dev
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

### Run production build
```bash
cd client && npm run build
NODE_ENV=production npm start
```

## Environment Variables

Create a `.env` file in the root:
```
PORT=5000
MONGODB_URI=your_mongodb_connection_string
NODE_ENV=development
```
