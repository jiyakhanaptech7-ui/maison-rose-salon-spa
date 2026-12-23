
// ==============================
// NOIR BITES - JAVASCRIPT
// ==============================

let cart = [];

// CART OPEN
function toggleCart() {
    document.getElementById("cart-panel").classList.add("active");
    document.getElementById("cart-overlay").classList.add("active");
}

// CART CLOSE
function closeCart() {
    document.getElementById("cart-panel").classList.remove("active");
    document.getElementById("cart-overlay").classList.remove("active");
}

// ADD TO CART
function addToCart(name, price) {
    let existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCart();

    document.getElementById("cart-panel").classList.add("active");
    document.getElementById("cart-overlay").classList.add("active");
}

// UPDATE CART
function updateCart() {
    let cartItems = document.getElementById("cart-items");
    let cartCount = document.getElementById("cart-count");

    let subtotal = 0;
    let totalQuantity = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
    }

    cart.forEach((item, index) => {
        subtotal += item.price * item.quantity;
        totalQuantity += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <h4>${item.name}</h4>
                    <p>Rs. ${item.price.toLocaleString("en-PK")}</p>

                    <button class="remove-item"
                        onclick="removeItem(${index})">
                        Remove
                    </button>
                </div>

                <div class="quantity-controls">
                    <button onclick="changeQuantity(${index}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${index}, 1)">+</button>
                </div>
            </div>
        `;
    });

    let delivery = subtotal > 0 ? 150 : 0;
    let total = subtotal + delivery;

    cartCount.textContent = totalQuantity;

    document.getElementById("subtotal").textContent =
        "Rs. " + subtotal.toLocaleString("en-PK");

    document.getElementById("delivery").textContent =
        "Rs. " + delivery.toLocaleString("en-PK");

    document.getElementById("total").textContent =
        "Rs. " + total.toLocaleString("en-PK");
}

// CHANGE QUANTITY
function changeQuantity(index, amount) {
    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}

// REMOVE ITEM
function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

// OPEN CHECKOUT
function openCheckout() {
    if (cart.length === 0) {
        alert("Please add some delicious food to your cart first!");
        return;
    }

    closeCart();

    document.getElementById("checkout-overlay").classList.add("active");
}

// CLOSE CHECKOUT
function closeCheckout() {
    document.getElementById("checkout-overlay").classList.remove("active");
}

// PLACE ORDER
document.getElementById("checkout-form").addEventListener("submit", function(event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        closeCheckout();
        return;
    }

    let customerName = document.getElementById("customer-name").value;
    let orderNumber = Math.floor(100000 + Math.random() * 900000);

    document.getElementById("order-message").textContent =
        "Thank you " + customerName +
        "! Your demo order #" + orderNumber +
        " has been placed successfully. 🎉";

    cart = [];
    updateCart();

    this.reset();
});

// CONTACT FORM
document.getElementById("contact-form").addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("contact-message").textContent =
        "Thank you! Your message has been received. ❤️";

    this.reset();
});

// CLOSE CHECKOUT ON BACKGROUND CLICK
document.getElementById("checkout-overlay").addEventListener("click", function(event) {
    if (event.target === this) {
        closeCheckout();
    }
});

// INITIAL CART
updateCart();
