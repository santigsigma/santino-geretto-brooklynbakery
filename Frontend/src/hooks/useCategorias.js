import { useEffect, useState } from "react";
import { getCategorias } from "../services/categoriaService.js";

let cache = null;

function useCategorias() {
    const [categorias, setCategorias] = useState(cache ?? []);

    useEffect(() => {
        if (cache) {
            return;
        }

        getCategorias()
            .then((data) => {
                cache = data;
                setCategorias(data);
            })
            .catch(() => setCategorias([]));
    }, []);

    return categorias;
}

export default useCategorias;
