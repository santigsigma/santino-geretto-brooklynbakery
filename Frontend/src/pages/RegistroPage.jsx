import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../components/Button.jsx";
import FormField from "../components/FormField.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { useNotification } from "../components/Notifications.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { emptyRegistro, validateRegistro } from "../utils/validators.js";

function RegistroPage() {
    const { register } = useAuth();
    const notify = useNotification();
    const navigate = useNavigate();
    const [values, setValues] = useState(emptyRegistro);
    const [errors, setErrors] = useState({});
    const [saving, setSaving] = useState(false);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setValues((current) => ({ ...current, [name]: value }));
        setErrors((current) => ({ ...current, [name]: undefined }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        const validationErrors = validateRegistro(values);
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) {
            document.getElementById(Object.keys(validationErrors)[0])?.focus();
            return;
        }

        setSaving(true);
        try {
            const user = await register({
                nombre: values.nombre.trim(),
                apellido: values.apellido.trim(),
                telefono: values.telefono.trim(),
                email: values.email.trim(),
                password: values.password
            });
            notify.success(`Tu cuenta se creó correctamente. ¡Bienvenido, ${user.nombre}!`);
            navigate("/tienda", { replace: true });
        } catch (err) {
            notify.error(err.message);
        } finally {
            setSaving(false);
        }
    };

    return (
        <>
            <PageHeader title="Crear cuenta" description="Registrate para hacer tus pedidos." />
            <form className="form form--narrow" onSubmit={handleSubmit} noValidate>
                <div className="form__row">
                    <FormField
                        id="nombre"
                        label="Nombre"
                        autoComplete="given-name"
                        required
                        value={values.nombre}
                        onChange={handleChange}
                        error={errors.nombre}
                    />
                    <FormField
                        id="apellido"
                        label="Apellido"
                        autoComplete="family-name"
                        required
                        value={values.apellido}
                        onChange={handleChange}
                        error={errors.apellido}
                    />
                </div>
                <FormField
                    id="telefono"
                    label="Teléfono"
                    type="tel"
                    autoComplete="tel"
                    value={values.telefono}
                    onChange={handleChange}
                />
                <FormField
                    id="email"
                    label="Email"
                    type="email"
                    autoComplete="email"
                    required
                    value={values.email}
                    onChange={handleChange}
                    error={errors.email}
                />
                <FormField
                    id="password"
                    label="Contraseña"
                    type="password"
                    autoComplete="new-password"
                    hint="Mínimo 6 caracteres."
                    required
                    value={values.password}
                    onChange={handleChange}
                    error={errors.password}
                />
                <div className="form__actions">
                    <Button type="submit" loading={saving}>
                        Crear cuenta
                    </Button>
                </div>
                <p className="form__legend">
                    ¿Ya tenés cuenta? <Link to="/ingresar">Ingresá acá</Link>.
                </p>
            </form>
        </>
    );
}

export default RegistroPage;
