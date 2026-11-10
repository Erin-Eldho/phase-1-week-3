// 1. Event Bubbling and Capturing
const outer = document.getElementById("outer");
const middle = document.getElementById("middle");
const child = document.getElementById("child");
const elements = [outer, middle, child];

// Add capturing and bubbling listeners
elements.forEach(function (element) {
    // Capturing phase
    element.addEventListener("click", function () {
        console.log("Capturing:", element.id);
    }, true);
    // Bubbling phase
    element.addEventListener("click", function () {
        console.log("Bubbling:", element.id);
    });
});


// 2. Demonstrate stopPropagation()
const stopOuter = document.getElementById("stop-outer");
const stopMiddle = document.getElementById("stop-middle");
const stopChild = document.getElementById("stop-child");

stopOuter.addEventListener("click", function () {
    console.log("Outer clicked");
});

stopMiddle.addEventListener("click", function () {
    console.log("Middle clicked");
});

stopChild.addEventListener("click", function (event) {
    console.log("Child clicked");
    event.stopPropagation();
});


// 3. Demonstrate stopImmediatePropagation()
const immediateBtn = document.getElementById("immediate-btn");

immediateBtn.addEventListener("click", function (event) {
    console.log("First listener executed");
    event.stopImmediatePropagation();
});

immediateBtn.addEventListener("click", function () {
    console.log("Second listener executed");
});


// 4. Demonstrate preventDefault() on form submission
const demoForm = document.getElementById("demo-form");

demoForm.addEventListener("submit", function (event) {
    event.preventDefault();
    console.log("Form submission prevented");
});

const demoLink = document.getElementById("demo-link");

demoLink.addEventListener("click", function (event) {
    event.preventDefault();
    console.log("Anchor navigation prevented");
});
