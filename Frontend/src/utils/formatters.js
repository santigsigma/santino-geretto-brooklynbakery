const currencyFormatter = new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS"
});

export function formatPrice(value) {
    return currencyFormatter.format(value);
}
