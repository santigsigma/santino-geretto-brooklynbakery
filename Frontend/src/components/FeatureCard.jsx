function FeatureCard({ image, title, children }) {
    return (
        <article className="feature-card">
            {image && <img src={image} alt="" width="72" height="72" />}
            <h3>{title}</h3>
            {children}
        </article>
    );
}

export default FeatureCard;
