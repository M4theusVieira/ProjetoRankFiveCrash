import { useState, useEffect } from 'react'
import './Game.css'

function GamePlayer({ roomData, onNavigate }) {
  const [timeLeft, setTimeLeft] = useState((roomData?.roundTime || 3) * 60)
  const currentRound = roomData?.currentRound || 1
  const totalRounds = roomData?.totalRounds || 5

  // Estado para armazenar o índice do card que está sendo arrastado
  const [draggedIndex, setDraggedIndex] = useState(null)

  // 5 Cards da rodada
  const [cards, setCards] = useState([
    { id: 'c1', title: 'Pipoca Doce', desc: 'Com bastante leite condensado' },
    { id: 'c2', title: 'Pizza Gelada', desc: 'Sobra da noite anterior' },
    { id: 'c3', title: 'Hambúrguer Artesanal', desc: 'Suculento e com queijo derretido' },
    { id: 'c4', title: 'Batata Frita', desc: 'Crocante por fora e macia por dentro' },
    { id: 'c5', title: 'Chocolate Meio Amargo', desc: 'Para beliscar aos poucos' },
  ])

  // Contagem regressiva da rodada
  useEffect(() => {
    if (timeLeft <= 0) return
    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000)
    return () => clearInterval(timer)
  }, [timeLeft])

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`
  }

  // Reordenação via botões (Setas)
  const moveCard = (index, direction) => {
    const newCards = [...cards]
    const targetIndex = index + direction
    if (targetIndex < 0 || targetIndex >= newCards.length) return

    const temp = newCards[index]
    newCards[index] = newCards[targetIndex]
    newCards[targetIndex] = temp
    setCards(newCards)
  }

  // Manipuladores de Drag & Drop (HTML5 Nativo)
  const handleDragStart = (index) => {
    setDraggedIndex(index)
  }

  const handleDragOver = (e) => {
    e.preventDefault()
  }

  const handleDrop = (dropIndex) => {
    if (draggedIndex === null || draggedIndex === dropIndex) return

    const updatedCards = [...cards]
    const [draggedCard] = updatedCards.splice(draggedIndex, 1)
    updatedCards.splice(dropIndex, 0, draggedCard)

    setCards(updatedCards)
    setDraggedIndex(null)
  }

  const handleSubmitRanking = () => {
    onNavigate('round-results-player', { ...roomData, userRanking: cards })
  }

  return (
    <div className="game-container">
      {/* HUD Superior */}
      <header className="game-hud">
        <div className="hud-info">
          <span>Rodada {currentRound} / {totalRounds}</span>
          <span className="hud-role">🎯 Adivinhe o Ranking do Líder</span>
        </div>
        <div className="hud-timer">⏳ {formatTime(timeLeft)}</div>
      </header>

      {/* Banner explicativo exclusivo do Jogador */}
      <section className="role-banner">
        <div className="player-badge-box">
          <h3>Hora dos palpites! 🎯</h3>
          <p>Ordene os itens tentando adivinhar como o <strong>Líder da Rodada</strong> vai escolher!</p>
        </div>
      </section>

      {/* Área dos 5 Cards Reordenáveis */}
      <main className="ranking-board">
        <div className="ranking-instructions">
          <small className="drag-hint">💡 Arraste os cards ou use as setas para reordenar</small>
        </div>

        <div className="cards-list">
          {cards.map((card, index) => (
            <div
              key={card.id}
              className={`card-item ${draggedIndex === index ? 'dragging' : ''}`}
              draggable
              onDragStart={() => handleDragStart(index)}
              onDragOver={handleDragOver}
              onDrop={() => handleDrop(index)}
            >
              <div className="drag-handle" title="Clique e arraste">
                ⋮⋮
              </div>
              <span className="card-rank">{index + 1}º</span>
              <div className="card-content">
                <h4>{card.title}</h4>
                <p>{card.desc}</p>
              </div>
              <div className="card-controls">
                <button
                  onClick={() => moveCard(index, -1)}
                  disabled={index === 0}
                  className="btn-arrow"
                  title="Mover para cima"
                >
                  ▲
                </button>
                <button
                  onClick={() => moveCard(index, 1)}
                  disabled={index === cards.length - 1}
                  className="btn-arrow"
                  title="Mover para baixo"
                >
                  ▼
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Botão de Envio */}
      <footer className="game-footer">
        <button className="btn-primary btn-submit" onClick={handleSubmitRanking}>
          Confirmar Meu Palpite
        </button>
      </footer>
    </div>
  )
}

export default GamePlayer