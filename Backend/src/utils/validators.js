const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const isNonEmptyString = (value) => typeof value === "string" && value.trim() !== "";

export const isValidEmail = (value) => typeof value === "string" && EMAIL_REGEX.test(value.trim());

export const isPositiveInteger = (value) => Number.isInteger(value) && value > 0;
