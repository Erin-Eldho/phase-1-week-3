class Cart {
    constructor(items = [], coupon = null, observers = []) {
        this.items = items;
        this.coupon = coupon;
        this.observers = [...observers];
    }

    // Register an observer
    addObserver(fn) {
        this.observers.push(fn);
    }

    // Notify all observers
    notifyObservers() {
        this.observers.forEach(function (fn) {
            fn(this);
        }, this);
    }

    // Add an item
    addItem(item) {
        const existingItem = this.items.find(function (cartItem) {
            return cartItem.name === item.name;
        });
        let newItems;
        if (existingItem) {
            newItems = this.items.map(function (cartItem) {
                if (cartItem.name === item.name) {
                    return {...cartItem, quantity: cartItem.quantity + 1};
                }
                return cartItem;
            });
        } else {
            newItems = [...this.items, { ...item, quantity: 1 }];
        }
        const newCart = new Cart(newItems, this.coupon, this.observers);
        newCart.notifyObservers();
        return newCart;
    }

    // Remove an item
    removeItem(name) {
        const newItems = this.items.filter(function (item) {
            return item.name !== name;
        });
        const newCart = new Cart(newItems, this.coupon, this.observers);
        newCart.notifyObservers();
        return newCart;
    }

    // Update item quantity
    updateQuantity(name, quantity) {
        const newItems = this.items.map(function (item) {
            if (item.name === name) {
                return { ...item, quantity: quantity };
            }
            return item;
        });
        const newCart = new Cart(newItems, this.coupon, this.observers);
        newCart.notifyObservers();
        return newCart;
    }

    // Apply coupon
    applyCoupon(code) {
        const coupon = code === "SAVE10" ? { code: code, discount: 10 }: null;
        const newCart = new Cart(this.items, coupon, this.observers);
        newCart.notifyObservers();
        return newCart;
    }

    // Calculate total
    getTotal() {
        const subtotal = this.items.reduce(function (total, item) {
            return total + item.price * item.quantity;
        }, 0);
        if (this.coupon) {
            return subtotal - (subtotal * this.coupon.discount / 100);
        }
        return subtotal;
    }
}

// Restore cart from localStorage
const savedCart = JSON.parse(localStorage.getItem("cart"));
let cart = savedCart ? new Cart(savedCart.items, savedCart.coupon): new Cart();
const history = [];

// Render cart to the DOM
function renderCart(currentCart) {
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");
    const couponMessage = document.getElementById("coupon-message");
    cartItems.innerHTML = "";
    currentCart.items.forEach(function (item) {
        const itemElement = document.createElement("div");
        itemElement.className = "cart-item";
        const name = document.createElement("span");
        name.textContent = `${item.name} - ₹${item.price}`;
        const quantity = document.createElement("input");
        quantity.type = "number";
        quantity.min = "1";
        quantity.value = item.quantity;
        quantity.addEventListener("change", function () {
            const newQuantity = Number(quantity.value);
            if (newQuantity >= 1) {
                updateCart(cart.updateQuantity(item.name, newQuantity));
            }
        });
        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.addEventListener("click", function () {
            updateCart(cart.removeItem(item.name));
        });
        itemElement.append(name, quantity, removeButton);
        cartItems.appendChild(itemElement);
    });

    cartTotal.textContent = currentCart.getTotal().toFixed(2);
    couponMessage.textContent = currentCart.coupon ? `${currentCart.coupon.code} applied: ${currentCart.coupon.discount}% discount`: "";
}

// Save cart and update current state
function updateCart(newCart) {
    history.push(cart);
    cart = newCart;
    localStorage.setItem("cart", JSON.stringify({
        items: cart.items,
        coupon: cart.coupon
    }));
}

// Subscribe render function
cart.addObserver(renderCart);

// Add products
document.querySelectorAll("[data-name]").forEach(function (button) {
    button.addEventListener("click", function () {
        const item = {
            name: button.dataset.name,
            price: Number(button.dataset.price)
        };
        updateCart(cart.addItem(item));
    });
});

// Apply coupon
document.getElementById("apply-coupon").addEventListener("click", function () {
    const code = document.getElementById("coupon").value.trim();
    updateCart(cart.applyCoupon(code));
});

// Undo previous change
document.getElementById("undo").addEventListener("click", function () {
    if (history.length > 0) {
        const previousCart = history.pop();
        cart = new Cart(
            previousCart.items,
            previousCart.coupon,
            cart.observers
        );
        cart.notifyObservers();
        localStorage.setItem("cart", JSON.stringify({
            items: cart.items,
            coupon: cart.coupon
        }));
    }
});

// Initial render
renderCart(cart);
