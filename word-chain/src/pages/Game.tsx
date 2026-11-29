import { useCallback, useEffect, useRef, useState } from "react"
import type { FormEvent } from "react"
import Header from "../components/Header"
import WordForm from "../components/WordForm"
import '../pages/styles/Game.css'
import { validateNextWord } from "../utils/wordValidator"
import Timer, {type TimerHandle} from "../components/Timer";
import { validateWord } from "../services/wordService"
import { saveScore } from "../services/leaderboardService"
import { words } from "../data/words"
import CardWord from "../components/CardWord"

type GameStatus = "ready" | "playing" | "finished";


const Game = () => {

    const [error, setError] = useState('');
    const timerRef = useRef<TimerHandle>(null);
    const [gameStatus, setGameStatus] = useState<GameStatus>("ready");
    const [loading, setLoading] = useState(false);
    const [pendingWord, setPendingWord] = useState<string | null>(null);
    const [playerName, setPlayerName] = useState('');
    const [scoreSaved, setScoreSaved] = useState(false);
    const getRandomWord = (): string => {
        const randomIndex = Math.floor(Math.random() * words.length);
        return words[randomIndex];
    };
    const [palabras, setPalabras] = useState<string[]>([getRandomWord()]);

    const [points, setPoints] = useState(0);

    useEffect(() => {
        // La palabra inicial da comienzo al juego
        if (palabras.length === 1) {
            timerRef.current?.start();
            setGameStatus("playing");
        }
        // Se agrega una palabra valida y se reinicia el timer
        if (palabras.length > 1) {
            timerRef.current?.restart();
        }

    }, [palabras]);


    // Validar palabra contra la API
    useEffect(() => {
        if (!pendingWord) return;

        setLoading(true);

        validateWord(pendingWord)
            .then((exists) => {
                if (!exists) {
                    setError("La palabra no existe en el diccionario.");
                    return;
                }

                setPalabras((prev) => [...prev, pendingWord]);
                setPoints((prev) => prev + pendingWord.length);
                setError("");
            })
            .catch(() => {
                setError("No se pudo validar la palabra. Intente más tarde");
            })
            .finally(() => {
                setLoading(false);
                setPendingWord(null);
            });

    }, [pendingWord]);

    const handleFinish = useCallback(() => {
        setError('');
        setGameStatus("finished");
    }, []);

    const handleSaveScore = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const name = playerName.trim();

        if (!name) {
            setError("Ingresa un nombre para guardar el puntaje.");
            return;
        }

        try {
            saveScore(name, points);
            setPlayerName(name);
            setScoreSaved(true);
            setError('');
        } catch {
            setError("No se pudo guardar el puntaje en este navegador.");
        }
    };


    // Reiniciar partida.
    const handleReset = () => {
        setPalabras([getRandomWord()]);
        setGameStatus("ready");
        setError('');
        setPoints(0);
        setPlayerName('');
        setScoreSaved(false);
        timerRef.current?.reset();
    };

    const handleNewWord = (word: string) => {

        const previousWord = palabras[palabras.length - 1];
        const validationError = validateNextWord(previousWord, word, palabras);

        if (!word || gameStatus === "finished") return;

        if (validationError) {
            setError(validationError);
            return;
        }
        setError('');
        setPendingWord(word);
    };

    const ultimasPalabras = palabras.slice(-3);

    return (
        <main className="game">
            <Header />
            <div className="game-container">
                <section className="game-heading">
                    <h1>Game</h1>
                </section>

                <section className="timer-section">
                    <Timer
                        ref={timerRef}
                        initialTime={15}
                        onFinish={handleFinish}
                    />
                </section>

                {/* Espacio reservado para mensajes */}
                <section className="message-section" aria-live="polite">
                    {error && <p className="error">{error}</p>}
                    {loading && <p>Verificando palabra...</p>}
                </section>

                <section className="words-section">
                    <ul className="words-list">
                        {ultimasPalabras.map((palabra) => (
                            <CardWord key={palabra} word={palabra} />
                        ))}
                    </ul>
                </section>

                <section className="actions-section">
                    {gameStatus !== "finished" && (
                        <WordForm
                            onError={setError}
                            onSubmit={handleNewWord}
                        />
                    )}

                    {gameStatus === "finished" && (
                        <div className="game-result">
                            <h2>¡Tiempo terminado!</h2>
                            <h2>Puntos: {points}</h2>
                            {scoreSaved ? (
                                <p role="status">Puntaje guardado en el tablero.</p>
                            ) : (
                                <form className="score-form" onSubmit={handleSaveScore}>
                                    <label className="visually-hidden" htmlFor="score-player-name">
                                        Nombre para el puntaje
                                    </label>
                                    <input
                                        id="score-player-name"
                                        type="text"
                                        value={playerName}
                                        onChange={(event) => setPlayerName(event.target.value)}
                                        placeholder="Tu nombre"
                                        autoComplete="nickname"
                                        maxLength={30}
                                        required
                                    />
                                    <button className="btn-leaderboard" type="submit">
                                        Guardar puntaje
                                    </button>
                                </form>
                            )}
                            <button className="btn-primary" onClick={handleReset}>
                                Volver a jugar
                            </button>
                        </div>
                    )}
                </section>

            </div>
        </main>  
    )
}

export default Game