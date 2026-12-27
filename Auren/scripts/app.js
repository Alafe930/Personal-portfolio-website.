
/* =====================================
   AUREN - MOBILE NAVIGATION
===================================== */

const menuToggle = document.getElementById("menuToggle");
const menuClose = document.getElementById("menuClose");
const mobileNav = document.getElementById("mobileNav");
const navOverlay = document.getElementById("navOverlay");

function openMenu() {
    mobileNav.classList.add("active");
    navOverlay.classList.add("active");

    menuToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
}

function closeMenu() {
    mobileNav.classList.remove("active");
    navOverlay.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
}

menuToggle.addEventListener("click", openMenu);
menuClose.addEventListener("click", closeMenu);
navOverlay.addEventListener("click", closeMenu);

const mobileLinks = mobileNav.querySelectorAll("a");

mobileLinks.forEach(link => {
    link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeMenu();
    }
});


/* =====================================
   AUREN - PRODUCT FILTERING
===================================== */

const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");

filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        // Remove active class from all filters
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Activate selected filter
        this.classList.add("active");

        const selectedCategory = this.dataset.filter;

        // Filter products
        productCards.forEach(card => {

            const productCategory = card.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === productCategory
            ) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }

        });

    });

});


/* =====================================
   AUREN - SHOPPING CART
===================================== */

// Retrieve saved cart or create an empty one

let cart = JSON.parse(localStorage.getItem("aurenCart")) || [];

const cartCount = document.getElementById("cartCount");

const addCartButtons = document.querySelectorAll(".add-cart-btn");


// SAVE CART

function saveCart() {
    localStorage.setItem("aurenCart", JSON.stringify(cart));
}


// UPDATE CART COUNT

function updateCartCount() {

    const totalItems = cart.reduce((total, item) => {
        return total + item.quantity;
    }, 0);

    cartCount.textContent = totalItems;
}


// ADD PRODUCT TO CART

function addToCart(product) {

    const existingProduct = cart.find(item => {
        return item.id === product.id;
    });

    if (existingProduct) {

        existingProduct.quantity += 1;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    saveCart();
    updateCartCount();

    showNotification(
        product.name + " added to your bag"
    );

}


// ADD TO CART BUTTON EVENTS

addCartButtons.forEach(button => {

    button.addEventListener("click", function() {

        const product = {
            id: this.dataset.id,
            name: this.dataset.name,
            price: Number(this.dataset.price),
            image: this.dataset.image
        };

        addToCart(product);

    });

});


/* =====================================
   AUREN - NOTIFICATION
===================================== */

function showNotification(message) {

    let notification = document.getElementById("cartNotification");

    if (!notification) {

        notification = document.createElement("div");

        notification.id = "cartNotification";

        document.body.appendChild(notification);

    }

    notification.textContent = message;

    notification.classList.add("show");

    clearTimeout(window.notificationTimer);

    window.notificationTimer = setTimeout(() => {

        notification.classList.remove("show");

    }, 2500);

}


/* =====================================
   INITIALIZE CART
===================================== */

updateCartCount();






/* =====================================
   AUREN - SHOPPING CART DRAWER
===================================== */

const cartBtn = document.getElementById("cartBtn");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartClose = document.getElementById("cartClose");

const cartItems = document.getElementById("cartItems");
const cartEmpty = document.getElementById("cartEmpty");
const cartFooter = document.getElementById("cartFooter");

const cartSubtotal = document.getElementById("cartSubtotal");

const continueShopping = document.getElementById("continueShopping");
const keepShopping = document.getElementById("keepShopping");
const checkoutBtn = document.getElementById("checkoutBtn");


// FORMAT NAIRA

function formatNaira(amount) {
    return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 0
    }).format(amount);
}


// OPEN CART

function openCart() {
    cartDrawer.classList.add("active");
    cartOverlay.classList.add("active");

    document.body.style.overflow = "hidden";
}


// CLOSE CART

function closeCart() {
    cartDrawer.classList.remove("active");
    cartOverlay.classList.remove("active");

    document.body.style.overflow = "";
}


// CART EVENTS

cartBtn.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

continueShopping.addEventListener("click", closeCart);
keepShopping.addEventListener("click", closeCart);


// ESCAPE KEY

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeCart();
    }

});


// RENDER CART PRODUCTS

function renderCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartEmpty.classList.remove("hidden");
        cartFooter.classList.add("hidden");

    } else {

        cartEmpty.classList.add("hidden");
        cartFooter.classList.remove("hidden");

    }

    let subtotal = 0;

    cart.forEach(product => {

        subtotal += product.price * product.quantity;

        const item = document.createElement("div");
        item.className = "cart-item";

        const image = document.createElement("img");
        image.className = "cart-item-image";
        image.alt = product.name;

        // Only accept secure image URLs
        image.src = product.image.startsWith("https://")
            ? product.image
            : "";

        const info = document.createElement("div");
        info.className = "cart-item-info";

        const details = document.createElement("div");

        const name = document.createElement("h3");
        name.textContent = product.name;

        const price = document.createElement("p");
        price.className = "cart-item-price";
        price.textContent = formatNaira(product.price);

        details.appendChild(name);
        details.appendChild(price);

        const actions = document.createElement("div");
        actions.className = "cart-item-actions";

        const quantityControl = document.createElement("div");
        quantityControl.className = "quantity-control";

        const decrease = document.createElement("button");
        decrease.textContent = "−";
        decrease.dataset.action = "decrease";
        decrease.dataset.id = product.id;
        decrease.setAttribute("aria-label", "Decrease quantity");

        const quantity = document.createElement("span");
        quantity.textContent = product.quantity;

        const increase = document.createElement("button");
        increase.textContent = "+";
        increase.dataset.action = "increase";
        increase.dataset.id = product.id;
        increase.setAttribute("aria-label", "Increase quantity");

        quantityControl.appendChild(decrease);
        quantityControl.appendChild(quantity);
        quantityControl.appendChild(increase);

        const remove = document.createElement("button");
        remove.className = "remove-item";
        remove.textContent = "Remove";
        remove.dataset.action = "remove";
        remove.dataset.id = product.id;

        actions.appendChild(quantityControl);
        actions.appendChild(remove);

        info.appendChild(details);
        info.appendChild(actions);

        item.appendChild(image);
        item.appendChild(info);

        cartItems.appendChild(item);

    });

    cartSubtotal.textContent = formatNaira(subtotal);

}


// HANDLE CART ACTIONS

cartItems.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button) return;

    const productId = button.dataset.id;
    const action = button.dataset.action;

    const product = cart.find(item => item.id === productId);

    if (!product) return;


    if (action === "increase") {

        product.quantity += 1;

    }

    else if (action === "decrease") {

        product.quantity -= 1;

        if (product.quantity <= 0) {

            cart = cart.filter(item => item.id !== productId);

        }

    }

    else if (action === "remove") {

        cart = cart.filter(item => item.id !== productId);

    }


    saveCart();
    updateCartCount();
    renderCart();

});


// UPDATE THE CART WHEN A PRODUCT IS ADDED

const originalAddToCart = addToCart;

addToCart = function(product) {

    originalAddToCart(product);

    renderCart();

};


// INITIALIZE CART DRAWER

renderCart();


// CHECKOUT PLACEHOLDER

checkoutBtn.addEventListener("click", function() {

    if (cart.length === 0) {
        showNotification("Your shopping bag is empty.");
        return;
    }

    window.location.href = "checkout.html";

});


/* =====================================
   AUREN - NEWSLETTER
===================================== */

const newsletterForm = document.getElementById("newsletterForm");

const newsletterEmail = document.getElementById("newsletterEmail");

const newsletterMessage = document.getElementById("newsletterMessage");


newsletterForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = newsletterEmail.value.trim();

    if (!email) {
        newsletterMessage.textContent =
            "Please enter your email address.";
        return;
    }

    newsletterMessage.textContent =
        "Thank you for subscribing to AUREN!";

    newsletterForm.reset();

});



/* =================================
   PRODUCT SEARCH
================================= */

/* =================================
   PRODUCT SEARCH
================================= */

const searchBtn = document.getElementById("searchBtn");
const searchOverlay = document.getElementById("searchOverlay");
const searchClose = document.getElementById("searchClose");
const productSearch = document.getElementById("productSearch");

function openSearch() {
    searchOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
    productSearch.focus();
}

function closeSearch() {
    searchOverlay.classList.remove("active");
    document.body.style.overflow = "";
}

searchBtn.addEventListener("click", openSearch);

searchClose.addEventListener("click", closeSearch);

searchOverlay.addEventListener("click", function(event) {
    if (event.target === searchOverlay) {
        closeSearch();
    }
});

// Search only when the visitor presses Enter.
productSearch.addEventListener("keydown", function(event) {

    if (event.key !== "Enter") return;

    event.preventDefault();

    const searchTerm = this.value.toLowerCase().trim();

    const productCards = document.querySelectorAll(".product-card");

    productCards.forEach(card => {

        const productName = card.querySelector("h3").textContent.toLowerCase();
        const productCategory = card.dataset.category.toLowerCase();

        const matches =
            productName.includes(searchTerm) ||
            productCategory.includes(searchTerm);

        card.classList.toggle("hidden", !matches);

    });

    closeSearch();

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });

});

// Close search with Escape.
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeSearch();
    }
});