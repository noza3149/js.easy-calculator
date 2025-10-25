// #1 easy calculator
let num1 = 10;
let num2 = 24;

let sum = num1 + num2;
console.log("The sum is: " + sum);

let difference = num2 - num1;
console.log("The difference is: " + difference);

let product = num1 * num2;
console.log("The product is: " + product);

let quotient = num2 / num1;
console.log("The quotient is: " + quotient);

let remainder = num2 % num1;
console.log("The remainder is: " + remainder);

// #2 age check

let age = 32;
if (age >= 18) {
    console.log("You are adult.");
} else {
    console.log("You are not adult.");
}


// #3 score calculate

let score = 85;
if (score >= 90) {
    console.log("Grade: A");
} else  if (score >= 80 && score < 90) {
    console.log("Grade: B");
} else  if (score >= 70 && score < 80) {
    console.log("Grade: C");
} else {
    console.log("Grade: F");
}

// #4 shopping

let price = 150;
let quantity = 20;
let totalCost = price * quantity;
console.log("Total cost: " + totalCost);

if (totalCost > 100) { totalCost = totalCost - (totalCost * 0.1); }
console.log("Total cost 20 quantity after discount (if applicable): " + totalCost);

// #5 number comparison

let a = 18;
let b = 25;
let c = 13;

let allPositive = (a > 0) && (b > 0) && (c > 0);
console.log("All numbers positive: " + allPositive);

let anyNegative = (a < 0) || (b < 0) || (c < 0);
console.log("Any number negative: " + anyNegative);

// #6 user login simulation

let username = "noza123";
let password = "pass555";

let inputUsername = "noza123";
let inputPassword = "pass555";

if  (inputUsername ===username && inputPassword === password) {
    console.log("Login successful.");
} else {
    console.log("Login failed.");
}

// #7 temperature conversion

let celsius = 10;
let fahrenheit = (celsius * 9/5) + 32;
console.log(celsius + "°C is equal to " + fahrenheit + "°F");

if (celsius < 15) {
    console.log("cold");
}  else  if (celsius >= 15 && celsius <= 25) {
    console.log("warm");
} else {
    console.log("hot");
}
