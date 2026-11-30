import { getToken } from "./session.js";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000/api";

export async function request(path, options = {}) {
    const token = getToken();
    let response;

    try {
        response = await fetch(`${API_URL}${path}`, {
            ...options,
            headers: {
                "Content-Type": "application/json",
                ...(token && { Authorization: `Bearer ${token}` })
            }
        });
    } catch {
        throw new Error("No se pudo conectar con el servidor.");
    }

    const body = await response.json().catch(() => null);

    if (!response.ok || !body?.success) {
        throw new Error(body?.message ?? "Ocurrió un error inesperado.");
    }

    return body.data;
}
