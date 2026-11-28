import { useCallback, useEffect, useRef, useState } from "react"
import Header from "../components/Header"
import WordForm from "../components/WordForm"
import '../pages/styles/Game.css'
import { validateNextWord } from "../utils/wordValidator"
import Timer, {type TimerHandle} from "../components/Timer";


type GameStatus = "ready" | "playing" | "finished";


const Game = () => {

    const [palabras, setPalabras] = useState<string[]>(["Casa"]);
    const [error, setError] = useState('');
    const timerRef = useRef<TimerHandle>(null);
    const [gameStatus, setGameStatus] = useState<GameStatus>("ready");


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


    const handleFinish = useCallback(() => {
        setGameStatus("finished");
    }, []);


    // Reiniciar partida.
    const handleReset = () => {
        setPalabras(["Queso"]);
        setGameStatus("ready");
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
        setPalabras((prev) => [...prev, word]);
    };

    return (
        <main className="game">
            <Header />
            <div className="game-container">
                <h1>Game</h1>
                <Timer ref={timerRef} initialTime={15} onFinish={handleFinish} />

                {error && <p className="error">{error}</p>}
                
                <ul>
                    {palabras.map((palabra, index) => (
                        <li key={index}>{palabra}</li>
                    ))}
                </ul>

                {gameStatus !== "finished" && (
                <WordForm onSubmit={handleNewWord} />
                )}

                {gameStatus === "finished" && (
                    <div>
                        <h2>¡Tiempo terminado!</h2>
                        <button onClick={handleReset}>
                            Volver a jugar
                        </button>
                    </div>
                )}


            </div>
        </main>  
    )
}

export default Game