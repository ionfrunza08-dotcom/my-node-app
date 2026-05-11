// src/calculator.js - logica aplicatiei

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) throw new Error("Nu se poate împărți la zero");
  return a / b;
}

module.exports = { add, subtract, multiply, divide };
