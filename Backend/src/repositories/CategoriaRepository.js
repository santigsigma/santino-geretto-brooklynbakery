import Categoria from "../models/Categoria.js";

class CategoriaRepository {
    constructor() {
        this.categorias = [
            new Categoria(1, "Panadería", "Panes y masas saladas"),
            new Categoria(2, "Pastelería", "Medialunas, tortas y budines"),
            new Categoria(3, "Galletitas", "Cookies y galletitas"),
            new Categoria(4, "Café y bebidas", "Café, té y bebidas frías")
        ];
    }

    findAll() {
        return this.categorias;
    }

    findById(id) {
        return this.categorias.find((categoria) => categoria.id === id);
    }
}

export default new CategoriaRepository();
