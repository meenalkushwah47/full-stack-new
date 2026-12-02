/*
TASK 9: Memoized Total
Topics: memoization, closures
Cache a calculation so the same input is not recalculated.
*/

function memoizedSumToN() {
  const cache = new Map();

  return function (n) {
    if (cache.has(n)) {
      console.log("Returned from cache for", n);
      return cache.get(n);
    }

    let sum = 0;
    for (let number = 1; number <= n; number++) {
      sum += number;
    }

    cache.set(n, sum);
    console.log("Calculated and cached", n);
    return sum;
  };
}

const sumToN = memoizedSumToN();
console.log(sumToN(100));
console.log(sumToN(100));
console.log(sumToN(50));
