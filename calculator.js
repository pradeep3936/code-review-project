function add(a, b) {
  return a + b;
}

function divide(a, b) {
  return a / b;
}

function calculate(a, b) {
  return add(a, b) + divide(a, b);
}

module.exports = { add, divide, calculate };
