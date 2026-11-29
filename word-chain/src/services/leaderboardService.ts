const STORAGE_KEY = "word-chain-best-scores";
const MAX_SCORES = 10;

export type LeaderboardEntry = {
    name: string;
    score: number;
};

const isScoreList = (value: unknown): value is number[] =>
    Array.isArray(value) &&
    value.every(
        (score: unknown) => typeof score === "number" && Number.isFinite(score) && score >= 0
    );

const isLeaderboardEntry = (value: unknown): value is LeaderboardEntry =>
    typeof value === "object" &&
    value !== null &&
    "name" in value &&
    typeof value.name === "string" &&
    "score" in value &&
    typeof value.score === "number" &&
    Number.isFinite(value.score) &&
    value.score >= 0;

export const getBestScores = (): LeaderboardEntry[] => {
    const storedScores = window.localStorage.getItem(STORAGE_KEY);
    if (storedScores === null) return [];

    const parsedScores: unknown = JSON.parse(storedScores);
    let scores: LeaderboardEntry[];

    if (Array.isArray(parsedScores) && parsedScores.every(isLeaderboardEntry)) {
        scores = parsedScores;
    } else if (isScoreList(parsedScores)) {
        scores = parsedScores.map((score) => ({ name: "Jugador anónimo", score }));
    } else {
        throw new Error("Los puntajes guardados tienen un formato inválido.");
    }

    return [...scores]
        .sort((first, second) => second.score - first.score)
        .slice(0, MAX_SCORES);
};


export const saveScore = (name: string, score: number): void => {
    const trimmedName = name.trim();
    if (!trimmedName) {
        throw new Error("El nombre no puede estar vacío.");
    }

    const scores = getBestScores();

    scores.push({ name: trimmedName, score });

    scores.sort((first, second) => second.score - first.score);

    const bestScores = scores.slice(0, MAX_SCORES);

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bestScores));
};
