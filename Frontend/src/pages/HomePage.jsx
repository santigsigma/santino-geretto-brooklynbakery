import { Link } from "react-router-dom";

function HomePage() {
    return (
        <section className="hero">
            <p className="hero__eyebrow">Panadería y pastelería</p>
            <h1>Brooklyn Bakery</h1>
            <p className="hero__text">
                Administrá el catálogo de productos de la panadería: consultá el stock, cargá novedades y mantené los
                precios al día.
            </p>
            <div className="hero__actions">
                <Link to="/productos" className="btn btn--primary">
                    Ver productos
                </Link>
                <Link to="/productos/nuevo" className="btn btn--secondary">
                    Agregar producto
                </Link>
            </div>
        </section>
    );
}

export default HomePage;
