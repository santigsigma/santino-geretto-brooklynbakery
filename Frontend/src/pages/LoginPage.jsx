import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Button from "../components/Button.jsx";
import FormField from "../components/FormField.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { useNotification } from "../components/Notifications.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { emptyLogin, validateLogin } from "../utils/validators.js";

function LoginPage() {
    const { login } = useAuth();
    const notify = useNotification();
    const navigate = useNavigate();
    const location = useLocation();
    const [values, setValues] = useState(emptyLogin);
    const [errors, setErrors] = useState({});
    const [saving, setSaving] = useState(false);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setValues((current) => ({ ...current, [name]: value }));
        setErrors((current) => ({ ...current, [name]: undefined }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        const validationErrors = validateLogin(values);
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) {
            document.getElementById(Object.keys(validationErrors)[0])?.focus();
            return;
        }

        setSaving(true);
        try {
            const user = await login({ email: values.email.trim(), password: values.password });
            notify.success(`¡Hola, ${user.nombre}!`);
            navigate(location.state?.from ?? "/tienda", { replace: true });
        } catch (err) {
            notify.error(err.message);
        } finally {
            setSaving(false);
        }
    };

    return (
        <>
            <PageHeader title="Ingresar" description="Accedé a tu cuenta para comprar y ver tus pedidos." />
            <form className="form form--narrow" onSubmit={handleSubmit} noValidate>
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
                    autoComplete="current-password"
                    required
                    value={values.password}
                    onChange={handleChange}
                    error={errors.password}
                />
                <div className="form__actions">
                    <Button type="submit" loading={saving}>
                        Ingresar
                    </Button>
                </div>
                <p className="form__legend">
                    ¿Todavía no tenés cuenta? <Link to="/registro">Creá una acá</Link>.
                </p>
            </form>
        </>
    );
}

export default LoginPage;
