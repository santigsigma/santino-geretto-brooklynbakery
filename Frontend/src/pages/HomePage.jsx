import { Link } from "react-router-dom";

const locales = ["Belgrano", "Palermo", "Olivos", "Munro", "OM", "San Isidro", "Devoto"];

function HomePage() {
    return (
        <>
            <section className="hero">
                <p className="hero__eyebrow">Coffee, pastelería y panadería</p>
                <h1>Tu ritual del día</h1>
                <p className="hero__text">
                    Administrá el catálogo de productos de Brooklyn: consultá el stock, cargá novedades y mantené los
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
            <section className="locations" aria-labelledby="locales-titulo">
                <h2 id="locales-titulo">Nuestros locales</h2>
                <ul className="locations__list">
                    {locales.map((local) => (
                        <li key={local}>{local}</li>
                    ))}
                </ul>
            </section>
        </>
    );
}

export default HomePage;
