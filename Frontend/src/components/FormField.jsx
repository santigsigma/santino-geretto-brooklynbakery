function FormField({ id, label, error, hint, multiline = false, required = false, ...inputProps }) {
    const describedBy = [error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(" ");
    const Control = multiline ? "textarea" : "input";

    return (
        <div className="field">
            <label htmlFor={id}>
                {label}
                {required && <span aria-hidden="true"> *</span>}
            </label>
            <Control
                id={id}
                name={id}
                required={required}
                aria-invalid={Boolean(error)}
                aria-describedby={describedBy || undefined}
                {...inputProps}
            />
            {hint && (
                <p id={`${id}-hint`} className="field__hint">
                    {hint}
                </p>
            )}
            {error && (
                <p id={`${id}-error`} className="field__error">
                    {error}
                </p>
            )}
        </div>
    );
}

export default FormField;
