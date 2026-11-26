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


export const validateNextWord = (
    previousWord: string,
    newWord: string
): string | null => {

    const lastLetter = previousWord
        .trim()
        .slice(-1)
        .toLowerCase();

    const firstLetter = newWord
        .trim()
        .charAt(0)
        .toLowerCase();

    if (firstLetter !== lastLetter) {
        return `La palabra debe comenzar con la letra "${lastLetter}".`;
    }

    return null;
};