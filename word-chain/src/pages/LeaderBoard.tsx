import Header from '../components/Header'
import { Link } from 'react-router-dom'
import { getBestScores, type LeaderboardEntry } from '../services/leaderboardService'
import './styles/LeaderBoard.css'

export const Leaderboard = () => {
    let scores: LeaderboardEntry[] = []
    let loadError = false

    try {
        scores = getBestScores()
    } catch {
        loadError = true
    }

    return (
        <main className="leaderboard-page">
            <Header />
            <div className="leaderboard-container">
                <h1>Tablero de líderes</h1>
                {loadError ? (
                    <p role="alert">No se pudieron cargar los puntajes guardados.</p>
                ) : scores.length === 0 ? (
                    <section className="leaderboard-empty">
                        <p>El primer lugar esta libre..</p>
                        <Link to="/game" className="leaderboard-play-button">
                            Ir a jugar
                        </Link>
                    </section>
                ) : (
                    <div className="leaderboard-table-container">
                        <table className="leaderboard-table">
                            <caption>Mejores puntajes</caption>
                            <thead>
                                <tr>
                                    <th scope="col">Puesto</th>
                                    <th scope="col">Jugador</th>
                                    <th scope="col">Puntaje</th>
                                </tr>
                            </thead>
                            <tbody>
                                {scores.map(({ name, score }, index) => (
                                    <tr key={`${name}-${score}-${index}`}>
                                        <td>{index + 1}</td>
                                        <td>{name}</td>
                                        <td>{score}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </main>
    )
}