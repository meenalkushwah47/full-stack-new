/*
TASK 3: Shopping Cart
Topics: arrays, objects, map, reduce
Calculate the total price of items in a cart.
*/

const cart = [
  { item: "Notebook", price: 60, quantity: 2 },
  { item: "Pen", price: 15, quantity: 5 },
  { item: "Bag", price: 750, quantity: 1 }
];

const itemTotals = cart.map(product => ({
  item: product.item,
  total: product.price * product.quantity
}));

const grandTotal = itemTotals.reduce((sum, product) => sum + product.total, 0);

console.log("Cart:", itemTotals);
console.log("Grand total: ₹" + grandTotal);
