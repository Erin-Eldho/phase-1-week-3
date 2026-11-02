// 1. Private Counter using createCounter()
function createCounter() {
    let count = 0;
    return {
        increment() {
            count++;
        },
        decrement() {
            count--;
        },
        getCount() {
            return count;
        },
        reset() {
            count = 0;
        }
    };
}

const counter = createCounter();
counter.increment();
counter.increment();
counter.increment();
console.log(counter.getCount());
counter.decrement();
console.log(counter.getCount());
counter.reset();
console.log(counter.getCount());
console.log(counter.count);


// 2. Memoization using Map
function memoize(fn) {
    const cache = new Map();
    return function (n) {
        if (cache.has(n)) {
            return cache.get(n);
        }
        const result = fn(n);
        cache.set(n, result);
        return result;
    };
}

// Slow Fibonacci function
function slowFibonacci(n) {
    if (n <= 1) {
        return n;
    }
    return slowFibonacci(n - 1) + slowFibonacci(n - 2);
}

// Wrap Fibonacci with memoize()
const fibonacci = memoize(function (n) {
    if (n <= 1) {
        return n;
    }
    return fibonacci(n - 1) + fibonacci(n - 2);
});

// First call
console.time("First call");
console.log(fibonacci(40));
console.timeEnd("First call");

// Second call
console.time("Second call");
console.log(fibonacci(40));
console.timeEnd("Second call");


// 3. once(fn)
function once(fn) {
    let called = false;
    let result;
    return function (...args) {
        if (!called) {
            result = fn.apply(this, args);
            called = true;
        }
        return result;
    };
}

function greet(name) {
    console.log("Hello, " + name);
    return "Greeting completed";
}

const greetOnce = once(greet);
console.log(greetOnce("Erin"));
console.log(greetOnce("Aleena"));
console.log(greetOnce("Delna"));


// 4. createRateLimiter(fn, maxCalls, windowMs)
function createRateLimiter(fn, maxCalls, windowMs) {
    const calls = [];

    return function (...args) {
        const currentTime = Date.now();
        while (
            calls.length > 0 &&
            currentTime - calls[0] >= windowMs
        ) {
            calls.shift();
        }
        // Check maximum allowed calls
        if (calls.length >= maxCalls) {
            throw new Error("Rate limit exceeded");
        }
        calls.push(currentTime);
        return fn.apply(this, args);
    };
}

function displayMessage(message) {
    console.log(message);
}

const limitedFunction = createRateLimiter(displayMessage, 3, 5000);
try {
    limitedFunction("First call");
    limitedFunction("Second call");
    limitedFunction("Third call");
    limitedFunction("Fourth call");
} catch (error) {
    console.log(error.message);
}
