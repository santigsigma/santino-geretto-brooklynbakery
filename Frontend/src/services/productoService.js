import { request } from "./api.js";

export function getProductos() {
    return request("/productos");
}

export function getProductoById(id) {
    return request(`/productos/${id}`);
}

export function createProducto(producto) {
    return request("/productos", {
        method: "POST",
        body: JSON.stringify(producto)
    });
}

export function updateProducto(id, producto) {
    return request(`/productos/${id}`, {
        method: "PUT",
        body: JSON.stringify(producto)
    });
}

export function deleteProducto(id) {
    return request(`/productos/${id}`, { method: "DELETE" });
}
