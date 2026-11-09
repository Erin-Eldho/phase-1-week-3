//Six
console.log("Start");
setTimeout(() => {
    console.log("Timer");
    Promise.resolve().then(() => console.log("Promise inside timer"));
}, 0);
Promise.resolve().then(() => console.log("Promise"));
console.log("End");
