import express from 'express'
import { createServer } from 'http'
import { Server } from 'socket.io'
import cors from 'cors'
import { isReadable } from 'stream'

const app = express()
app.use(cors())

// Servidor HTTP base
const httpServer = createServer(app)

// Instância do Socket.IO permitindo conexões da porta do React (Vite)
const io = new Server(httpServer, {
  cors: {
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST']
  }
})

// Objeto em memória para armazenar todas as salas ativas
const rooms = {}

// Helper para gerar um código simples de 6 caracteres
const generateRoomCode = () => {return Math.random().toString(36).substring(2, 8).toUpperCase()}

// Escuta conexões de novos jogadores
io.on('connection', (socket) => {
  console.log(`Novo jogador conectado: ${socket.id}`)

  // Evento: Criar Sala
  socket.on('create_room', ({ playerName, selectedMode }) => {
    const roomCode = generateRoomCode().trim().toUpperCase()

    rooms[roomCode] = {
      roomCode,
      hostId: socket.id,
      selectedMode: selectedMode,
      totalRounds: 5,
      roundTime: 3,
      currentRound: 1,
      roundLeaderId: socket.id, // O criador começa como líder da 1ª rodada
      players: [{ id: socket.id, name: playerName, score: 0 }]
    }

    socket.join(roomCode) // Insere o socket do jogador no canal privado da sala

    // Devolve o estado da sala criado para quem requisitou
    socket.emit('room_created', {roomCode, roomData: rooms[roomCode]})

    console.log(`Sala ${roomCode} criada por ${playerName}`)
  })

  // Evento: Entrar na Sala
  socket.on('join_room', ({ roomCode, playerName }) => {
    const cleanCode = roomCode?.trim().toUpperCase()
    const room = rooms[cleanCode]

    if (!room) {
      socket.emit('error_message', 'Sala não encontrada!')
      return
    }

    if (room.players.length >= 10){
      socket.emit('error_message', 'A sala já atingiu o limite máximo de 10 jogadores!')
      return
    }

    const newPlayer = {id: socket.id, name: playerName || `Jogador ${room.players.length + 1}`, score: 0, isReady: false}

    room.players.push(newPlayer)
    socket.join(cleanCode)

    // Avisa todos os participantes da sala sobre o novo jogador
    io.to(cleanCode).emit('player_joined', {roomData: room})

    console.log(`${newPlayer.name} entrou na sala ${cleanCode}`)
  })

  // Evento: Jogador altera o status de Pronto ou Aguardando
  socket.on('toggle_ready', ({ roomCode }) => {
    const cleanCode = roomCode?.toUpperCase()
    const room = rooms[cleanCode]

    if (room) {
      // Encontra o jogador na lista da sala e inverte a propriedade isReady
      const player = room.players.find((p) => p.id === socket.id)
      if (player) {
        player.isReady = !player.isReady
      }

      // Transmite a sala com a lista atualizada para TODOS os participantes
      io.to(cleanCode).emit('player_joined', { roomData: room })
    }
  })

  socket.on('disconnect', () => {
    console.log(`Jogador desconectado: ${socket.id}`)
  })
})

// Porta do servidor
const PORT = 3001
httpServer.listen(PORT, () => {
  console.log(`Servidor backend rodando na porta ${PORT}`)
})