// hello.js
// Simple console app that performs basic math operations
// Requirements: functions, loops, and error handling

const readline = require("readline");

// Create interface for user input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Function to validate number
function getNumberInput(question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      const num = Number(answer);
      if (isNaN(num)) {
        console.log("❌ Error: Please enter a valid number.");
        resolve(getNumberInput(question)); // ask again
      } else {
        resolve(num);
      }
    });
  });
}

// Math functions
function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
  if (b === 0) return "Error: Division by zero!";
  return a / b;
}
function average(a, b) { return (a + b) / 2; }

// Main loop
async function main() {
  console.log("=== Simple Calculator ===");

  let continueProgram = true;

  while (continueProgram) {
    const num1 = await getNumberInput("Enter first number: ");
    const num2 = await getNumberInput("Enter second number: ");

    console.log("\n--- RESULTS ---");
    console.log("Addition: " + add(num1, num2));
    console.log("Subtraction: " + subtract(num1, num2));
    console.log("Multiplication: " + multiply(num1, num2));
    console.log("Division: " + divide(num1, num2));
    console.log("Average: " + average(num1, num2));
    console.log("-----------------\n");

    // ask if user wants to continue
    const answer = await new Promise((resolve) => {
      rl.question("Do you want to calculate again? (y/n): ", resolve);
    });

    if (answer.toLowerCase() !== "y") {
      continueProgram = false;
      console.log("Goodbye!");
    }
  }

  rl.close();
}

main();
