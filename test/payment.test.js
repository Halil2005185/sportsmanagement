import { test } from "node:test";
import assert from "node:assert/strict";
import {
    detectBrand,
    formatCardNumber,
    formatExpiry,
    isValidCardNumber,
    isValidCvv,
    isValidExpiry,
    loadOrder,
    saveOrder,
} from "../src/utils/payment.js";

test("card numbers are checked with the Luhn checksum", () => {
    assert.ok(isValidCardNumber("4242 4242 4242 4242"));
    assert.ok(isValidCardNumber("5555555555554444"));
    assert.ok(!isValidCardNumber("4242 4242 4242 4243"));
    assert.ok(!isValidCardNumber("4242"));
    assert.ok(!isValidCardNumber(""));
});

test("a card is valid until the end of its expiry month", () => {
    const now = new Date(2026, 11, 31);
    assert.ok(isValidExpiry("12/26", now));
    assert.ok(isValidExpiry("01/27", now));
    assert.ok(!isValidExpiry("11/26", now));
    assert.ok(!isValidExpiry("13/27", now));
    assert.ok(!isValidExpiry("00/27", now));
    assert.ok(!isValidExpiry("1/27", now));
});

test("the CVV has 3 or 4 digits", () => {
    assert.ok(isValidCvv("123"));
    assert.ok(isValidCvv("1234"));
    assert.ok(!isValidCvv("12"));
    assert.ok(!isValidCvv("12a"));
});

test("inputs are formatted while typing", () => {
    assert.equal(formatCardNumber("4242424242424242"), "4242 4242 4242 4242");
    assert.equal(formatCardNumber("42a42-4"), "4242 4");
    assert.equal(formatExpiry("1226"), "12/26");
    assert.equal(formatExpiry("12"), "12");
});

test("the card brand is detected", () => {
    assert.equal(detectBrand("4242"), "visa");
    assert.equal(detectBrand("5555"), "mastercard");
    assert.equal(detectBrand("2221"), "mastercard");
    assert.equal(detectBrand("9999"), null);
});

test("an order survives a page change, and broken data is ignored", () => {
    const store = new Map();
    globalThis.sessionStorage = {
        getItem: (key) => store.get(key) ?? null,
        setItem: (key, value) => store.set(key, value),
    };
    assert.equal(loadOrder(), null);
    saveOrder({ plan: "card1" });
    assert.deepEqual(loadOrder(), { plan: "card1" });
    store.set("lastOrder", "{broken");
    assert.equal(loadOrder(), null);
});
