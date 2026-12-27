const groomlyWhatsApp = "234XXXXXXXXXX";

/* =========================
   GROOMLY PRODUCT DATA
========================= */

const products = [
    {
        id: 1,
        name: "Classic Men's Perfume",
        category: "Fragrances",
        price: 18000,
        image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600"
    },
    {
        id: 2,
        name: "Premium Beard Oil",
        category: "Beard Care",
        price: 8500,
        image: "https://images.unsplash.com/photo-1621607512214-68297480165e?w=600"
    },
    {
        id: 3,
        name: "Men's Skincare Set",
        category: "Skin Care",
        price: 15000,
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600"
    },
    {
        id: 4,
        name: "Luxury Body Spray",
        category: "Fragrances",
        price: 6500,
        image: "https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?w=600"
    },
    {
        id: 5,
        name: "Daily Face Cleanser",
        category: "Skin Care",
        price: 7000,
        image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=600"
    },
    {
        id: 6,
        name: "Beard Grooming Kit",
        category: "Beard Care",
        price: 12000,
        image: "https://images.unsplash.com/photo-1621607512022-6aecc4fed814?w=600"
    }
];


/* PRODUCT DESCRIPTIONS */

const productDescriptions = {
    1: "A sophisticated men's fragrance designed to leave a memorable impression.",
    2: "A nourishing beard oil that helps soften facial hair and improve its appearance.",
    3: "A skincare collection designed to support a clean and refreshed appearance.",
    4: "A refreshing body spray suitable for everyday use.",
    5: "A daily face cleanser designed to remove dirt and excess oil.",
    6: "A grooming kit designed to help maintain a neat and well-groomed beard."
};



/* =========================
   CART SETUP
========================= */

const cartButton = document.querySelector(".cart-btn");

let cart = [];

try {
    const savedCart = localStorage.getItem("groomly-cart");

    cart = savedCart ? JSON.parse(savedCart) : [];

    if (!Array.isArray(cart)) {
        cart = [];
    }
} catch (error) {
    cart = [];
}


/* =========================
   DISPLAY PRODUCTS
========================= */

const productList = document.getElementById("product-list");



/* =========================
   SEARCH AND FILTER PRODUCTS
========================= */

const searchInput = document.getElementById("product-search");
const filterButtons = document.querySelectorAll(".filter-btn");

let selectedCategory = "All";

function displayProducts() {

    productList.innerHTML = "";

    const searchText = searchInput.value.toLowerCase();

    const filteredProducts = products.filter(function(product) {

        const matchesSearch =
            product.name.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    if (filteredProducts.length === 0) {

        productList.innerHTML =
            "<p>No products found. Try another search.</p>";

        return;
    }

    filteredProducts.forEach(function(product) {

        const productCard = document.createElement("div");
        productCard.className = "product-card";

        const productImage = document.createElement("img");
        productImage.src = product.image;
        productImage.alt = product.name;

        const productName = document.createElement("h3");
        productName.textContent = product.name;

        const productPrice = document.createElement("p");
        productPrice.textContent =
            "₦" + product.price.toLocaleString("en-NG");

        const addButton = document.createElement("button");
        addButton.textContent = "Add to Cart";
        
        const detailsButton = document.createElement("button");
        
        detailsButton.textContent = "View Details";
        detailsButton.className = "view-details";
        
        detailsButton.addEventListener('click', function() {
            showProductDetails(product.id);
        });

        addButton.addEventListener("click", function() {
            addToCart(product.id);
        });

        productCard.appendChild(productImage);
        productCard.appendChild(productName);
        productCard.appendChild(productPrice);
        productCard.appendChild(addButton);
        productCard.appendChild(detailsButton);

        productList.appendChild(productCard);

    });

}


/* SEARCH WHEN CUSTOMER TYPES */

searchInput.addEventListener("input", function() {
    displayProducts();
});


/* FILTER WHEN CUSTOMER CLICKS A CATEGORY */

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        selectedCategory = button.dataset.category;

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        displayProducts();

    });

});


/* =========================
   ADD PRODUCT TO CART
========================= */

function addToCart(productId) {

    const product = products.find(function(item) {
        return item.id === productId;
    });

    if (!product) return;

    const existingItem = cart.find(function(item) {
        return item.id === productId;
    });

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }

    localStorage.setItem("groomly-cart", JSON.stringify(cart));

    updateCartCount();
    displayCart();

}


/* =========================
   UPDATE CART COUNT
========================= */

function updateCartCount() {

    const totalItems = cart.reduce(function(total, item) {
        return total + item.quantity;
    }, 0);

    cartButton.textContent = "Cart (" + totalItems + ")";

}



/* =========================
   DISPLAY SHOPPING CART
========================= */

const cartSection = document.getElementById("cart-section");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

function displayCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<p class="empty-cart">Your shopping cart is empty.</p>';

        cartTotal.textContent = "₦0";
        return;
    }

    let total = 0;

    cart.forEach(function(item) {

        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const cartItem = document.createElement("div");
        cartItem.className = "cart-item";

        const details = document.createElement("div");

        const name = document.createElement("h3");
        name.textContent = item.name;

        const price = document.createElement("p");
        price.textContent =
            "₦" + item.price.toLocaleString("en-NG");

        details.appendChild(name);
        details.appendChild(price);

        const quantityControls = document.createElement("div");
        quantityControls.className = "quantity-controls";

        const decreaseButton = document.createElement("button");
        decreaseButton.textContent = "-";

        const quantity = document.createElement("span");
        quantity.textContent = item.quantity;

        const increaseButton = document.createElement("button");
        increaseButton.textContent = "+";

        decreaseButton.addEventListener("click", function() {
            changeQuantity(item.id, -1);
        });

        increaseButton.addEventListener("click", function() {
            changeQuantity(item.id, 1);
        });

        quantityControls.appendChild(decreaseButton);
        quantityControls.appendChild(quantity);
        quantityControls.appendChild(increaseButton);

        const removeButton = document.createElement("button");
        removeButton.className = "remove-btn";
        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", function() {
            removeFromCart(item.id);
        });

        cartItem.appendChild(details);
        cartItem.appendChild(quantityControls);
        cartItem.appendChild(removeButton);

        cartItems.appendChild(cartItem);

    });

    cartTotal.textContent =
        "₦" + total.toLocaleString("en-NG");

}


/* =========================
   CHANGE PRODUCT QUANTITY
========================= */

function changeQuantity(productId, amount) {

    const item = cart.find(function(product) {
        return product.id === productId;
    });

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }

    saveCart();

}


/* =========================
   REMOVE PRODUCT
========================= */

function removeFromCart(productId) {

    cart = cart.filter(function(item) {
        return item.id !== productId;
    });

    saveCart();

}


/* =========================
   SAVE CART CHANGES
========================= */

function saveCart() {

    localStorage.setItem("groomly-cart", JSON.stringify(cart));

    updateCartCount();
    displayCart();

}


/* =========================
   OPEN AND CLOSE CART
========================= */

cartButton.addEventListener("click", function() {

    cartSection.hidden = !cartSection.hidden;

    if (!cartSection.hidden) {
        displayCart();

        cartSection.scrollIntoView({
            behavior: "smooth"
        });
    }

});


/* =========================
   CHECKOUT PLACEHOLDER
========================= */


/* =========================
   OPEN CHECKOUT
========================= */

const checkoutSection = document.getElementById("checkout-section");

document.getElementById("checkout-btn").addEventListener("click", function() {

    if (cart.length === 0) {
        alert("Your cart is empty. Add some products first.");
        return;
    }

    cartSection.hidden = true;
    checkoutSection.hidden = false;

    displayCheckoutSummary();

    checkoutSection.scrollIntoView({
        behavior: "smooth"
    });

});


/* =========================
   DISPLAY ORDER SUMMARY
========================= */

function displayCheckoutSummary() {

    const checkoutItems = document.getElementById("checkout-items");
    const checkoutTotal = document.getElementById("checkout-total");

    checkoutItems.innerHTML = "";

    let total = 0;

    cart.forEach(function(item) {

        const itemTotal = item.price * item.quantity;

        total += itemTotal;

        const row = document.createElement("div");
        row.className = "checkout-item";

        const name = document.createElement("span");

        name.textContent =
            item.name + " x " + item.quantity;

        const price = document.createElement("strong");

        price.textContent =
            "₦" + itemTotal.toLocaleString("en-NG");

        row.appendChild(name);
        row.appendChild(price);

        checkoutItems.appendChild(row);

    });

    checkoutTotal.textContent =
        "₦" + total.toLocaleString("en-NG");

}


/* =========================
   PLACE ORDER
========================= */

/*document.getElementById("checkout-form").addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    const customerName =
        document.getElementById("customer-name").value;

    const customerPhone =
        document.getElementById("customer-phone").value;

    const customerAddress =
        document.getElementById("customer-address").value;

    const customerCity =
        document.getElementById("customer-city").value;

    const orderNumber = "GRM" + Date.now();

    alert(
        "Thank you, " + customerName +
        "! Your demonstration order " + orderNumber +
        " has been created. Phone: " + customerPhone +
        ". Delivery address: " + customerAddress +
        ", " + customerCity +
        ". This is a demo only; no real order has been sent."
    );

    cart = [];

    localStorage.removeItem("groomly-cart");

    updateCartCount();
    displayCart();

    checkoutSection.hidden = true;

    cartSection.hidden = false;

    document.getElementById("checkout-form").reset();

    cartSection.scrollIntoView({
        behavior: "smooth"
    });

}); */


/* =========================
   WHATSAPP ORDERING
========================= */

document.getElementById("checkout-form").addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    // GET CUSTOMER INFORMATION

    const customerName =
        document.getElementById("customer-name").value.trim();

    const customerPhone =
        document.getElementById("customer-phone").value.trim();

    const customerEmail =
        document.getElementById("customer-email").value.trim();

    const customerAddress =
        document.getElementById("customer-address").value.trim();

    const customerCity =
        document.getElementById("customer-city").value.trim();


    // CALCULATE ORDER TOTAL

    let total = 0;

    let orderDetails = "";

    cart.forEach(function(item) {

        const itemTotal = item.price * item.quantity;

        total += itemTotal;

        orderDetails +=
            "\n" + item.name +
            "\nQuantity: " + item.quantity +
            "\nPrice: ₦" + itemTotal.toLocaleString("en-NG") +
            "\n";

    });


    // CREATE WHATSAPP MESSAGE

    const message =
        "Hello Groomly! I want to place an order.\n\n" +

        "CUSTOMER DETAILS\n" +
        "Name: " + customerName + "\n" +
        "Phone: " + customerPhone + "\n" +
        "Email: " + (customerEmail || "Not provided") + "\n" +
        "Address: " + customerAddress + "\n" +
        "City/State: " + customerCity + "\n\n" +

        "ORDER DETAILS\n" +
        orderDetails + "\n" +

        "TOTAL: ₦" + total.toLocaleString("en-NG") +
        "\n\nPlease confirm my order. Thank you!";


    // ENCODE MESSAGE FOR WHATSAPP

    const whatsappURL =
        "https://wa.me/" +
        groomlyWhatsApp +
        "?text=" +
        encodeURIComponent(message);


    // OPEN WHATSAPP

    window.open(whatsappURL, "_blank");

});





/* CLOSE POPUP WITH ESCAPE KEY */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        hideProductDetails();
    }

});


/* =========================
   INITIALIZE WEBSITE
========================= */

displayProducts();
updateCartCount();
displayCart();



/* =========================
   PRODUCT DETAILS
========================= */

const productModal = document.getElementById("product-modal");

const modalImage = document.getElementById("modal-image");
const modalName = document.getElementById("modal-name");
const modalCategory = document.getElementById("modal-category");
const modalDescription = document.getElementById("modal-description");
const modalPrice = document.getElementById("modal-price");

const closeModal = document.getElementById("close-modal");
const modalAddCart = document.getElementById("modal-add-cart");

let selectedProductId = null;


function showProductDetails(productId) {

    const product = products.find(function(item) {
        return item.id === productId;
    });

    if (!product) return;

    selectedProductId = productId;

    modalImage.src = product.image;
    modalImage.alt = product.name;

    modalName.textContent = product.name;
    modalCategory.textContent = product.category;

    modalDescription.textContent =
        productDescriptions[product.id];

    modalPrice.textContent =
        "₦" + product.price.toLocaleString("en-NG");

    productModal.hidden = false;

}


function hideProductDetails() {

    productModal.hidden = true;
    selectedProductId = null;

}


closeModal.addEventListener("click", hideProductDetails);


productModal.addEventListener("click", function(event) {

    if (event.target === productModal) {
        hideProductDetails();
    }

});


modalAddCart.addEventListener("click", function() {

    if (selectedProductId !== null) {

        addToCart(selectedProductId);

        hideProductDetails();

    }

});


/* CLOSE POPUP WITH ESCAPE KEY */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        hideProductDetails();
    }

});





/* =========================
   MOBILE MENU
========================= */

const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

menuToggle.addEventListener("click", function() {

    mainNav.classList.toggle("show-menu");

    if (mainNav.classList.contains("show-menu")) {
        menuToggle.textContent = "×";
    } else {
        menuToggle.textContent = "☰";
    }

});


/* CLOSE MENU AFTER CLICKING A LINK */

const navLinks = mainNav.querySelectorAll("a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        mainNav.classList.remove("show-menu");
        menuToggle.textContent = "☰";

    });

});




/* =========================
   NEWSLETTER FORM
========================= */

const newsletterForm =
    document.getElementById("newsletter-form");

newsletterForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email =
        document.getElementById("newsletter-email").value;

    alert(
        "Thank you for subscribing with " +
        email +
        "! This is a demonstration only."
    );

    newsletterForm.reset();

});


// SHRINK HEADER ON SCROLL

const groomlyHeader = document.querySelector("header");

window.addEventListener("scroll", function() {
    if (window.scrollY > 50) {
        groomlyHeader.classList.add("scrolled");
    } else {
        groomlyHeader.classList.remove("scrolled");
    }
});
