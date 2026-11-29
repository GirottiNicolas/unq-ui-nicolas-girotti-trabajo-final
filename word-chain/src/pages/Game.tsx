import { useCallback, useEffect, useRef, useState } from "react"
import type { FormEvent } from "react"
import PageContainer from "../components/PageContainer"
import WordForm from "../components/WordForm"
import '../pages/styles/Game.css'
import { validateNextWord } from "../utils/wordValidator"
import Timer, {type TimerHandle} from "../components/Timer";
import { validateWord } from "../services/wordService"
import { saveScore } from "../services/leaderboardService"
import { words } from "../data/words"
import CardWord from "../components/CardWord"

type GameStatus = "ready" | "playing" | "finished";
type PendingWord = {
    word: string;
    requestId: number;
};


const Game = () => {

    const [error, setError] = useState('');
    const timerRef = useRef<TimerHandle>(null);
    const validationRequestIdRef = useRef(0);
    const gameFinishedRef = useRef(false);
    const [gameStatus, setGameStatus] = useState<GameStatus>("ready");
    const [loading, setLoading] = useState(false);
    const [pendingWord, setPendingWord] = useState<PendingWord | null>(null);
    const [playerName, setPlayerName] = useState('');
    const [scoreSaved, setScoreSaved] = useState(false);
    const [chainVisible, setChainVisible] = useState(true);
    const getRandomWord = (): string => {
        const randomIndex = Math.floor(Math.random() * words.length);
        return words[randomIndex];
    };
    const [palabras, setPalabras] = useState<string[]>([getRandomWord()]);

    const [points, setPoints] = useState(0);

    useEffect(() => {
        // La palabra inicial da comienzo al juego
        if (gameFinishedRef.current) return;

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

        const { word, requestId } = pendingWord;
        setLoading(true);

        validateWord(word)
            .then((exists) => {
                if (requestId !== validationRequestIdRef.current || gameFinishedRef.current) return;

                if (!exists) {
                    setError("La palabra no existe en el diccionario.");
                    return;
                }

                setPalabras((prev) => [...prev, word]);
                setPoints((prev) => prev + word.length);
                setError("");
            })
            .catch(() => {
                if (requestId !== validationRequestIdRef.current || gameFinishedRef.current) return;
                setError("No se pudo validar la palabra. Intente más tarde");
            })
            .finally(() => {
                if (requestId !== validationRequestIdRef.current) return;
                setLoading(false);
                setPendingWord(null);
            });

    }, [pendingWord]);

    const handleFinish = useCallback(() => {
        gameFinishedRef.current = true;
        validationRequestIdRef.current += 1;
        timerRef.current?.pause();
        setPendingWord(null);
        setLoading(false);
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
        validationRequestIdRef.current += 1;
        gameFinishedRef.current = false;
        setPendingWord(null);
        setLoading(false);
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

        if (!word || gameStatus === "finished" || gameFinishedRef.current) return;

        if (validationError) {
            setError(validationError);
            return;
        }
        setError('');
        setPendingWord({
            word,
            requestId: ++validationRequestIdRef.current,
        });
    };

    const ultimasPalabras = palabras.slice(-3);
    const historialInvertido = palabras
        .map((palabra, index) => ({ palabra, index }))
        .reverse();
    const scoreHue = Math.max(0, 120 - (Math.min(points, 150) / 150) * 120);
    const scoreColor = `hsl(${scoreHue} 90% 55%)`;
    const scoreGlow = `0 0 12px hsl(${scoreHue} 100% 55% / 0.8)`;

    return (
        <PageContainer contentClassName="game-page-content">
            <div className={`game-layout${chainVisible ? '' : ' game-layout-history-hidden'}`}>
                <main className="game-play-area">
                    <section className="game-heading">
                        <h1>Game</h1>
                        <button
                            className="chain-toggle"
                            type="button"
                            aria-expanded={chainVisible}
                            aria-controls="word-chain"
                            onClick={() => setChainVisible((visible) => !visible)}
                        >
                            {chainVisible ? "Ocultar historial" : "Mostrar historial"}
                        </button>
                    </section>

                    <section className="timer-section">
                        <Timer
                            ref={timerRef}
                            initialTime={15}
                            onFinish={handleFinish}
                        />
                        <div
                            className={`timer-display score-display${points > 150 ? ' score-display-overload' : ''}`}
                            aria-live="polite"
                            aria-atomic="true"
                        >
                            <span className="timer-label">PUNTAJE</span>
                            <h2 style={{ color: scoreColor, textShadow: scoreGlow }}>{points}</h2>
                        </div>
                    </section>

                    {/* Espacio reservado para mensajes */}
                    <section className="message-section" aria-live="polite">
                        {error && <p className="error">{error}</p>}
                        {loading && <p>Verificando palabra...</p>}
                    </section>

                    <section className="words-section">
                        <ul className="words-list" aria-label="Últimas palabras">
                            {ultimasPalabras.map((palabra, index) => (
                                <CardWord key={`${palabras.length - ultimasPalabras.length + index}-${palabra}`} word={palabra} />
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
                </main>
                <aside id="word-chain" className="word-history" aria-label="Historial completo de palabras" hidden={!chainVisible}>
                    <h2>Historial completo</h2>
                    <ol className="word-chain-list">
                        {historialInvertido.map(({ palabra, index }) => (
                            <li
                                className={`word-chain-item${index === palabras.length - 1 && index > 0 ? ' word-chain-item-drop' : ''}`}
                                key={`${index}-${palabra}`}
                            >
                                <CardWord word={palabra} compact />
                                {index < palabras.length - 1 && (
                                    <span className="word-chain-arrow" aria-hidden="true">↑</span>
                                )}
                            </li>
                        ))}
                    </ol>
                </aside>
            </div>
        </PageContainer>
    )
}

export default Game