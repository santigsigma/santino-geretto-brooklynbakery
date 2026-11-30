import { request } from "./api.js";

export function getPedidos() {
    return request("/pedidos");
}

export function createPedido(items) {
    return request("/pedidos", {
        method: "POST",
        body: JSON.stringify({ items })
    });
}

export function cancelPedido(id) {
    return request(`/pedidos/${id}/cancelar`, { method: "PATCH" });
}
