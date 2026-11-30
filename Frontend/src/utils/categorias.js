import panaderia from "../assets/panaderia.jpg";
import pasteleria from "../assets/pasteleria.jpg";
import galletitas from "../assets/galletitas.jpg";
import cafe from "../assets/cafe.jpg";

export const categorias = [
    { id: 1, nombre: "Panadería", imagen: panaderia },
    { id: 2, nombre: "Pastelería", imagen: pasteleria },
    { id: 3, nombre: "Galletitas", imagen: galletitas },
    { id: 4, nombre: "Café y bebidas", imagen: cafe }
];

export function getCategoria(id) {
    return categorias.find((categoria) => categoria.id === id);
}
