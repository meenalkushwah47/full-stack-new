// Object Destructuring
const user = {
    id: 1,
    name: "Ava",
    role: "admin",
    age: 30
};

const { name, ...others } = user;

console.log("Name:", name);
console.log("Others:", others);


// Array Destructuring
const nums = [1, 2, 3, 4];

const [first, ...rest] = nums;

console.log("First:", first);
console.log("Rest:", rest);