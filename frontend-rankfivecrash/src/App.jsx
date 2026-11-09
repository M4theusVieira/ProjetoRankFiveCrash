import { useState, useEffect } from 'react'
import { socket } from './services/socket'

import Lobby from './pages/Lobby/Lobby'
import PreGame from './pages/PreGame/PreGame'

// Componentes da pasta Game
import GameRoundLeader from './pages/Game/GameRoundLeader'
import GamePlayer from './pages/Game/GamePlayer'

// Componentes da pasta Results
import RoundResultsLeader from './pages/Results/RoundResultsLeader'
import RoundResultsPlayer from './pages/Results/RoundResultsPlayer'
import MatchResults from './pages/Results/MatchResults'

function App() {
  const [currentScreen, setCurrentScreen] = useState('lobby')
  const [selectedMode, setSelectedMode] = useState(null)
  const [roomData, setRoomData] = useState(null)

  useEffect(() => {
    // Ao receber confirmação de criação de sala pelo servidor backend
    socket.on('room_created', ({ roomData }) => {setRoomData(roomData), setSelectedMode(roomData.selectedMode), setCurrentScreen('pregame')})

    // Ao receber confirmação de entrada de um jogador
    socket.on('player_joined', ({ roomData }) => {setRoomData(roomData), setSelectedMode(roomData.selectedMode), setCurrentScreen('pregame')})

    // Tratamento caso o código da sala não exista
    socket.on('error_message', (message) => {alert(message)})

    return () => {
      socket.off('room_created')
      socket.off('player_joined')
      socket.off('error_message')
    }
  }, [])

  const handleNavigate = (screen, data = null) => {
    if (screen === 'lobby') {
      setRoomData(null)
      setSelectedMode(null)
      setCurrentScreen('lobby')
      return
    }

    if (data) {
      setRoomData((prev) => ({ ...prev, ...data }))
    }
    setCurrentScreen(screen)
  }

  const isRoundLeader = roomData?.isRoundLeader ?? false

  return (
    <div className="app-root">

      {currentScreen === 'lobby' && (
        <Lobby onNavigate={handleNavigate} />
      )}

      {currentScreen === 'pregame' && (
        <PreGame roomData={roomData} selectedMode={selectedMode} onNavigate={handleNavigate} />
      )}

      {/* Roteamento dinâmico para Gameplay */}
      {currentScreen === 'game' && (
        isRoundLeader ? (
          <GameRoundLeader roomData={roomData} onNavigate={handleNavigate} />
        ) : (
          <GamePlayer roomData={roomData} onNavigate={handleNavigate} />
        )
      )}

      {/* Roteamento dinâmico para Resultado da Rodada */}
      {currentScreen === 'round-results-leader' && (
        <RoundResultsLeader roomData={roomData} onNavigate={handleNavigate} />
      )}

      {currentScreen === 'round-results-player' && (
        <RoundResultsPlayer roomData={roomData} onNavigate={handleNavigate} />
      )}

      {/* Placar Final da Partida */}
      {currentScreen === 'match-results' && (
        <MatchResults roomData={roomData} onNavigate={handleNavigate} />
      )}
    </div>
  )
}

export default App