import { useState } from 'react'
import MainMenu from './pages/MainMenu/MainMenu'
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
  const [currentScreen, setCurrentScreen] = useState('menu')
  const [selectedMode, setSelectedMode] = useState(null)
  const [roomData, setRoomData] = useState(null)

  const handleSelectMode = (modeId) => {
    setSelectedMode(modeId)
    setRoomData({ currentRound: 1 })
    setCurrentScreen('lobby')
  }

  const handleNavigate = (screen, data = null) => {
    if (screen === 'menu') {
      setRoomData(null)
      setSelectedMode(null)
      setCurrentScreen('menu')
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
      {currentScreen === 'menu' && (
        <MainMenu onSelectGameMode={handleSelectMode} />
      )}

      {currentScreen === 'lobby' && (
        <Lobby selectedMode={selectedMode} onNavigate={handleNavigate} />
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