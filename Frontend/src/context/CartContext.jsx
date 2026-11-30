import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);

const CART_KEY = "brooklyn_cart";

function loadCart() {
    try {
        const saved = JSON.parse(localStorage.getItem(CART_KEY));
        return Array.isArray(saved) ? saved : [];
    } catch {
        return [];
    }
}

export function CartProvider({ children }) {
    const [items, setItems] = useState(loadCart);

    useEffect(() => {
        localStorage.setItem(CART_KEY, JSON.stringify(items));
    }, [items]);

    const addItem = useCallback((idProducto, cantidad = 1) => {
        setItems((current) => {
            const existing = current.find((item) => item.idProducto === idProducto);

            if (!existing) {
                return [...current, { idProducto, cantidad }];
            }

            return current.map((item) =>
                item.idProducto === idProducto ? { ...item, cantidad: item.cantidad + cantidad } : item
            );
        });
    }, []);

    const setCantidad = useCallback((idProducto, cantidad) => {
        setItems((current) =>
            current.map((item) => (item.idProducto === idProducto ? { ...item, cantidad } : item))
        );
    }, []);

    const removeItem = useCallback((idProducto) => {
        setItems((current) => current.filter((item) => item.idProducto !== idProducto));
    }, []);

    const clear = useCallback(() => setItems([]), []);

    const value = useMemo(
        () => ({
            items,
            totalItems: items.reduce((total, item) => total + item.cantidad, 0),
            addItem,
            setCantidad,
            removeItem,
            clear
        }),
        [items, addItem, setCantidad, removeItem, clear]
    );

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error("useCart debe usarse dentro de CartProvider");
    }

    return context;
}
