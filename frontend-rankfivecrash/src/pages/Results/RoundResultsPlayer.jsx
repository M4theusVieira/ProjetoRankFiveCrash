import { useState } from 'react'
import './RoundResults.css'

function RoundResultsPlayer({ roomData, onNavigate }) {
  const currentRound = roomData?.currentRound || 1
  const totalRounds = roomData?.totalRounds || 5

  // Ranking oficial definido pelo Líder nesta rodada
  const [leaderRanking] = useState([
    'Pipoca Doce',
    'Batata Frita',
    'Hambúrguer Artesanal',
    'Chocolate Meio Amargo',
    'Pizza Gelada',
  ])

  // Recupera o ranking que o jogador montou (ou carrega uma lista padrão de fallback)
  const userRanking = roomData?.userRanking
    ? roomData.userRanking.map((card) => card.title)
    : [
        'Pipoca Doce',
        'Hambúrguer Artesanal',
        'Batata Frita',
        'Pizza Gelada',
        'Chocolate Meio Amargo',
      ]

  // Calcula os acertos exatos de posição
  const hitsCount = userRanking.reduce((acc, item, index) => {
    return item === leaderRanking[index] ? acc + 1 : acc
  }, 0)

  const handleNextRound = () => {
    if (currentRound >= totalRounds) {
      onNavigate('match-results')
    } else {
      onNavigate('game', { currentRound: currentRound + 1 })
    }
  }

  return (
    <div className="round-results-container">
      <header className="results-header">
        <h2>Resultado da Rodada {currentRound} / {totalRounds}</h2>
        <p className="subtitle">Veja como o seu palpite se comparou ao do Líder!</p>
      </header>

      <section className="score-banner">
        <span>Pontos obtidos nesta rodada:</span>
        <div className="score-value">+{hitsCount} pts</div>
      </section>

      {/* Exibição Lado a Lado dos Rankings */}
      <main className="comparison-grid">
        {/* Meu Ranking */}
        <div className="comparison-column">
          <h3>Seu Palpite</h3>
          <ol className="ranking-list">
            {userRanking.map((item, index) => {
              const isMatch = item === leaderRanking[index]
              return (
                <li
                  key={index}
                  className={`ranking-item ${isMatch ? 'match' : 'mismatch'}`}
                >
                  <span className="pos">{index + 1}º</span>
                  <span className="item-name">{item}</span>
                  <span className="status-icon">{isMatch ? '✓' : '✕'}</span>
                </li>
              )
            })}
          </ol>
        </div>

        {/* Ranking Oficial do Líder */}
        <div className="comparison-column leader-column">
          <h3>Ranking do Líder 👑</h3>
          <ol className="ranking-list">
            {leaderRanking.map((item, index) => (
              <li key={index} className="ranking-item leader-item">
                <span className="pos">{index + 1}º</span>
                <span className="item-name">{item}</span>
              </li>
            ))}
          </ol>
        </div>
      </main>

      <footer className="results-footer">
        <button className="btn-primary" onClick={handleNextRound}>
          {currentRound >= totalRounds ? 'Ver Placar Final 🏆' : 'Próxima Rodada ➔'}
        </button>
      </footer>
    </div>
  )
}

export default RoundResultsPlayer