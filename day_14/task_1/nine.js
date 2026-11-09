//Nine
console.log("Start");
setTimeout(() => {
    console.log("Timer 1");
    queueMicrotask(() => console.log("Microtask 1"));
}, 0);
setTimeout(() => console.log("Timer 2"), 0);
Promise.resolve().then(() => {
    console.log("Promise");
    setTimeout(() => console.log("Timer 3"), 0);
});
console.log("End");
