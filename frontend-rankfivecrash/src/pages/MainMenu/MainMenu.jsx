import logoImg from '../../assets/logo/RankFiveCrash_logo01.jpg'
import './MainMenu.css'

function MainMenu({ onSelectGameMode }) {
  const gameModes = [
    {
      id: 'competitive',
      title: 'Modo Competitivo',
      description: 'Tente adivinhar a ordem do líder da rodada. Ganha quem acumular mais pontos!',
    },
    {
      id: 'collaborative',
      title: 'Modo Colaborativo',
      description: 'Trabalhem em equipe para atingir um consenso e ultrapassar 70% de precisão.',
    },
    {
      id: 'discordant',
      title: 'Modo Discordante',
      description: 'Cuidado! Jogadores secretos tentarão semear dúvidas e sabotar o ranking.',
    },
  ]

  return (
    <div className="menu-container">
      <header className="menu-header">
        <img src={logoImg} alt="RankFiveCrash Logo" className="menu-logo" />
        <p className="menu-subtitle">Ajude os Irmãos Crash a resolverem seus debates!</p>
      </header>

      <main className="menu-modes">
        <h2>Selecione o Modo de Jogo</h2>
        <div className="modes-grid">
          {gameModes.map((mode) => (
            <button
              key={mode.id}
              className="mode-card"
              onClick={() => onSelectGameMode(mode.id)}
            >
              <h3>{mode.title}</h3>
              <p>{mode.description}</p>
            </button>
          ))}
        </div>
      </main>
    </div>
  )
}

export default MainMenu