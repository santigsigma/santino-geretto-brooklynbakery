import { createContext, useCallback, useContext, useMemo, useState } from "react";

const NotificationContext = createContext(null);

const DURATION_MS = 5000;

export function NotificationProvider({ children }) {
    const [notifications, setNotifications] = useState([]);

    const dismiss = useCallback((id) => {
        setNotifications((current) => current.filter((item) => item.id !== id));
    }, []);

    const notify = useCallback(
        (type, message) => {
            const id = crypto.randomUUID();
            setNotifications((current) => [...current, { id, type, message }]);
            setTimeout(() => dismiss(id), DURATION_MS);
        },
        [dismiss]
    );

    const api = useMemo(
        () => ({
            success: (message) => notify("success", message),
            error: (message) => notify("error", message)
        }),
        [notify]
    );

    return (
        <NotificationContext.Provider value={api}>
            {children}
            <div className="toast-container" aria-live="polite">
                {notifications.map((item) => (
                    <div
                        key={item.id}
                        className={`toast toast--${item.type}`}
                        role={item.type === "error" ? "alert" : "status"}
                    >
                        <p>{item.message}</p>
                        <button
                            type="button"
                            className="toast__close"
                            onClick={() => dismiss(item.id)}
                            aria-label="Cerrar notificación"
                        >
                            ×
                        </button>
                    </div>
                ))}
            </div>
        </NotificationContext.Provider>
    );
}

export function useNotification() {
    const context = useContext(NotificationContext);

    if (!context) {
        throw new Error("useNotification debe usarse dentro de NotificationProvider");
    }

    return context;
}
