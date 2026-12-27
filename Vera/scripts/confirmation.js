

/* =================================
   VÉRA ORDER CONFIRMATION
================================= */

// LOAD SAVED ORDER

let completedOrder = null;

try {
    completedOrder = JSON.parse(
        localStorage.getItem("veraLastOrder")
    );
} catch (error) {
    completedOrder = null;
}


// GET PAGE ELEMENTS

const confirmationTitle = document.getElementById("confirmationTitle");
const confirmationMessage = document.getElementById("confirmationMessage");

const confirmationNumber = document.getElementById("confirmationNumber");
const confirmationName = document.getElementById("confirmationName");
const confirmationPhone = document.getElementById("confirmationPhone");
const confirmationAddress = document.getElementById("confirmationAddress");
const confirmationPayment = document.getElementById("confirmationPayment");

const confirmationItems = document.getElementById("confirmationItems");
const confirmationTotal = document.getElementById("confirmationTotal");


// FORMAT PRICE

function confirmationFormatPrice(amount) {
    return "₦" + Number(amount).toLocaleString("en-NG");
}


// DISPLAY ORDER

function displayConfirmation() {

    if (!completedOrder) {

        confirmationTitle.textContent = "No Recent Order";

        confirmationMessage.textContent =
            "We couldn't find your order information.";

        confirmationNumber.textContent = "Not available";

        return;
    }


    // GET CUSTOMER INFORMATION

    const customer = completedOrder.customer || {};


    // DISPLAY CUSTOMER DETAILS

    confirmationTitle.textContent =
        "Thank You, " + (customer.name || "Customer") + "!";

    confirmationMessage.textContent =
        "Your demo order has been created successfully.";

    confirmationNumber.textContent =
        completedOrder.orderNumber || "Not available";

    confirmationName.textContent =
        customer.name || "Not provided";

    confirmationPhone.textContent =
        customer.phone || "Not provided";

    confirmationAddress.textContent = [
        customer.address,
        customer.city,
        customer.state
    ].filter(Boolean).join(", ") || "Not provided";

    confirmationPayment.textContent =
        completedOrder.paymentMethod || "Not provided";


    // DISPLAY ORDER ITEMS

    confirmationItems.innerHTML = "";

    const items = completedOrder.items || [];

    items.forEach(function(item) {

        const itemRow = document.createElement("div");

        itemRow.className = "confirmation-item";

        const itemDescription = document.createElement("span");

        itemDescription.textContent =
            item.name + " × " + item.quantity;

        const itemAmount = document.createElement("strong");

        itemAmount.textContent = confirmationFormatPrice(
            item.price * item.quantity
        );

        itemRow.appendChild(itemDescription);
        itemRow.appendChild(itemAmount);

        confirmationItems.appendChild(itemRow);

    });


    // DISPLAY TOTAL

    confirmationTotal.textContent =
        confirmationFormatPrice(completedOrder.total);

}


// UPDATE CART COUNT

const confirmationCartCount = document.getElementById("cartCount");

if (confirmationCartCount) {
    confirmationCartCount.textContent = "0";
}


// INITIALIZE

displayConfirmation();

