import {useState} from 'react'


type WordFormProps = {
    onSubmit: (word: string) => void;
};

const WordForm = ({ onSubmit }: WordFormProps) => {
    const [word, setWord] = useState('');

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const wordCleaned = word.trim();
        if (wordCleaned === '') {
            return;
        }
        onSubmit(wordCleaned);
        setWord('');
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={word}
                onChange={(e) => setWord(e.target.value)}
                placeholder="Ingresa una palabra"
            />
            <button type="submit">Enviar</button>
        </form>
    );
};

export default WordForm;