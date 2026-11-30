import { request } from "./api.js";

export function register(datos) {
    return request("/auth/register", {
        method: "POST",
        body: JSON.stringify(datos)
    });
}

export function login(credenciales) {
    return request("/auth/login", {
        method: "POST",
        body: JSON.stringify(credenciales)
    });
}

export function logout() {
    return request("/auth/logout", { method: "POST" });
}

export function getMe() {
    return request("/auth/me");
}
