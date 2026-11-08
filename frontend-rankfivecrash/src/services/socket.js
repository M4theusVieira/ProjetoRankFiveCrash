import { io } from 'socket.io-client'

// Conecta ao servidor backend rodando na porta 3001
export const socket = io('http://localhost:3001', {
  autoConnect: true
})