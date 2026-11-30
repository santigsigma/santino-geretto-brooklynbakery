import categoriaRepository from "../repositories/CategoriaRepository.js";

class CategoriaService {
    getAll() {
        return categoriaRepository.findAll();
    }

    exists(id) {
        return categoriaRepository.findById(id) !== undefined;
    }
}

export default new CategoriaService();
