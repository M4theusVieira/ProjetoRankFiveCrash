import { useState } from 'react'
import './PreGame.css'
import { socket } from '../../services/socket'
import { GAME_MODES } from '../../utils/gameModes'

function PreGame({ roomData, selectedMode, onNavigate }) {
  // Configurações da partida (Apenas o Host edita, seguindo o GDD)
  const [roundTime, setRoundTime] = useState(3) // Padrão 3 minutos (Min: 2, Max: 5)
  const [totalRounds, setTotalRounds] = useState(5) // Padrão 5 rodadas (Min: 5, Max: 20)
  
  // Lista de jogadores na sala
  const players = roomData?.players || []
  const isHost = roomData?.hostId === socket.id

  const handleStartGame = () => {
    onNavigate('game', {
      ...roomData,
      roundTime,
      totalRounds,
      selectedMode
    })
  }

  const modeTitle = GAME_MODES[selectedMode].title

  // Encontra o status do próprio jogador dentro da lista atualizada vinda do backend
  const currentUser = players.find((p) => p.id === socket.id)
  const isReady = currentUser?.isReady || false
  const handleToggleReady = () => {socket.emit('toggle_ready', { roomCode: roomData?.roomCode })}

  return (
    <div className="pregame-container">
      <header className="pregame-header">
        <h2>Sala: <span className="room-code">{roomData?.roomCode}</span></h2>
        <span className="mode-badge">{modeTitle}</span>
      </header>

      <div className="pregame-grid">
        {/* Painel de Jogadores na Sala */}
        <section className="panel players-panel">
          <h3>Jogadores ({players.length}/10)</h3>
          <ul className="players-list">
            {players.map((player) => (
              <li key={player.id} className="player-card">
                <span className="player-name">
                  {player.name} {player.id === roomData?.hostId && '(Líder da Sala)'}
                </span>
                <span className={`status-badge ${player.isReady ? 'ready' : 'waiting'}`}>
                  {player.isReady ? 'Pronto' : 'Aguardando'}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Painel de Configurações da Partida (Controles do Host) */}
        {isHost && (
          <section className="panel config-panel">
            <h3>Regras da Partida</h3>
            
            <div className="config-group">
              <label>Tempo por Rodada: <strong>{roundTime} minutos</strong></label>
              <input
                type="range"
                min="2"
                max="5"
                value={roundTime}
                onChange={(e) => setRoundTime(Number(e.target.value))}
              />
            </div>

            <div className="config-group">
              <label>Quantidade de Rodadas: <strong>{totalRounds}</strong></label>
              <input
                type="range"
                min="5"
                max="20"
                value={totalRounds}
                onChange={(e) => setTotalRounds(Number(e.target.value))}
              />
            </div>

            <div className="instructions-box">
              <h4>Dica de Gameplay</h4>
              <p>
                Debatam os temas com os amigos, mas <strong>não declarem explicitamente</strong> o seu ranking pessoal!
              </p>
            </div>
          </section>
        )}
      </div>

      {/* Ações Inferiores */}
      <footer className="pregame-footer">
        <button className="btn-secondary" onClick={() => onNavigate('lobby')}>
          Sair da Sala
        </button>

        <button
          className={`btn-ready ${isReady ? 'active' : ''}`}
          onClick={handleToggleReady}
        >
          {isReady ? 'Pronto!' : 'Marcar como Pronto'}
        </button>

        {isHost && (
          <button className="btn-primary btn-start" onClick={handleStartGame}>
            Iniciar Partida
          </button>
        )}
      </footer>
    </div>
  )
}

export default PreGame