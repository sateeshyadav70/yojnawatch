import { io } from 'socket.io-client';

const BACKEND_URL = import.meta.env.VITE_API_URL || window.__API_BASE__ || 'http://localhost:5000';

// Create a singleton socket instance with more resilient options.
// Prefer polling first (better compatibility) then upgrade to websocket.
const socket = io(BACKEND_URL, {
  path: '/socket.io',
  transports: ['polling', 'websocket'],
  // keep trying to reconnect; UI will show connection status elsewhere if needed
  reconnection: true,
  reconnectionAttempts: Infinity,
  reconnectionDelayMax: 5000,
  timeout: 20000
});

// Helpful logging for connection issues
socket.on('connect', () => {
  console.info('Socket connected', socket.id, '->', BACKEND_URL);
});

socket.on('connect_error', (err) => {
  console.warn('Socket connect_error:', err && err.message ? err.message : err, 'target=', BACKEND_URL);
});

socket.on('reconnect_attempt', (attempt) => {
  console.debug('Socket reconnect attempt', attempt);
});

socket.on('reconnect_failed', () => {
  console.error('Socket failed to reconnect to', BACKEND_URL);
});

export default socket;
