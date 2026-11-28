import {useRef, useState} from 'react'
import {validateWord} from '../utils/wordValidator'
import './styles/WordForm.css'


type WordFormProps = {
    onSubmit: (word: string) => void;
    onError: (message: string) => void;
};

// El formulario valida el formato de la palabra ingresada.

const WordForm = ({ onSubmit, onError }: WordFormProps) => {
    const [word, setWord] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const wordCleaned = word.trim();
        const validationError = validateWord(wordCleaned);
        if (validationError) {
            onError(validationError);
            inputRef.current?.focus();
            return;
        }
        onError('');
        onSubmit(wordCleaned);
        setWord('');
        inputRef.current?.focus();
    };

    return (
        <form className="word-form" onSubmit={handleSubmit}>
            <input
                ref={inputRef}
                autoFocus
                className="word-input"
                type="text"
                value={word}
                onChange={(e) => setWord(e.target.value)}
                placeholder="Presiona enter para enviar"
            />
            <button className="btn-form" type="submit">Enviar</button>
        </form>
    );
};

export default WordForm;