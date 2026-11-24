/*
My prediction was incorrect because I reversed the order of Microtask 1 and Microtask 2.

Start and End execute synchronously on the call stack.
Promise 1 and Microtask 1 are added to the microtask queue in that order.
After the call stack becomes empty, microtasks execute in FIFO order.
Therefore, Microtask 1 executes before Microtask 2.
*/

console.log("Start");
Promise.resolve().then(() => {
    console.log("Promise 1");
    queueMicrotask(() => console.log("Microtask 2"));
});
queueMicrotask(() => console.log("Microtask 1"));
console.log("End");
