
function add(a, b, c) {
    return a + b + c;
}

function curryConverter(fn) {
    return function curried(...args) {
        if (args.length >= fn.length) {
            return fn(...args);
        }

        return function (...nextArgs) {
            return curried(...args, ...nextArgs);
        };
    };
}

const curryAdd = curryConverter(add);

console.log(curryAdd(10)(20)(30)); 
console.log(curryAdd(10, 20)(30));
console.log(curryAdd(10)(20, 30));
