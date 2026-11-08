// Kanban columns
const columns = ["todo", "progress", "done"];
const board = document.getElementById("kanban-board");

// Restore cards from localStorage
let cards = JSON.parse(localStorage.getItem("kanbanCards")) || [];
let draggedCardId = null;
let keyboardCardId = null;
let keyboardTargetColumn = null;

// Save cards to localStorage
function saveCards() {
    localStorage.setItem("kanbanCards", JSON.stringify(cards));
}

// Render cards
function renderCards(focusCardId = null) {
    document.querySelectorAll(".card-list").forEach(function (list) {
        list.innerHTML = "";
    });

    cards.forEach(function (card) {
        const cardElement = document.createElement("article");
        cardElement.className = "card";
        cardElement.draggable = true;
        cardElement.tabIndex = 0;
        cardElement.dataset.id = card.id;
        if (card.id === draggedCardId) {
            cardElement.classList.add("dragging");
        }
        const title = document.createElement("span");
        title.textContent = card.title;
        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";
        deleteButton.dataset.deleteId = card.id;
        deleteButton.setAttribute("aria-label", `Delete ${card.title}`);
        cardElement.append(title, deleteButton);
        const list = document.querySelector(`.card-list[data-column="${card.column}"]`);
        list.appendChild(cardElement);
        if (card.id === focusCardId) {
            cardElement.focus();
        }
    });
    
    document.querySelectorAll(".card-list").forEach(function (list) {
        list.classList.toggle("keyboard-target", list.dataset.column === keyboardTargetColumn);
    });
}

// Add cards using each column's form
document.querySelectorAll(".add-form").forEach(function (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const title = form.elements.card.value.trim();
        if (title === "") {
            return;
        }
        const column = form.closest(".column").dataset.column;
        const newCard = {
            id: Date.now().toString() + Math.random().toString(16).slice(2),
            title: title,
            column: column
        };
        cards.push(newCard);
        saveCards();
        renderCards();
        form.reset();
    });
});

// Delete cards
board.addEventListener("click", function (event) {
    const deleteId = event.target.dataset.deleteId;
    if (deleteId) {
        cards = cards.filter(function (card) {
            return card.id !== deleteId;
        });
        if (keyboardCardId === deleteId) {
            keyboardCardId = null;
            keyboardTargetColumn = null;
        }
        saveCards();
        renderCards();
    }
});

// Drag start: store card ID in dataTransfer
board.addEventListener("dragstart", function (event) {
    const card = event.target.closest(".card");
    if (!card) {
        return;
    }
    draggedCardId = card.dataset.id;
    event.dataTransfer.setData("text/plain", draggedCardId);
    event.dataTransfer.effectAllowed = "move";
    card.classList.add("dragging");
});

// Drag over: allow dropping
board.addEventListener("dragover", function (event) {
    const list = event.target.closest(".card-list");
    if (list) {
        event.preventDefault();
        event.dataTransfer.dropEffect = "move";
    }
});

// Drag enter: highlight drop target
board.addEventListener("dragenter", function (event) {
    const list = event.target.closest(".card-list");
    if (list && draggedCardId) {
        list.classList.add("drag-over");
    }
});

// Drag leave: remove highlight
board.addEventListener("dragleave", function (event) {
    const list = event.target.closest(".card-list");
    if (list && !list.contains(event.relatedTarget)) {
        list.classList.remove("drag-over");
    }
});

// Drop: move card to another column
board.addEventListener("drop", function (event) {
    const list = event.target.closest(".card-list");
    if (!list) {
        return;
    }
    event.preventDefault();
    const cardId = event.dataTransfer.getData("text/plain");
    const targetColumn = list.dataset.column;
    cards = cards.map(function (card) {
        if (card.id === cardId) {
            return { ...card, column: targetColumn };
        }
        return card;
    });
    draggedCardId = null;
    document.querySelectorAll(".card-list").forEach(function (item) {
        item.classList.remove("drag-over");
    });
    saveCards();
    renderCards(cardId);
});

// Drag end
board.addEventListener("dragend", function () {
    draggedCardId = null;
    document.querySelectorAll(".card-list").forEach(function (list) {
        list.classList.remove("drag-over");
    });
    renderCards();
});

// Keyboard controls
board.addEventListener("keydown", function (event) {
    const card = event.target.closest(".card");
    if (!card) {
        return;
    }
    const cardId = card.dataset.id;
    
    // Space: pick up or drop card
    if (event.code === "Space") {
        event.preventDefault();
        if (keyboardCardId === null) {
            keyboardCardId = cardId;
            const selectedCard = cards.find(function (item) {
                return item.id === cardId;
            });
            keyboardTargetColumn = selectedCard.column;
        } else if (keyboardCardId === cardId) {
            cards = cards.map(function (item) {
                if (item.id === keyboardCardId) {
                    return {...item, column: keyboardTargetColumn};
                }
                return item;
            });
            keyboardCardId = null;
            keyboardTargetColumn = null;
            saveCards();
        }
        renderCards(cardId);
    }

    // Arrow keys: select another column
    if (
        keyboardCardId === cardId &&
        (event.key === "ArrowLeft" || event.key === "ArrowRight")
    ) {
        event.preventDefault();
        let currentIndex = columns.indexOf(keyboardTargetColumn);
        if (event.key === "ArrowLeft") {
            currentIndex = Math.max(0, currentIndex - 1);
        } else {
            currentIndex = Math.min(columns.length - 1, currentIndex + 1);
        }
        keyboardTargetColumn = columns[currentIndex];
        renderCards(cardId);
    }
});

// Initial render
renderCards();
