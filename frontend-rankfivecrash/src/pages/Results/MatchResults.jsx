import './MatchResults.css'
import { GAME_MODES } from '../../utils/gameModes'

function MatchResults({ roomData, onNavigate }) {
  // Placar final acumulado de todas as rodadas
  const leaderboard = [
    { rank: 1, name: roomData?.playerName || 'Você', score: 18, isWinner: true },
    { rank: 2, name: 'Sansan_Gamer', score: 15, isWinner: false },
    { rank: 3, name: 'Coyichi_Fan', score: 12, isWinner: false },
    { rank: 4, name: 'Niick_Player', score: 9, isWinner: false },
  ]

  const modeTitle = GAME_MODES[selectedMode].title

  return (
    <div className="match-results-container">
      <header className="results-header">
        <h1>🏆 Fim de Jogo!</h1>
        <p className="mode-badge">{modeTitle}</p>
      </header>

      <main className="leaderboard-card">
        <h2>Placar Final da Partida</h2>
        <ul className="leaderboard-list">
          {leaderboard.map((player) => (
            <li
              key={player.rank}
              className={`leaderboard-item ${player.isWinner ? 'winner' : ''}`}
            >
              <span className="player-rank">#{player.rank}</span>
              <span className="player-name">
                {player.name} {player.isWinner && '👑'}
              </span>
              <span className="player-score">{player.score} pts</span>
            </li>
          ))}
        </ul>
      </main>

      <footer className="results-footer">
        <button
          className="btn-primary"
          onClick={() => onNavigate('menu')}
        >
          Menu Principal 🔄
        </button>
      </footer>
    </div>
  )
}

export default MatchResults