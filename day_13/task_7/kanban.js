/* global localStorage, navigator */
import {openDB, addRecord, getRecord, getAllRecords, deleteRecord, updateRecord} from "./indexeddb.js";

// Kanban columns
const columns = ["todo", "progress", "done"];
const board = document.getElementById("kanban-board");
const API_URL = "https://jsonplaceholder.typicode.com/posts";

// Restore cards from localStorage
let cards = [];
let draggedCardId = null
let keyboardCardId = null;
let keyboardTargetColumn = null;
let isSyncing = false;

// One-time migration from localStorage to IndexedDB
async function migrateLegacyCards() {
    const existingCards = await getAllRecords("cards");
    if (existingCards.length > 0) {
        return;
    }
    const savedCards = localStorage.getItem("kanbanCards");
    if (!savedCards) {
        return;
    }
    try {
        const oldCards = JSON.parse(savedCards);
        if (Array.isArray(oldCards)) {
            for (const card of oldCards) {
                if (card.id && card.title && card.column) {
                    await addRecord("cards", card);
                }
            }
        }
        localStorage.removeItem("kanbanCards");
        console.log("Existing Kanban cards migrated to IndexedDB.");
    } catch (error) {
        console.error("Card migration failed:", error);
    }
}

// Render cards
function renderCards(focusCardId = null) {
    document.querySelectorAll(".card-list").forEach(list => {
        list.innerHTML = "";
    });

    cards.forEach(card => {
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
        if (list) {
            list.appendChild(cardElement);
        }
        if (card.id === focusCardId) {
            cardElement.focus();
        }
    });

    document.querySelectorAll(".card-list").forEach(list => {
        list.classList.toggle("keyboard-target", list.dataset.column === keyboardTargetColumn);
    });
}

// Add a change to the pending synchronization queue
async function queueChange(action, card) {
    await addRecord("syncQueue", {
        action,
        card: { ...card },
        changedAt: Date.now()
    });

    const pendingChanges = await getAllRecords("syncQueue");
    console.log(`Queued ${action} change. Pending changes: ${pendingChanges.length}`);
    
    if (navigator.onLine) {
        await syncPendingChanges();
    }
}

// Synchronize locally saved changes with the mock API
async function syncPendingChanges() {
    if (!navigator.onLine || isSyncing) {
        return;
    }
    isSyncing = true;
    try {
        const pendingChanges = await getAllRecords("syncQueue");
        for (const change of pendingChanges) {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    action: change.action,
                    card: change.card,
                    changedAt: change.changedAt
                })
            });
            if (!response.ok) {
                throw new Error(`API request failed: ${response.status}`);
            }
            const result = await response.json();

            // Remove only successfully synchronized changes
            await deleteRecord("syncQueue", change.queueId);
            console.log(`Synced ${change.action} change:`, change.card.title, "API response ID:", result.id);
        }

        if (pendingChanges.length > 0) {
            console.log("All pending Kanban changes synchronized.");
        }
    } catch (error) {
        console.error("Synchronization paused:", error);
    } finally {
        isSyncing = false;
    }
}

// Listen for the browser coming online
window.addEventListener("online", syncPendingChanges);

// Add cards using each column's form
document.querySelectorAll(".add-form").forEach(form => {
    form.addEventListener("submit", async event => {
        event.preventDefault();
        const title = form.elements.card.value.trim();
        if (title === "") {
            return;
        }
        const column = form.closest(".column").dataset.column;
        const newCard = {
            id: Date.now().toString() +
                Math.random().toString(16).slice(2),
            title,
            column
        };
        try {
            await addRecord("cards", newCard);
            cards.push(newCard);
            renderCards();
            form.reset();
            await queueChange("added", newCard);
        } catch (error) {
            console.error("Unable to add card:", error);
        }
    });
});

// Delete cards
board.addEventListener("click", async event => {
    const deleteButton = event.target.closest("[data-delete-id]");
    if (!deleteButton) return;
    const deleteId = deleteButton.dataset.deleteId;

    try {
        // Retrieve the card from IndexedDB
        const deletedCard = await getRecord("cards", deleteId);
        if (!deletedCard) return;
        await deleteRecord("cards", deleteId);

        cards = cards.filter(card => card.id !== deleteId);
        if (keyboardCardId === deleteId) {
            keyboardCardId = null;
            keyboardTargetColumn = null;
        }
        renderCards();
        await queueChange("deleted", deletedCard);
    } catch (error) {
        console.error("Unable to delete card:", error);
    }
});

// Update a card's column
async function moveCard(cardId, targetColumn) {
    if (!columns.includes(targetColumn)) return;
    try {
        // Retrieve the existing card from IndexedDB
        const currentCard = await getRecord("cards", cardId);
        if (!currentCard) return;
        const updatedCard = {
            ...currentCard,
            column: targetColumn
        };
        await updateRecord("cards", updatedCard);
        cards = cards.map(card => {
            return card.id === cardId ? updatedCard : card;
        });
        renderCards(cardId);
        await queueChange("updated", updatedCard);
    } catch (error) {
        console.error("Unable to update card:", error);
    }
}

// Drag start: store card ID in dataTransfer
board.addEventListener("dragstart", event => {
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
board.addEventListener("dragover", event => {
    const list = event.target.closest(".card-list");
    if (list) {
        event.preventDefault();
        event.dataTransfer.dropEffect = "move";
    }
});

// Drag enter: highlight drop target
board.addEventListener("dragenter", event => {
    const list = event.target.closest(".card-list");
    if (list && draggedCardId) {
        list.classList.add("drag-over");
    }
});

// Drag leave: remove highlight
board.addEventListener("dragleave", event => {
    const list = event.target.closest(".card-list");
    if (list && !list.contains(event.relatedTarget)) {
        list.classList.remove("drag-over");
    }
});

// Drop: move card to another column
board.addEventListener("drop", async event => {
    const list = event.target.closest(".card-list");
    if (!list) {
        return;
    }
    event.preventDefault();
    const cardId = event.dataTransfer.getData("text/plain");
    const targetColumn = list.dataset.column;

    draggedCardId = null;
    document.querySelectorAll(".card-list").forEach(item => {
        item.classList.remove("drag-over");
    });
    await moveCard(cardId, targetColumn);
});

// Drag end
board.addEventListener("dragend", () => {
    draggedCardId = null;
    document.querySelectorAll(".card-list").forEach(list => {
        list.classList.remove("drag-over");
    });
    renderCards();
});

// Keyboard controls
board.addEventListener("keydown", async event => {
    const card = event.target.closest(".card");
    if (!card || event.target.closest("button")) {
        return;
    }
    const cardId = card.dataset.id;

    // Space: pick up or drop card
    if (event.code === "Space") {
        event.preventDefault();
        if (keyboardCardId === null) {
            keyboardCardId = cardId;
            const selectedCard = cards.find(item => {
                return item.id === cardId;
            });
            keyboardTargetColumn = selectedCard.column;
            renderCards(cardId);
        } else if (keyboardCardId === cardId) {
            const targetColumn = keyboardTargetColumn;
            keyboardCardId = null;
            keyboardTargetColumn = null;
            await moveCard(cardId, targetColumn);
        }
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
            currentIndex = Math.min(
                columns.length - 1,
                currentIndex + 1
            );
        }
        keyboardTargetColumn = columns[currentIndex];
        renderCards(cardId);
    }
});

// Initialize the Kanban board from IndexedDB
async function initKanban() {
    board.inert = true;
    board.setAttribute("aria-busy", "true");
    try {
        await openDB().then(db => db.close());
        await migrateLegacyCards();
        cards = await getAllRecords("cards");
        renderCards();
        console.log("Kanban cards loaded from IndexedDB.");
        if (navigator.onLine) {
            await syncPendingChanges();
        }
    } catch (error) {
        console.error("Unable to initialize Kanban board:", error);
    } finally {
        board.inert = false;
        board.removeAttribute("aria-busy");
    }
}

initKanban();
