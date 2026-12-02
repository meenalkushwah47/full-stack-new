/*
TASK 8: Discount Calculator
Topics: currying, functions
Create a function that applies a fixed discount percentage to prices.
*/

const applyDiscount = discountPercent => price =>
  price - (price * discountPercent / 100);

const studentDiscount = applyDiscount(10);
const festivalDiscount = applyDiscount(25);

console.log("Student price:", studentDiscount(1000)); // 900
console.log("Festival price:", festivalDiscount(1000)); // 750
