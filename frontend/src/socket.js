import { io } from 'socket.io-client'
// Change the URL here if your backend runs elsewhere
const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:3000'
const socket = io(SOCKET_URL)
export default socket
