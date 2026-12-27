
/* =========================================
   THE GENT'S EDIT
   MOBILE NAVIGATION
========================================= */

// Get navigation elements
const menuToggle = document.getElementById("menuToggle");
const menuClose = document.getElementById("menuClose");
const mobileMenu = document.getElementById("mobileMenu");
const navOverlay = document.getElementById("navOverlay");

// Get all mobile navigation links
const mobileLinks = document.querySelectorAll(
    ".mobile-nav-links a"
);

// Get the main header
const siteHeader = document.getElementById("siteHeader");


/* =========================================
   OPEN MOBILE MENU
========================================= */

function openMenu() {

    if (!mobileMenu) return;

    mobileMenu.classList.add("active");

    if (navOverlay) {
        navOverlay.classList.add("active");
    }

    document.body.classList.add("menu-open");

    if (menuToggle) {
        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute(
            "aria-label",
            "Close navigation menu"
        );
    }
}


/* =========================================
   CLOSE MOBILE MENU
========================================= */

function closeMenu() {

    if (!mobileMenu) return;

    mobileMenu.classList.remove("active");

    if (navOverlay) {
        navOverlay.classList.remove("active");
    }

    document.body.classList.remove("menu-open");

    if (menuToggle) {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );
    }
}


/* =========================================
   MENU BUTTON EVENTS
========================================= */

if (menuToggle) {

    menuToggle.addEventListener("click", function() {

        if (mobileMenu.classList.contains("active")) {
            closeMenu();
        } else {
            openMenu();
        }

    });

}


// Close button
if (menuClose) {

    menuClose.addEventListener("click", closeMenu);

}


// Close when overlay is clicked
if (navOverlay) {

    navOverlay.addEventListener("click", closeMenu);

}


/* =========================================
   CLOSE MENU WHEN LINK IS CLICKED
========================================= */

mobileLinks.forEach(function(link) {

    link.addEventListener("click", closeMenu);

});


/* =========================================
   CLOSE MENU WITH ESCAPE KEY
========================================= */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeMenu();
    }

});


/* =========================================
   HEADER SCROLL EFFECT
========================================= */

window.addEventListener("scroll", function() {

    if (!siteHeader) return;

    if (window.scrollY > 50) {

        siteHeader.classList.add("scrolled");

    } else {

        siteHeader.classList.remove("scrolled");

    }

});


/* =========================================
   THE GENT'S EDIT
   SHOPPING CART FUNCTIONALITY
========================================= */

// Get saved cart or start with an empty cart
let gentCart = JSON.parse(
    localStorage.getItem("gentsEditCart")
) || [];


// Save cart to localStorage
function saveGentCart() {

    localStorage.setItem(
        "gentsEditCart",
        JSON.stringify(gentCart)
    );

}


// Update the cart counter in the header
function updateGentCartCount() {

    const gentCartCount = document.getElementById("cartCount");

    if (!gentCartCount) return;

    const totalItems = gentCart.reduce(function(total, item) {
        return total + item.quantity;
    }, 0);

    gentCartCount.textContent = totalItems;

}


// Show a small confirmation message
function showGentCartMessage(message) {

    let gentToast = document.getElementById("cartToast");

    if (!gentToast) {

        gentToast = document.createElement("div");
        gentToast.id = "cartToast";

        document.body.appendChild(gentToast);

    }

    gentToast.textContent = message;
    gentToast.classList.add("show");

    clearTimeout(window.gentToastTimer);

    window.gentToastTimer = setTimeout(function() {
        gentToast.classList.remove("show");
    }, 2500);

}


// Add a product to the cart
function addGentProduct(button) {

    const productId = button.dataset.id;
    const productName = button.dataset.name;
    const productPrice = Number(button.dataset.price);

    // Check whether this product is already in the cart
    const existingProduct = gentCart.find(function(item) {
        return item.id === productId;
    });

    if (existingProduct) {

        // Increase quantity if product already exists
        existingProduct.quantity++;

    } else {

        // Otherwise, add it as a new product
        gentCart.push({
            id: productId,
            name: productName,
            price: productPrice,
            quantity: 1
        });

    }

    saveGentCart();
    updateGentCartCount();

    showGentCartMessage(productName + " added to your bag.");

}


// Listen for Add to Cart button clicks
document.querySelectorAll(".add-to-cart").forEach(function(button) {

    button.addEventListener("click", function() {

        addGentProduct(button);

    });

});


// Update counter when the page loads
updateGentCartCount();

