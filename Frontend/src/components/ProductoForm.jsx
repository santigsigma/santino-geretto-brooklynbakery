import { useState } from "react";
import { Link } from "react-router-dom";
import Button from "./Button.jsx";
import FormField from "./FormField.jsx";
import { emptyProducto, toProductoPayload, validateProducto } from "../utils/validators.js";
import useCategorias from "../hooks/useCategorias.js";

function ProductoForm({ initialValues = emptyProducto, submitLabel, onSubmit }) {
    const categorias = useCategorias();
    const [values, setValues] = useState(initialValues);
    const [errors, setErrors] = useState({});
    const [saving, setSaving] = useState(false);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setValues((current) => ({ ...current, [name]: value }));
        setErrors((current) => ({ ...current, [name]: undefined }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        const validationErrors = validateProducto(values);
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) {
            document.getElementById(Object.keys(validationErrors)[0])?.focus();
            return;
        }

        setSaving(true);
        try {
            await onSubmit(toProductoPayload(values));
        } finally {
            setSaving(false);
        }
    };

    return (
        <form className="form" onSubmit={handleSubmit} noValidate>
            <FormField
                id="nombre"
                label="Nombre"
                required
                value={values.nombre}
                onChange={handleChange}
                error={errors.nombre}
            />
            <FormField
                id="descripcion"
                label="Descripción"
                multiline
                rows={3}
                value={values.descripcion}
                onChange={handleChange}
            />
            <div className="form__row">
                <FormField
                    id="precio"
                    label="Precio (ARS)"
                    type="number"
                    min="0"
                    step="0.01"
                    required
                    value={values.precio}
                    onChange={handleChange}
                    error={errors.precio}
                />
                <FormField
                    id="stock"
                    label="Stock"
                    type="number"
                    min="0"
                    step="1"
                    required
                    value={values.stock}
                    onChange={handleChange}
                    error={errors.stock}
                />
                <FormField
                    id="idCategoria"
                    label="Categoría"
                    options={categorias.map((categoria) => ({ value: categoria.id, label: categoria.nombre }))}
                    value={values.idCategoria}
                    onChange={handleChange}
                    error={errors.idCategoria}
                />
            </div>
            <p className="form__legend">Los campos marcados con * son obligatorios.</p>
            <div className="form__actions">
                <Link to="/productos" className="btn btn--secondary">
                    Cancelar
                </Link>
                <Button type="submit" loading={saving}>
                    {submitLabel}
                </Button>
            </div>
        </form>
    );
}

export default ProductoForm;
