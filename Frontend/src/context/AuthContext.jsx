import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import * as authService from "../services/authService.js";
import { clearToken, getToken, setToken } from "../services/session.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(Boolean(getToken()));

    useEffect(() => {
        if (!getToken()) {
            return;
        }

        authService
            .getMe()
            .then(setUser)
            .catch(clearToken)
            .finally(() => setLoading(false));
    }, []);

    const startSession = useCallback(({ token, user: loggedUser }) => {
        setToken(token);
        setUser(loggedUser);
        return loggedUser;
    }, []);

    const login = useCallback(
        async (credenciales) => startSession(await authService.login(credenciales)),
        [startSession]
    );

    const register = useCallback(
        async (datos) => startSession(await authService.register(datos)),
        [startSession]
    );

    const logout = useCallback(async () => {
        try {
            await authService.logout();
        } finally {
            clearToken();
            setUser(null);
        }
    }, []);

    const value = useMemo(
        () => ({ user, loading, login, register, logout }),
        [user, loading, login, register, logout]
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth debe usarse dentro de AuthProvider");
    }

    return context;
}
