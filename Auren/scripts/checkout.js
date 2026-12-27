/* =================================
   AUREN CHECKOUT
================================= */

let cart = JSON.parse(localStorage.getItem("aurenCart")) || [];

const checkoutItems = document.getElementById("checkoutItems");
const checkoutSubtotal = document.getElementById("checkoutSubtotal");
const checkoutDelivery = document.getElementById("checkoutDelivery");
const checkoutTotal = document.getElementById("checkoutTotal");

const checkoutForm = document.getElementById("checkoutForm");
const checkoutLayout = document.querySelector(".checkout-layout");
const checkoutHeading = document.querySelector(".checkout-heading");
const orderConfirmation = document.getElementById("orderConfirmation");

function formatNaira(amount) {
    return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 0
    }).format(amount);
}

/* DISPLAY ORDER SUMMARY */

function renderCheckout() {

    checkoutItems.innerHTML = "";

    if (cart.length === 0) {
        checkoutItems.innerHTML = `
            <p>Your shopping bag is empty.</p>
        `;

        checkoutSubtotal.textContent = formatNaira(0);
        checkoutDelivery.textContent = "—";
        checkoutTotal.textContent = formatNaira(0);

        checkoutForm.querySelector("button[type='submit']").disabled = true;

        return;
    }

    let subtotal = 0;

    cart.forEach(product => {

        subtotal += product.price * product.quantity;

        const item = document.createElement("div");
        item.className = "checkout-item";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;

        const info = document.createElement("div");
        info.className = "checkout-item-info";

        const name = document.createElement("h3");
        name.textContent = product.name;

        const quantity = document.createElement("p");
        quantity.textContent = "Quantity: " + product.quantity;

        const price = document.createElement("div");
        price.className = "checkout-item-price";
        price.textContent = formatNaira(product.price * product.quantity);

        info.appendChild(name);
        info.appendChild(quantity);

        item.appendChild(image);
        item.appendChild(info);
        item.appendChild(price);

        checkoutItems.appendChild(item);
    });

    const delivery = subtotal >= 50000 ? 0 : 3000;
    const total = subtotal + delivery;

    checkoutSubtotal.textContent = formatNaira(subtotal);

    checkoutDelivery.textContent = delivery === 0
        ? "Free"
        : formatNaira(delivery);

    checkoutTotal.textContent = formatNaira(total);
}

renderCheckout();

/* =================================
   PLACE DEMO ORDER
================================= */

checkoutForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your shopping bag is empty.");
        return;
    }

    const customerName = document.getElementById("customerName").value.trim();
    const customerEmail = document.getElementById("customerEmail").value.trim();
    const customerPhone = document.getElementById("customerPhone").value.trim();

    const customerAddress = document.getElementById("customerAddress").value.trim();
    const customerCity = document.getElementById("customerCity").value.trim();
    const customerState = document.getElementById("customerState").value.trim();

    const paymentMethod = document.querySelector(
        'input[name="paymentMethod"]:checked'
    ).value;

    if (
        !customerName ||
        !customerEmail ||
        !customerPhone ||
        !customerAddress ||
        !customerCity ||
        !customerState
    ) {
        alert("Please complete all required fields.");
        return;
    }

    const orderReference = "AUR-" + Date.now().toString().slice(-8);

    document.getElementById("orderReference").textContent = orderReference;

    document.getElementById("confirmationMessage").textContent =
        "Thank you, " + customerName +
        ". Your demo order details have been prepared. Selected payment method: " +
        paymentMethod + ".";

    checkoutHeading.classList.add("hidden");
    checkoutLayout.classList.add("hidden");
    orderConfirmation.classList.remove("hidden");

    // Clear the shopping bag after the demo order.
    localStorage.removeItem("aurenCart");
});

