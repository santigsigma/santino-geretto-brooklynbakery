function Button({
    variant = "primary",
    type = "button",
    loading = false,
    className = "",
    disabled = false,
    children,
    ...props
}) {
    return (
        <button
            type={type}
            className={`btn btn--${variant} ${className}`.trim()}
            disabled={loading || disabled}
            aria-busy={loading}
            {...props}
        >
            {loading ? "Procesando..." : children}
        </button>
    );
}

export default Button;
