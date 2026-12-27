
/* =================================
   VÉRA SHOPPING CART
================================= */

// GET CART ELEMENTS

const cartItemsContainer = document.getElementById("cartItems");
const emptyCartMessage = document.getElementById("emptyCart");
const cartSummary = document.getElementById("cartSummary");

const cartSubtotal = document.getElementById("cartSubtotal");
const deliveryFeeElement = document.getElementById("deliveryFee");
const cartTotal = document.getElementById("cartTotal");

const cartItemCount = document.getElementById("cartItemCount");
const cartCount = document.getElementById("cartCount");


// CART SETTINGS

const deliveryFee = 2000;


// LOAD CART FROM LOCAL STORAGE

let veraCart = [];

try {
    veraCart = JSON.parse(localStorage.getItem("veraCart")) || [];
} catch (error) {
    veraCart = [];
}


// FORMAT PRICE

function formatPrice(amount) {
    return "₦" + Number(amount).toLocaleString("en-NG");
}


// SAVE CART

function saveCart() {
    localStorage.setItem("veraCart", JSON.stringify(veraCart));
}


// UPDATE HEADER CART COUNT

function updateCartCount() {

    const totalItems = veraCart.reduce(function(total, item) {
        return total + item.quantity;
    }, 0);

    if (cartCount) {
        cartCount.textContent = totalItems;
    }

}


// DISPLAY CART ITEMS

function displayCart() {

    if (!cartItemsContainer) return;

    cartItemsContainer.innerHTML = "";

    const totalItems = veraCart.reduce(function(total, item) {
        return total + item.quantity;
    }, 0);

    // EMPTY CART CHECK

    if (veraCart.length === 0) {

        emptyCartMessage.hidden = false;
        cartItemsContainer.hidden = true;
        cartSummary.hidden = true;

        cartItemCount.textContent = "0 Items";

        updateCartCount();

        return;

    }

    emptyCartMessage.hidden = true;
    cartItemsContainer.hidden = false;
    cartSummary.hidden = false;

    cartItemCount.textContent =
        totalItems + (totalItems === 1 ? " Item" : " Items");


    // CREATE CART ITEM CARDS

    veraCart.forEach(function(item) {

        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>

            <div class="cart-item-details">

                <h3>${item.name}</h3>

                <p class="cart-item-price">
                    ${formatPrice(item.price)}
                </p>

                <div class="cart-item-controls">

                    <div class="quantity-control">

                        <button class="quantity-btn"
                            data-action="decrease"
                            data-id="${item.id}">
                            −
                        </button>

                        <span>${item.quantity}</span>

                        <button class="quantity-btn"
                            data-action="increase"
                            data-id="${item.id}">
                            +
                        </button>

                    </div>

                    <button class="remove-item"
                        data-action="remove"
                        data-id="${item.id}">
                        Remove
                    </button>

                </div>

            </div>

            <div class="cart-item-total">
                ${formatPrice(item.price * item.quantity)}
            </div>
        `;

        cartItemsContainer.appendChild(cartItem);

    });


    updateCartCount();
    calculateCartTotal();

}


// CALCULATE CART TOTAL

function calculateCartTotal() {

    const subtotal = veraCart.reduce(function(total, item) {
        return total + (item.price * item.quantity);
    }, 0);

    const delivery = deliveryFee;

    const total = subtotal + delivery;

    cartSubtotal.textContent = formatPrice(subtotal);

    deliveryFeeElement.textContent = formatPrice(delivery);

    cartTotal.textContent = formatPrice(total);

}


// HANDLE CART BUTTONS

if (cartItemsContainer) {

    cartItemsContainer.addEventListener("click", function(event) {

        const button = event.target.closest("button");

        if (!button) return;

        const action = button.dataset.action;
        const itemId = button.dataset.id;

        const selectedItem = veraCart.find(function(item) {
            return item.id === itemId;
        });

        if (!selectedItem) return;


        // INCREASE QUANTITY

        if (action === "increase") {

            selectedItem.quantity++;

        }


        // DECREASE QUANTITY

        if (action === "decrease") {

            selectedItem.quantity--;

            if (selectedItem.quantity <= 0) {

                veraCart = veraCart.filter(function(item) {
                    return item.id !== itemId;
                });

            }

        }


        // REMOVE ITEM

        if (action === "remove") {

            veraCart = veraCart.filter(function(item) {
                return item.id !== itemId;
            });

        }


        saveCart();

        displayCart();

    });

}


// INITIALIZE CART

updateCartCount();
displayCart();


