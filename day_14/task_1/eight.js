/*
My prediction was incorrect because I placed Microtask before Promise 1.

Start and End execute synchronously on the call stack.
Promise 1 is added to the microtask queue first, followed by Microtask.
When the call stack becomes empty, microtasks execute in FIFO order.
Promise 1 executes first and schedules Promise 2 at the end of the microtask queue.
Therefore, the correct order is Promise 1, Microtask, and Promise 2.
*/

console.log("Start");
Promise.resolve()
    .then(() => {
        console.log("Promise 1");
    })
    .then(() => {
        console.log("Promise 2");
    });
queueMicrotask(() => console.log("Microtask"));
console.log("End");
