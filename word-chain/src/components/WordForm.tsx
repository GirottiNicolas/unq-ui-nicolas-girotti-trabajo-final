import {useState} from 'react'
import {validateWord} from '../utils/wordValidator'


type WordFormProps = {
    onSubmit: (word: string) => void;
    onError: (message: string) => void;
};

// El formulario valida el formato de la palabra ingresada.

const WordForm = ({ onSubmit, onError }: WordFormProps) => {
    const [word, setWord] = useState('');

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const wordCleaned = word.trim();
        const validationError = validateWord(wordCleaned);
        if (validationError) {
            onError(validationError);
            return;
        }
        onError('');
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