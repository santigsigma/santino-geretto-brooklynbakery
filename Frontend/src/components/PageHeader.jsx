function PageHeader({ title, description, children }) {
    return (
        <div className="page-header">
            <div>
                <h1>{title}</h1>
                {description && <p className="page-header__description">{description}</p>}
            </div>
            {children}
        </div>
    );
}

export default PageHeader;
