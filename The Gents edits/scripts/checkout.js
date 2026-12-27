/* =========================================
   THE GENT'S EDIT
   CHECKOUT FUNCTIONALITY
========================================= */

// Get saved cart
let checkoutCart = JSON.parse(
    localStorage.getItem("gentsEditCart")
) || [];


// Get page elements
const checkoutItemsContainer =
    document.getElementById("checkoutItems");

const checkoutSubtotalElement =
    document.getElementById("checkoutSubtotal");

const checkoutTotalElement =
    document.getElementById("checkoutTotal");

const checkoutForm =
    document.getElementById("checkoutForm");


// Product images
const checkoutImages = {
    "product-1": "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400",
    "product-2": "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400",
    "product-3": "https://images.unsplash.com/photo-1621607512214-68297480165e?w=400",
    "product-4": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400"
};


// Format Nigerian Naira
function formatCheckoutPrice(amount) {

    return "₦" + amount.toLocaleString("en-NG");

}


// Display checkout products
function displayCheckoutSummary() {

    if (!checkoutItemsContainer) return;

    const subtotal = checkoutCart.reduce(function(total, item) {
        return total + (item.price * item.quantity);
    }, 0);


    checkoutSubtotalElement.textContent =
        formatCheckoutPrice(subtotal);

    checkoutTotalElement.textContent =
        formatCheckoutPrice(subtotal);


    if (checkoutCart.length === 0) {

        checkoutItemsContainer.innerHTML = `
            <p class="checkout-empty-message">
                Your shopping bag is empty.
                <a href="shop.html">Explore the collection</a>
            </p>
        `;

        checkoutForm.hidden = true;

        return;

    }


    checkoutItemsContainer.innerHTML =
        checkoutCart.map(function(item) {

            return `
                <div class="checkout-product">

                    <img
                        src="${checkoutImages[item.id] || ""}"
                        alt="${item.name}">

                    <div class="checkout-product-info">

                        <h3>${item.name}</h3>

                        <p>Quantity: ${item.quantity}</p>

                    </div>

                    <strong class="checkout-product-price">
                        ${formatCheckoutPrice(item.price * item.quantity)}
                    </strong>

                </div>
            `;

        }).join("");

}


// Handle order submission
if (checkoutForm) {

    checkoutForm.addEventListener("submit", function(event) {

        event.preventDefault();


        if (checkoutCart.length === 0) {

            alert("Your shopping bag is empty.");

            return;

        }


        const customerName =
            document.getElementById("customerName").value.trim();

        const orderSuccess =
            document.getElementById("orderSuccess");

        const successMessage =
            document.getElementById("successMessage");


        if (!customerName) return;


        // Show demo confirmation
        successMessage.textContent =
            "Thank you, " + customerName +
            "! Your demo order has been recorded in this page.";


        checkoutForm.hidden = true;
        orderSuccess.hidden = false;


        // Clear cart after demo order
        localStorage.removeItem("gentsEditCart");

        checkoutCart = [];


        // Update header cart counter
        const headerCount =
            document.getElementById("cartCount");

        if (headerCount) {
            headerCount.textContent = "0";
        }

    });

}


// Update header cart counter
const checkoutHeaderCount =
    document.getElementById("cartCount");

if (checkoutHeaderCount) {

    const checkoutQuantity = checkoutCart.reduce(
        function(total, item) {
            return total + item.quantity;
        },
        0
    );

    checkoutHeaderCount.textContent = checkoutQuantity;

}


// Load checkout summary
displayCheckoutSummary();

