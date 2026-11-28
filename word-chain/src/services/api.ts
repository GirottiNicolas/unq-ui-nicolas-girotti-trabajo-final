import axios from "axios";


const API_URL = import.meta.env.VITE_API_URL;

if (!API_URL) {
    throw new Error("Falta configurar VITE_API_URL en el archivo .env");
}


export const api = axios.create({
    baseURL: API_URL
});