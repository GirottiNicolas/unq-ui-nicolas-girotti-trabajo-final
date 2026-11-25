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