/* =========================================
   THE GENT'S EDIT
   CART PAGE FUNCTIONALITY
========================================= */

// Get cart data from localStorage
let cartPageItems = JSON.parse(
    localStorage.getItem("gentsEditCart")
) || [];


// Product images used on the cart page
const cartProductImages = {
    "product-1": "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400",
    "product-2": "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400",
    "product-3": "https://images.unsplash.com/photo-1621607512214-68297480165e?w=400",
    "product-4": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400"
};


// Format prices in Nigerian Naira
function formatCartPrice(amount) {

    return "₦" + amount.toLocaleString("en-NG");

}


// Save cart changes
function saveCartPageItems() {

    localStorage.setItem(
        "gentsEditCart",
        JSON.stringify(cartPageItems)
    );

}


// Display cart products
function displayCartItems() {

    const cartContainer = document.getElementById("cartItems");
    const subtotalElement = document.getElementById("cartSubtotal");
    const totalElement = document.getElementById("cartTotal");
    const itemCountElement = document.getElementById("cartItemCount");
    const checkoutButton = document.getElementById("checkoutButton");

    if (!cartContainer) return;


    // Calculate total quantity
    const totalQuantity = cartPageItems.reduce(function(total, item) {
        return total + item.quantity;
    }, 0);


    // Calculate subtotal
    const subtotal = cartPageItems.reduce(function(total, item) {
        return total + (item.price * item.quantity);
    }, 0);


    // Update summary
    subtotalElement.textContent = formatCartPrice(subtotal);
    totalElement.textContent = formatCartPrice(subtotal);

    itemCountElement.textContent =
        totalQuantity + (totalQuantity === 1 ? " item" : " items");


    // Show empty cart message
    if (cartPageItems.length === 0) {

        cartContainer.innerHTML = `
            <div class="empty-cart">

                <h3>Your bag is waiting.</h3>

                <p>
                    You haven't added anything to your shopping bag yet.
                </p>

                <a href="shop.html" class="btn btn-primary">
                    EXPLORE THE COLLECTION
                </a>

            </div>
        `;

        checkoutButton.style.pointerEvents = "none";
        checkoutButton.style.opacity = "0.5";

        return;

    }


    checkoutButton.style.pointerEvents = "auto";
    checkoutButton.style.opacity = "1";


    // Display each product
    cartContainer.innerHTML = cartPageItems.map(function(item) {

        const image = cartProductImages[item.id] || "";

        return `
            <div class="cart-item">

                <div class="cart-item-image">
                    <img src="${image}"
                         alt="${item.name}">
                </div>

                <div class="cart-item-info">

                    <h3>${item.name}</h3>

                    <p class="cart-item-price">
                        ${formatCartPrice(item.price)}
                    </p>

                    <div class="quantity-control">

                        <button
                            class="quantity-minus"
                            data-id="${item.id}">
                            −
                        </button>

                        <span>${item.quantity}</span>

                        <button
                            class="quantity-plus"
                            data-id="${item.id}">
                            +
                        </button>

                    </div>

                </div>

                <div class="cart-item-actions">

                    <strong class="cart-item-total">
                        ${formatCartPrice(item.price * item.quantity)}
                    </strong>

                    <button
                        class="remove-item"
                        data-id="${item.id}">
                        Remove
                    </button>

                </div>

            </div>
        `;

    }).join("");


    // Update header cart counter
    const headerCount = document.getElementById("cartCount");

    if (headerCount) {
        headerCount.textContent = totalQuantity;
    }

}


// Handle quantity and remove buttons
document.addEventListener("click", function(event) {

    const productId = event.target.dataset.id;

    if (!productId) return;


    // Increase quantity
    if (event.target.classList.contains("quantity-plus")) {

        const product = cartPageItems.find(function(item) {
            return item.id === productId;
        });

        if (product) {
            product.quantity++;
        }

    }


    // Decrease quantity
    if (event.target.classList.contains("quantity-minus")) {

        const product = cartPageItems.find(function(item) {
            return item.id === productId;
        });

        if (product) {

            product.quantity--;

            if (product.quantity <= 0) {

                cartPageItems = cartPageItems.filter(function(item) {
                    return item.id !== productId;
                });

            }

        }

    }


    // Remove product
    if (event.target.classList.contains("remove-item")) {

        cartPageItems = cartPageItems.filter(function(item) {
            return item.id !== productId;
        });

    }


    saveCartPageItems();
    displayCartItems();

});


// Display products when page loads
displayCartItems();

