// tests/calculator.test.js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { add, subtract, multiply, divide } = require("../src/calculator");

test("add: aduna corect doua numere", () => {
  assert.equal(add(2, 3), 5);
  assert.equal(add(-1, 1), 0);
  assert.equal(add(0, 0), 0);
});

test("subtract: scade corect doua numere", () => {
  assert.equal(subtract(10, 3), 7);
  assert.equal(subtract(0, 5), -5);
});

test("multiply: inmulteste corect", () => {
  assert.equal(multiply(4, 5), 20);
  assert.equal(multiply(-2, 3), -6);
  assert.equal(multiply(0, 100), 0);
});

test("divide: imparte corect", () => {
  assert.equal(divide(10, 2), 5);
  assert.equal(divide(7, 2), 3.5);
});

test("divide: arunca eroare la impartire cu zero", () => {
  assert.throws(() => divide(5, 0), /zero/);
});
