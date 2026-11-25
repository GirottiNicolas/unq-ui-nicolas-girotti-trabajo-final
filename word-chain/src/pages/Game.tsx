import { useState } from "react"
import Header from "../components/Header"
import Timer from "../components/Timer"
import WordForm from "../components/WordForm"
import '../pages/styles/Game.css'

const Game = () => {

    const [palabras, setPalabras] = useState<string[]>(["Casa"]);

    const handleNewWord = (word: string) => {
        console.log("Palabra recibida:", word);

        setPalabras((prev) => [...prev, word]);
    };

    return (
        <main className="game">
            <Header />
            <div className="game-container">
                <h1>Game</h1>
                <Timer></Timer>

                <WordForm onSubmit={handleNewWord} /> 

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