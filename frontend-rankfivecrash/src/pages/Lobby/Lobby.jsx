import { useState } from 'react'
import { socket } from '../../services/socket'
import { GAME_MODES } from '../../utils/gameModes'
import logoImg from '../../assets/logo/RankFiveCrash_logo01.jpg'
import './Lobby.css'


function Lobby({ onNavigate }) {
  const [roomCode, setRoomCode] = useState('')
  const [playerName, setPlayerName] = useState('')
  const [viewState, setViewState] = useState('initial')

  // Envia a criação de sala para o servidor no Backend
  const handleCreateRoom = (selectedMode) => {
    if (!playerName.trim()) return alert('Por favor, digite seu nome!')
    
    socket.emit('create_room', {playerName, selectedMode})
  }

  // Envia requisição de entrada na sala para o servidor no Backend
  const handleJoinRoom = (e) => {
    e.preventDefault()
    if (!playerName.trim() || !roomCode.trim()) {
      return alert('Preencha seu nome e o código da sala!')
    }
    
    socket.emit('join_room', {roomCode: roomCode.trim().toUpperCase(), playerName})
  }

  return (
    <div className="lobby-container">
      <img src={logoImg} alt="RankFiveCrash Logo" className="lobby-logo" />
      <h2>RankFiveCrash</h2>
      <p className="menu-subtitle">Ajude os Irmãos Crash a resolverem seus debates!</p>

      {/* Nome do jogador é sempre preenchido primeiro */}
      <div className="input-group">
        <label htmlFor="playerName">Seu Nome</label>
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
        {/* 1. VISÃO INICIAL: Escolher entre Criar ou Entrar */}
        {viewState === 'initial' && (
          <>
            <button className="btn-primary" onClick={() => {
              if (!playerName.trim()) return alert('Digite Seu Nome primeiro!')
              setViewState('creating')
            }}>
              Criar Nova Sala
            </button>

            <div className="divider">ou</div>

            <button className="btn-secondary" onClick={() => {
              if (!playerName.trim()) return alert('Digite Seu Nome primeiro!')
              setViewState('joining')
            }}>
              Entrar em Sala Existente
            </button>
          </>
        )}

        {/* 2. VISÃO DE CRIAÇÃO: Selecionar o Modo de Jogo */}
        {viewState === 'creating' && (
          <div className="modes-selection">
            <h3>Selecione o Modo de Jogo</h3>
            {Object.values(GAME_MODES).map((mode) => (
              <button
                key={mode.id}
                type="button"
                className="mode-card"
                onClick={() => handleCreateRoom(mode.id)}
              >
                <h4>{mode.title}</h4>
                <p>{mode.description}</p>
              </button>
            ))}
            <button className="btn-link" onClick={() => setViewState('initial')}>
              ← Voltar
            </button>
          </div>
        )}

        {/* 3. VISÃO DE ENTRADA: Digitar Código da Sala */}
        {viewState === 'joining' && (
          <form onSubmit={handleJoinRoom} className="join-form">
            <div className="input-group">
              <label htmlFor="roomCode">Código da Sala</label>
              <input
                id="roomCode"
                type="text"
                placeholder="Ex: 4D8W47"
                value={roomCode}
                onChange={(e) => setRoomCode(e.target.value)}
                maxLength={8}
              />
            </div>

            <div className="form-buttons">
              <button type="submit" className="btn-primary">
                Entrar na Sala
              </button>
              <button type="button" className="btn-link" onClick={() => setViewState('initial')}>
                ← Voltar
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

export default Lobby