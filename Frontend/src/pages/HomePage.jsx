import { Link } from "react-router-dom";
import FeatureCard from "../components/FeatureCard.jsx";
import logo from "../assets/logo.jpg";
import ubicacion from "../assets/ubicacion.jpg";
import delivery from "../assets/delivery.jpg";
import catering from "../assets/catering.jpg";
import { useAuth } from "../context/AuthContext.jsx";
import useCategorias from "../hooks/useCategorias.js";
import { getCategoriaImagen } from "../utils/categorias.js";

const locales = ["Belgrano", "Palermo", "Olivos", "Munro", "OM", "San Isidro", "Devoto"];

function HomePage() {
    const { user } = useAuth();
    const categorias = useCategorias();

    return (
        <>
            <section className="hero">
                <img
                    className="hero__logo"
                    src={logo}
                    alt="Logo de Brooklyn Coffee & Bakery"
                    width="120"
                    height="120"
                />
                <p className="hero__eyebrow">Coffee, pastelería y panadería</p>
                <h1>Tu ritual del día</h1>
                <p className="hero__text">
                    Elegí tus productos favoritos, armá tu carrito y confirmá tu compra desde acá.
                </p>
                <div className="hero__actions">
                    <Link to="/tienda" className="btn btn--primary">
                        Ir a la tienda
                    </Link>
                    {user ? (
                        <Link to="/pedidos" className="btn btn--secondary">
                            Mis pedidos
                        </Link>
                    ) : (
                        <Link to="/registro" className="btn btn--secondary">
                            Crear cuenta
                        </Link>
                    )}
                </div>
            </section>

            <section className="home-section" aria-labelledby="categorias-titulo">
                <h2 id="categorias-titulo">Categorías</h2>
                <div className="card-grid">
                    {categorias.map((categoria) => (
                        <FeatureCard
                            key={categoria.id}
                            image={getCategoriaImagen(categoria.id)}
                            title={categoria.nombre}
                        />
                    ))}
                </div>
            </section>

            <section className="home-section" aria-labelledby="servicios-titulo">
                <h2 id="servicios-titulo">Más de Brooklyn</h2>
                <div className="card-grid card-grid--wide">
                    <FeatureCard image={delivery} title="Delivery">
                        <p>Tus favoritos, donde estés.</p>
                    </FeatureCard>
                    <FeatureCard image={catering} title="Catering">
                        <p>Pastelería y panadería para tus eventos.</p>
                    </FeatureCard>
                    <FeatureCard image={ubicacion} title="Locales">
                        <ul className="locations__list">
                            {locales.map((local) => (
                                <li key={local}>{local}</li>
                            ))}
                        </ul>
                    </FeatureCard>
                </div>
            </section>
        </>
    );
}

export default HomePage;
