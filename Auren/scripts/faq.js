/* =================================
   AUREN FAQ ACCORDION
================================= */

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(question => {

    question.addEventListener("click", function() {

        const answer = this.nextElementSibling;
        const isOpen = this.classList.contains("active");

        // Close all other questions
        faqQuestions.forEach(item => {

            item.classList.remove("active");

            const otherAnswer = item.nextElementSibling;

            otherAnswer.style.maxHeight = null;

        });

        // Open selected question
        if (!isOpen) {

            this.classList.add("active");

            answer.style.maxHeight = answer.scrollHeight + "px";

        }

    });

});

/* =================================
   FAQ PAGE SHOPPING BAG
================================= */

const faqCartButton = document.getElementById("faqCartBtn");
const faqCartCount = document.getElementById("faqCartCount");

const faqCartDrawer = document.getElementById("cartDrawer");
const faqCartOverlay = document.getElementById("cartOverlay");
const faqCartClose = document.getElementById("cartClose");

const faqCartItems = document.getElementById("cartItems");
const faqCartEmpty = document.getElementById("cartEmpty");
const faqCartFooter = document.getElementById("cartFooter");
const faqCartSubtotal = document.getElementById("cartSubtotal");

const faqContinueShopping = document.getElementById("continueShopping");
const faqKeepShopping = document.getElementById("keepShopping");
const faqCheckoutButton = document.getElementById("checkoutBtn");

let faqCart = JSON.parse(localStorage.getItem("aurenCart")) || [];


/* PRICE FORMAT */

function formatFAQPrice(amount) {
    return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 0
    }).format(amount);
}


/* UPDATE BAG COUNT */

function updateFAQCartCount() {

    const total = faqCart.reduce((sum, item) => {
        return sum + Number(item.quantity);
    }, 0);

    faqCartCount.textContent = total;

}


/* SAVE CART */

function saveFAQCart() {

    localStorage.setItem(
        "aurenCart",
        JSON.stringify(faqCart)
    );

}


/* RENDER CART */

function renderFAQCart() {

    faqCart = JSON.parse(localStorage.getItem("aurenCart")) || [];

    faqCartItems.innerHTML = "";

    if (faqCart.length === 0) {

        faqCartEmpty.classList.remove("hidden");
        faqCartFooter.classList.add("hidden");

    } else {

        faqCartEmpty.classList.add("hidden");
        faqCartFooter.classList.remove("hidden");

    }

    let subtotal = 0;

    faqCart.forEach(product => {

        subtotal += product.price * product.quantity;

        const item = document.createElement("div");
        item.className = "cart-item";

        const image = document.createElement("img");
        image.className = "cart-item-image";
        image.src = product.image;
        image.alt = product.name;

        const info = document.createElement("div");
        info.className = "cart-item-info";

        const name = document.createElement("h3");
        name.textContent = product.name;

        const price = document.createElement("p");
        price.textContent = formatFAQPrice(product.price);

        const actions = document.createElement("div");
        actions.className = "cart-item-actions";

        const quantityControl = document.createElement("div");
        quantityControl.className = "quantity-control";

        const decrease = document.createElement("button");
        decrease.textContent = "−";
        decrease.dataset.action = "decrease";
        decrease.dataset.id = product.id;

        const quantity = document.createElement("span");
        quantity.textContent = product.quantity;

        const increase = document.createElement("button");
        increase.textContent = "+";
        increase.dataset.action = "increase";
        increase.dataset.id = product.id;

        quantityControl.append(decrease, quantity, increase);

        const remove = document.createElement("button");
        remove.className = "remove-item";
        remove.textContent = "Remove";
        remove.dataset.action = "remove";
        remove.dataset.id = product.id;

        actions.append(quantityControl, remove);

        info.append(name, price, actions);

        item.append(image, info);

        faqCartItems.appendChild(item);

    });

    faqCartSubtotal.textContent = formatFAQPrice(subtotal);

    updateFAQCartCount();

}


/* OPEN AND CLOSE DRAWER */

function openFAQCart() {

    renderFAQCart();

    faqCartDrawer.classList.add("active");
    faqCartOverlay.classList.add("active");

    document.body.style.overflow = "hidden";

}

function closeFAQCart() {

    faqCartDrawer.classList.remove("active");
    faqCartOverlay.classList.remove("active");

    document.body.style.overflow = "";

}

faqCartButton.addEventListener("click", openFAQCart);

faqCartClose.addEventListener("click", closeFAQCart);

faqCartOverlay.addEventListener("click", closeFAQCart);

faqContinueShopping.addEventListener("click", closeFAQCart);

faqKeepShopping.addEventListener("click", closeFAQCart);


/* QUANTITY AND REMOVE BUTTONS */

faqCartItems.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button) return;

    const productId = button.dataset.id;
    const action = button.dataset.action;

    const product = faqCart.find(item => {
        return String(item.id) === String(productId);
    });

    if (!product) return;

    if (action === "increase") {

        product.quantity++;

    } else if (action === "decrease") {

        product.quantity--;

        if (product.quantity <= 0) {
            faqCart = faqCart.filter(item =>
                String(item.id) !== String(productId)
            );
        }

    } else if (action === "remove") {

        faqCart = faqCart.filter(item =>
            String(item.id) !== String(productId)
        );

    }

    saveFAQCart();
    renderFAQCart();

});


/* CHECKOUT */

faqCheckoutButton.addEventListener("click", function() {

    if (faqCart.length === 0) return;

    window.location.href = "checkout.html";

});


/* ESCAPE KEY */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeFAQCart();
    }

});


/* INITIAL DISPLAY */

renderFAQCart();

