import { request } from "./api.js";

export function getCategorias() {
    return request("/categorias");
}
