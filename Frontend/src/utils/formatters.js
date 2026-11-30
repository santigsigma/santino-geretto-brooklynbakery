const currencyFormatter = new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS"
});

export function formatPrice(value) {
    return currencyFormatter.format(value);
}

const dateFormatter = new Intl.DateTimeFormat("es-AR", {
    dateStyle: "long",
    timeStyle: "short"
});

export function formatDate(isoString) {
    return dateFormatter.format(new Date(isoString));
}
