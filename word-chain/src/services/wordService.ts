import { api } from "./api";

type ValidateWordResponse = {
    exists: boolean;
};

export const validateWord = async (word: string): Promise<boolean> => {
    const response = await api.get<ValidateWordResponse>("/validate", {
        params: { word }
    });

    if (typeof response.data.exists !== "boolean") {
        throw new Error("Respuesta inesperada de la API");
    }

    return response.data.exists;
};