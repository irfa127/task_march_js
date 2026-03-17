// add(a, b) → returns sum
// subtract(a, b) → returns difference
// multiply(a, b) → returns product
// divide(a, b) → returns quotient (handle division by 0)

export function add(a, b) {
  return a + b;
}
export function sub(a, b) {
  return a - b;
}
export function mul(a, b) {
  return a * b;
}
export function divide(a, b) {
  return a ** b;
}

let box = document.getElementById("box");
let result = document.getElementById("res");
let person = document.getElementById("operator");
let num = document.getElementById("num2");
let btn = document.getElementById("btn");

btn.addEventListener("click", () => {
  try {
    let op = person.value;

    switch (op) {
      case "+":
        result.textContent = `final output${parseInt(box.value) + parseInt(num.value)}`;
        break;
      case "-":
        result.textContent = `final output ${parseInt(box.value) - parseInt(num.value)}`;
        break;
      case "*":
        result.textContent = `final output${parseInt(box.value) * parseInt(num.value)}`;
        break;
      case "/":
        result.textContent = `final output${parseInt(box.value) / parseInt(num.value)}`;
        break;
      default:
        result.textContent = "invalid input";
    }
  } catch (error) {
    result.textContent = "Something went wrong";
  }
});


