import './RoundResults.css'

function RoundResultsLeader({ roomData, onNavigate }) {
  const currentRound = roomData?.currentRound || 1
  const totalRounds = roomData?.totalRounds || 5

  // Exemplo de cálculo/pontuação do Líder recebida da rodada
  const leaderPoints = roomData?.leaderPoints || 8

  const handleNextRound = () => {
    if (currentRound >= totalRounds) {
      onNavigate('match-results')
    } else {
      onNavigate('game', { currentRound: currentRound + 1})
    }
  }

  return (
    <div className="round-results-container">
      <header className="results-header">
        <h2>Resultado da Rodada {currentRound} / {totalRounds}</h2>
        <p className="subtitle">Resumo do Gabarito e Pontuação do Líder 👑</p>
      </header>

      <section className="score-banner">
        <span>Sua Pontuação como Líder:</span>
        <div className="score-value">+{leaderPoints} pts</div>
      </section>

      <main className="comparison-column leader-column" style={{ width: '100%' }}>
        <h3>Seu Ranking Oficial Registrado</h3>
        <ol className="ranking-list">
          {(roomData?.leaderRanking || [
            { id: '1', title: 'Pipoca Doce' },
            { id: '2', title: 'Pizza Gelada' },
            { id: '3', title: 'Hambúrguer Artesanal' },
            { id: '4', title: 'Batata Frita' },
            { id: '5', title: 'Chocolate Meio Amargo' },
          ]).map((item, index) => (
            <li key={index} className="ranking-item leader-item">
              <span className="pos">{index + 1}º</span>
              <span className="item-name">{item.title || item}</span>
            </li>
          ))}
        </ol>
      </main>

      <footer className="results-footer" style={{ marginTop: '25px' }}>
        <button className="btn-primary" onClick={handleNextRound}>
          {currentRound >= totalRounds ? 'Ver Placar Final 🏆' : 'Próxima Rodada ➔'}
        </button>
      </footer>
    </div>
  )
}

export default RoundResultsLeader