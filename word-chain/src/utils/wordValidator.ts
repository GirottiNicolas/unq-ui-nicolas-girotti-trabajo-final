
// Validacion de palabra para formulario
export const validateWord = (word: string): string | null => {
    const cleaned = word.trim();

    if (!cleaned) {
        return 'Debes ingresar una palabra.';
    }

    if (!/^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ]+$/.test(cleaned)) {
        return 'Ingresa una sola palabra, sin espacios ni números.';
    }

    if (cleaned.length < 2) {
        return 'La palabra debe tener al menos 2 letras.';
    }

    return null;
};

const normalizeForComparison = (word: string): string =>
    word.toLowerCase().normalize("NFD").replace(/[\u0301\u0308]/g, "");

// Validacion de palabra segun las normas del juego
export const validateNextWord = (
    previousWord: string,
    newWord: string,
    palabras: string[]
): string | null => {

    const previousLastLetter = previousWord.trim().slice(-1);
    const lastLetter = normalizeForComparison(previousLastLetter);

    const firstLetter = normalizeForComparison(newWord.trim().charAt(0));

    if (firstLetter !== lastLetter) {
        return `La palabra debe comenzar con la letra "${previousLastLetter.toLowerCase()}".`;
    }

     // Evitar palabras repetidas.
    const repetida = palabras.some(
        palabra => normalizeForComparison(palabra) === normalizeForComparison(newWord)
    );

    if (repetida) {
        return 'Ya has ingresado esa palabra.';
    }

    return null;
};