/*
My prediction was incorrect because I placed E before F.

A and G execute synchronously on the call stack.
The Promise callback and queueMicrotask callback are added to the microtask queue.
The setTimeout callbacks are added to the task queue.
After the call stack becomes empty, microtasks execute before tasks.
The Promise callback executes and schedules F as another microtask.
F executes before the timer callback E because the microtask queue is processed before the task queue.
After all microtasks are completed, the task queue executes B and C.
*/

console.log("A");
setTimeout(() => {
    console.log("B");
    queueMicrotask(() => console.log("C"));
}, 0);
Promise.resolve().then(() => {
    console.log("D");
    Promise.resolve().then(() => console.log("E"));
});
queueMicrotask(() => console.log("F"));
console.log("G");
