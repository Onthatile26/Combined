function addNumbers(a, b) {
    return a + b;
}

function validateAge(age) {
    return age >= 18;
}

function formatProfile(name, age) {
    return `Name: ${name}, Age: ${age}`;
}

function userSummary(name, age, x, y) {
    let sum = addNumbers(x, y);
    let isAdult = validateAge(age) ? "Adult" : "Minor";
    let profile = formatProfile(name, age);
    return `${profile}, Status: ${isAdult}, Sum of numbers: ${sum}`;
}

const name = prompt("Enter your name:");
const age = parseInt(prompt("Enter your age:"));
const num1 = parseFloat(prompt("Enter the first number:"));
const num2 = parseFloat(prompt("Enter the second number:"));

const summary = userSummary(name, age, num1, num2);
document.getElementById("result").innerText = summary;
