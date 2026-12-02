const greet = (name = "Guest") => {
    return `Hello, ${name}!`;
};

console.log(greet("Meenal"));
console.log(greet());