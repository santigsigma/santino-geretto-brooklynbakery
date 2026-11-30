import panaderia from "../assets/panaderia.jpg";
import pasteleria from "../assets/pasteleria.jpg";
import galletitas from "../assets/galletitas.jpg";
import cafe from "../assets/cafe.jpg";

const imagenesPorCategoria = {
    1: panaderia,
    2: pasteleria,
    3: galletitas,
    4: cafe
};

export function getCategoriaImagen(idCategoria) {
    return imagenesPorCategoria[idCategoria];
}
