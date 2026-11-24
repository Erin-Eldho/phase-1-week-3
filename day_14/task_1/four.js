//Four
setTimeout(() => console.log("Timer 1"), 0);
Promise.resolve().then(() => console.log("Promise"));
setTimeout(() => console.log("Timer 2"), 0);
console.log("End");
