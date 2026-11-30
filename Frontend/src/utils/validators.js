export const emptyProducto = {
    nombre: "",
    descripcion: "",
    precio: "",
    stock: "",
    idCategoria: ""
};

export function validateProducto(values) {
    const errors = {};

    if (values.nombre.trim() === "") {
        errors.nombre = "El nombre es obligatorio.";
    }

    if (values.precio === "" || Number(values.precio) < 0) {
        errors.precio = "Ingresá un precio mayor o igual a 0.";
    }

    if (values.stock === "" || !Number.isInteger(Number(values.stock)) || Number(values.stock) < 0) {
        errors.stock = "Ingresá un stock entero mayor o igual a 0.";
    }

    if (
        values.idCategoria !== "" &&
        (!Number.isInteger(Number(values.idCategoria)) || Number(values.idCategoria) <= 0)
    ) {
        errors.idCategoria = "La categoría debe ser un número entero positivo.";
    }

    return errors;
}

export function toProductoPayload(values) {
    const payload = {
        nombre: values.nombre.trim(),
        descripcion: values.descripcion.trim(),
        precio: Number(values.precio),
        stock: Number(values.stock)
    };

    if (values.idCategoria !== "") {
        payload.idCategoria = Number(values.idCategoria);
    }

    return payload;
}

export function fromProducto(producto) {
    return {
        nombre: producto.nombre,
        descripcion: producto.descripcion ?? "",
        precio: String(producto.precio),
        stock: String(producto.stock),
        idCategoria: producto.idCategoria === undefined ? "" : String(producto.idCategoria)
    };
}
