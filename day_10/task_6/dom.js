// 1. DOM Selection Methods

// getElementById()
const heading = document.getElementById("hero-heading");
console.log(heading);

// getElementsByClassName()
const cards = document.getElementsByClassName("features-grid");
console.log(cards);

// getElementsByTagName()
const paragraphs = document.getElementsByTagName("p");
console.log(paragraphs);

// querySelector()
const firstCard = document.querySelector(".features-grid article");
console.log(firstCard);

// querySelectorAll()
const allCards = document.querySelectorAll(".features-grid article");
console.log(allCards);


// 2. DOM Traversal
const element = document.querySelector(".features-grid article");
if (element) {
    // Parent
    console.log(element.parentElement);

    // First child
    console.log(element.firstElementChild);

    // Last child
    console.log(element.lastElementChild);

    // Next sibling
    console.log(element.nextElementSibling);
}


// 3. Create and append a card
function addCard(title, body, imageUrl) {
    const container = document.querySelector(".features-grid");

    const card = document.createElement("article");
    card.id = "card-" + Date.now();

    const image = document.createElement("img");
    image.src = imageUrl;
    image.alt = title;

    const heading = document.createElement("h3");
    heading.textContent = title;

    const paragraph = document.createElement("p");
    paragraph.textContent = body;

    card.appendChild(image);
    card.appendChild(heading);
    card.appendChild(paragraph);
    container.appendChild(card);
}


// 4. Remove a card and clear all cards
function removeCard(id) {
    const card = document.getElementById(id);
    if (card) {
        card.remove();
    }
}

function clearAllCards() {
    const container = document.querySelector(".features-grid");
    container.replaceChildren();
}
