// Client-side card helpers for the demo checkout. No card data leaves the browser.

export const PLANS = ["card1", "card2"];
export const ORDER_KEY = "lastOrder";
export const DECLINED_TEST_CARD = "4000000000000002";

export const digitsOnly = (value) => value.replace(/\D/g, "");

export function formatCardNumber(value) {
    return digitsOnly(value).slice(0, 19).replace(/(\d{4})(?=\d)/g, "$1 ");
}

export function formatExpiry(value) {
    const d = digitsOnly(value).slice(0, 4);
    return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
}

export function detectBrand(number) {
    const d = digitsOnly(number);
    if (/^4/.test(d)) return "visa";
    if (/^(5[1-5]|2[2-7])/.test(d)) return "mastercard";
    return null;
}

// Luhn checksum used by all major card networks.
export function isValidCardNumber(number) {
    const d = digitsOnly(number);
    if (d.length < 13 || d.length > 19) return false;
    let sum = 0;
    for (let i = 0; i < d.length; i++) {
        let n = Number(d[d.length - 1 - i]);
        if (i % 2 === 1) {
            n *= 2;
            if (n > 9) n -= 9;
        }
        sum += n;
    }
    return sum % 10 === 0;
}

export function isValidExpiry(value, now = new Date()) {
    const match = /^(\d{2})\/(\d{2})$/.exec(value);
    if (!match) return false;
    const month = Number(match[1]);
    const year = 2000 + Number(match[2]);
    if (month < 1 || month > 12) return false;
    // A card is valid until the end of its expiry month.
    return new Date(year, month, 1) > now;
}

export const isValidCvv = (value) => /^\d{3,4}$/.test(value);

export function createOrderNumber() {
    const random = Math.random().toString(36).slice(2, 8).toUpperCase();
    return `OA-${Date.now().toString().slice(-6)}-${random}`;
}

export function saveOrder(order) {
    sessionStorage.setItem(ORDER_KEY, JSON.stringify(order));
}

export function loadOrder() {
    try {
        return JSON.parse(sessionStorage.getItem(ORDER_KEY));
    } catch {
        return null;
    }
}
