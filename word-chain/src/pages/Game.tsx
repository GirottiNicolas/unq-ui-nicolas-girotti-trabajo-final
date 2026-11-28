import { useState } from "react"
import Header from "../components/Header"
import Timer from "../components/Timer"
import WordForm from "../components/WordForm"
import '../pages/styles/Game.css'
import { validateNextWord } from "../utils/wordValidator"

const Game = () => {

    const [palabras, setPalabras] = useState<string[]>(["Casa"]);
    const [error, setError] = useState('');
    
    const handleNewWord = (word: string) => {
        console.log("Palabra recibida:", word);

        const previousWord = palabras[palabras.length - 1];
        const validationError = validateNextWord(previousWord, word);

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
                <Timer initialTime={15} onFinish={() => {}} />

                <WordForm onSubmit={handleNewWord} /> 
                
                {error && <p className="error">{error}</p>}
                
                <ul>
                    {palabras.map((palabra, index) => (
                        <li key={index}>{palabra}</li>
                    ))}
                </ul>
            </div>
        </main>  
    )
}

export default Game