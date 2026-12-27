
/* =================================
   VÉRA CHECKOUT SYSTEM
================================= */

// GET HTML ELEMENTS

const checkoutForm = document.getElementById("checkoutForm");
const checkoutOrderItems = document.getElementById("checkoutOrderItems");

const checkoutSubtotal = document.getElementById("checkoutSubtotal");
const checkoutDelivery = document.getElementById("checkoutDelivery");
const checkoutTotal = document.getElementById("checkoutTotal");

const checkoutCartCount = document.getElementById("cartCount");


// CHECKOUT SETTINGS

const checkoutDeliveryFee = 2000;


// LOAD SAVED CART

let checkoutCart = [];

try {
    checkoutCart = JSON.parse(localStorage.getItem("veraCart")) || [];
} catch (error) {
    checkoutCart = [];
}


// FORMAT PRICE

function checkoutFormatPrice(amount) {
    return "₦" + Number(amount).toLocaleString("en-NG");
}


// CALCULATE SUBTOTAL

function getCheckoutSubtotal() {

    return checkoutCart.reduce(function(total, item) {
        return total + (Number(item.price) * Number(item.quantity));
    }, 0);

}


// DISPLAY ORDER ITEMS

function displayCheckoutItems() {

    if (!checkoutOrderItems) return;

    checkoutOrderItems.innerHTML = "";

    if (checkoutCart.length === 0) {

        checkoutOrderItems.textContent = "Your cart is empty.";

        checkoutSubtotal.textContent = "₦0";
        checkoutDelivery.textContent = "₦0";
        checkoutTotal.textContent = "₦0";

        if (checkoutForm) {
            checkoutForm.querySelector("button[type='submit']").disabled = true;
        }

        return;
    }

    checkoutCart.forEach(function(item) {

        const orderItem = document.createElement("div");

        orderItem.className = "checkout-order-item";

        const itemName = document.createElement("span");
        itemName.className = "checkout-item-name";
        itemName.textContent = item.name + " × " + item.quantity;

        const itemPrice = document.createElement("strong");
        itemPrice.textContent = checkoutFormatPrice(
            item.price * item.quantity
        );

        orderItem.appendChild(itemName);
        orderItem.appendChild(itemPrice);

        checkoutOrderItems.appendChild(orderItem);

    });


    calculateCheckoutTotal();

}


// CALCULATE TOTAL

function calculateCheckoutTotal() {

    const subtotal = getCheckoutSubtotal();

    const total = subtotal + checkoutDeliveryFee;

    checkoutSubtotal.textContent = checkoutFormatPrice(subtotal);

    checkoutDelivery.textContent = checkoutFormatPrice(
        checkoutDeliveryFee
    );

    checkoutTotal.textContent = checkoutFormatPrice(total);

}


// UPDATE HEADER CART COUNT

function updateCheckoutCartCount() {

    const totalItems = checkoutCart.reduce(function(total, item) {
        return total + Number(item.quantity);
    }, 0);

    if (checkoutCartCount) {
        checkoutCartCount.textContent = totalItems;
    }

}


// DISPLAY EMPTY CART MESSAGE

function displayEmptyCheckout() {

    if (checkoutCart.length > 0) return;

    const checkoutLayout = document.querySelector(".checkout-layout");

    if (!checkoutLayout) return;

    checkoutLayout.innerHTML = `
        <div class="checkout-empty-message">

            <h3>Your cart is empty</h3>

            <p>You need to add meals to your cart before checking out.</p>

            <a href="menu.html" class="btn btn-primary">
                Explore Our Menu
            </a>

        </div>
    `;

}


// HANDLE FORM SUBMISSION

if (checkoutForm) {

    checkoutForm.addEventListener("submit", function(event) {

        event.preventDefault();

        if (checkoutCart.length === 0) {
            alert("Your cart is empty. Please add meals first.");
            return;
        }


        // GET CUSTOMER INFORMATION

        const customerName = document.getElementById("customerName").value.trim();

        const customerPhone = document.getElementById("customerPhone").value.trim();

        const customerEmail = document.getElementById("customerEmail").value.trim();

        const customerAddress = document.getElementById("customerAddress").value.trim();

        const customerCity = document.getElementById("customerCity").value.trim();

        const customerState = document.getElementById("customerState").value;

        const deliveryNotes = document.getElementById("deliveryNotes").value.trim();

        const paymentMethod = document.querySelector(
            'input[name="paymentMethod"]:checked'
        ).value;


        // CHECK REQUIRED INFORMATION

        if (
            !customerName ||
            !customerPhone ||
            !customerEmail ||
            !customerAddress ||
            !customerCity ||
            !customerState
        ) {

            alert("Please complete all required fields.");

            return;

        }


        // CALCULATE ORDER TOTAL

        const subtotal = getCheckoutSubtotal();

        const total = subtotal + checkoutDeliveryFee;


        // CREATE DEMO ORDER NUMBER

        const orderNumber = "VERA-" + Date.now().toString().slice(-8);


        // DISPLAY ORDER CONFIRMATION

        
// CREATE COMPLETED ORDER

const completedOrder = {

    orderNumber: orderNumber,

    customer: {
        name: customerName,
        phone: customerPhone,
        email: customerEmail,
        address: customerAddress,
        city: customerCity,
        state: customerState,
        notes: deliveryNotes
    },

    paymentMethod: paymentMethod,

    items: checkoutCart.map(function(item) {
        return {
            id: item.id,
            name: item.name,
            price: Number(item.price),
            quantity: Number(item.quantity)
        };
    }),

    subtotal: subtotal,
    deliveryFee: checkoutDeliveryFee,
    total: total,

    date: new Date().toISOString()

};


// SAVE COMPLETED ORDER

localStorage.setItem(
    "veraLastOrder",
    JSON.stringify(completedOrder)
);


// CLEAR SHOPPING CART

checkoutCart = [];

localStorage.removeItem("veraCart");

updateCheckoutCartCount();


// REDIRECT TO CONFIRMATION PAGE

window.location.href = "order-confirmation.html";


        // CLEAR CART AFTER DEMO ORDER

        checkoutCart = [];

        localStorage.removeItem("veraCart");

        updateCheckoutCartCount();

    });

}


// INITIALIZE CHECKOUT

displayCheckoutItems();

updateCheckoutCartCount();

displayEmptyCheckout();


