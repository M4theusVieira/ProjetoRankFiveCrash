import { useState } from 'react'
import './Lobby.css'

function Lobby({ selectedMode, onNavigate }) {
  const [roomCode, setRoomCode] = useState('')
  const [playerName, setPlayerName] = useState('')
  const [isJoining, setIsJoining] = useState(false)

  // Apenas simulação das ações antes de conectarmos o Socket.IO
  const handleCreateRoom = (e) => {
    e.preventDefault()
    if (!playerName.trim()) return alert('Por favor, digite seu nome!')
    
    // Simula criação de sala e avança para a tela de PreGame
    onNavigate('pregame', { roomCode: 'RC-555', playerName, isHost: true })
  }

  const handleJoinRoom = (e) => {
    e.preventDefault()
    if (!playerName.trim() || !roomCode.trim()) {
      return alert('Preencha seu nome e o código da sala!')
    }
    
    // Simula entrada na sala
    onNavigate('pregame', { roomCode: roomCode.toUpperCase(), playerName, isHost: false })
  }

  return (
    <div className="lobby-container">
      <h2>Seleção de Sala</h2>
      <p className="mode-badge">Modo: {selectedMode}</p>

      {/* Formulário do Nome do Jogador */}
      <div className="input-group">
        <label htmlFor="playerName">Seu Apelido / Nome</label>
        <input
          id="playerName"
          type="text"
          placeholder="Ex: Player1"
          value={playerName}
          onChange={(e) => setPlayerName(e.target.value)}
          maxLength={15}
        />
      </div>

      <div className="lobby-actions">
        {!isJoining ? (
          <>
            <button className="btn-primary" onClick={handleCreateRoom}>
              Criar Nova Sala
            </button>
            
            <div className="divider">ou</div>

            <button className="btn-secondary" onClick={() => setIsJoining(true)}>
              Entrar em Sala Existente
            </button>
          </>
        ) : (
          <form onSubmit={handleJoinRoom} className="join-form">
            <div className="input-group">
              <label htmlFor="roomCode">Código da Sala</label>
              <input
                id="roomCode"
                type="text"
                placeholder="Ex: RC-123"
                value={roomCode}
                onChange={(e) => setRoomCode(e.target.value)}
                maxLength={8}
              />
            </div>

            <div className="form-buttons">
              <button type="submit" className="btn-primary">
                Entrar na Sala
              </button>
              <button
                type="button"
                className="btn-link"
                onClick={() => setIsJoining(false)}
              >
                Voltar
              </button>
            </div>
          </form>
        )}
      </div>

      <button className="btn-back" onClick={() => onNavigate('menu')}>
        ← Voltar ao Menu Principal
      </button>
    </div>
  )
}

export default Lobby