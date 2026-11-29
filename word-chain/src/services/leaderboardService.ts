const STORAGE_KEY = "word-chain-best-scores";

const isScoreList = (value: unknown): value is number[] =>
    Array.isArray(value) &&
    value.every(
        (score: unknown) => typeof score === "number" && Number.isFinite(score) && score >= 0
    );

export const getBestScores = (): number[] => {
    const storedScores = window.localStorage.getItem(STORAGE_KEY);
    if (storedScores === null) return [];

    const parsedScores: unknown = JSON.parse(storedScores);
    if (!isScoreList(parsedScores)) {
        throw new Error("Los puntajes guardados tienen un formato inválido.");
    }

    return [...parsedScores].sort((first, second) => second - first);
};

export const saveScore = (score: number): void => {
    const scores = getBestScores();
    scores.push(score);
    scores.sort((first, second) => second - first);

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));
};
