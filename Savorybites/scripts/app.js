
// ==============================
// SAVORYBITE FOOD MENU
// ==============================

// FOOD DATABASE

const foods = [
    {
        id: 1,
        name: "Classic Beef Burger",
        category: "Burgers",
        price: 6500,
        description: "Juicy beef patty with fresh vegetables and cheese.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
    },
    {
        id: 2,
        name: "Chicken Burger",
        category: "Burgers",
        price: 6000,
        description: "Crispy chicken fillet with creamy special sauce.",
        image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600"
    },
    {
        id: 3,
        name: "Jollof Rice and Chicken",
        category: "Meals",
        price: 8500,
        description: "Delicious Nigerian jollof rice served with grilled chicken.",
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600"
    },
    {
        id: 4,
        name: "Fried Rice Special",
        category: "Meals",
        price: 8000,
        description: "Colourful fried rice with vegetables and chicken.",
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600"
    },
    {
        id: 5,
        name: "Grilled Chicken",
        category: "Meals",
        price: 7500,
        description: "Tender chicken seasoned and grilled to perfection.",
        image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=600"
    },
    {
        id: 6,
        name: "Pepperoni Pizza",
        category: "Meals",
        price: 12000,
        description: "Freshly baked pizza with cheese and pepperoni.",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600"
    },
    {
        id: 7,
        name: "French Fries",
        category: "Snacks",
        price: 3500,
        description: "Golden crispy fries served hot.",
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600"
    },
    {
        id: 8,
        name: "Chicken Shawarma",
        category: "Snacks",
        price: 5500,
        description: "Chicken shawarma with fresh vegetables and sauce.",
        image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600"
    },
    {
        id: 9,
        name: "Chocolate Milkshake",
        category: "Drinks",
        price: 3000,
        description: "Thick and creamy chocolate milkshake.",
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600"
    },
    {
        id: 10,
        name: "Fresh Orange Juice",
        category: "Drinks",
        price: 2500,
        description: "Refreshing orange juice made from fresh oranges.",
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600"
    },
    {
        id: 11,
        name: "Vanilla Ice Cream",
        category: "Snacks",
        price: 2500,
        description: "Smooth and creamy vanilla ice cream.",
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600"
    },
    {
        id: 12,
        name: "Fresh Lemonade",
        category: "Drinks",
        price: 2000,
        description: "Freshly prepared lemonade with a citrus flavour.",
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=600"
    }
];


// ==============================
// SELECT HTML ELEMENTS
// ==============================

const foodGrid = document.getElementById("food-grid");

const menuSearch = document.getElementById("menu-search");

const filterButtons = document.querySelectorAll(".filter-btn");

let selectedCategory = "All";


// ==============================
// DISPLAY FOOD ITEMS
// ==============================

function displayFoods() {

    const searchText = menuSearch.value.toLowerCase();

    const filteredFoods = foods.filter(function(food) {

        const matchesSearch =
            food.name.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            food.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });


    foodGrid.innerHTML = "";

    if (filteredFoods.length === 0) {
        foodGrid.innerHTML = "<p>No meals found. Try another search.</p>";
        return;
    }


    filteredFoods.forEach(function(food) {

        foodGrid.innerHTML += `
            <div class="food-card">

                <img src="${food.image}" alt="${food.name}">

                <div class="food-info">

                    <span class="food-category">
                        ${food.category}
                    </span>

                    <h3>${food.name}</h3>

                    <p>${food.description}</p>

                    <div class="food-bottom">

                        <strong>
                            ₦${food.price.toLocaleString("en-NG")}
                        </strong>

                        <button onclick="addToCart(${food.id})">
                            Add to Cart
                        </button>

                    </div>

                </div>

            </div>
        `;

    });

}


// ==============================
// SEARCH FUNCTION
// ==============================

menuSearch.addEventListener("input", function() {

    displayFoods();

});


// ==============================
// CATEGORY FILTER
// ==============================

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        displayFoods();

    });

});


// ==============================
// INITIAL DISPLAY
// ==============================

displayFoods();



// ==============================
// SHOPPING CART
// ==============================

// LOAD SAVED CART

let cart = [];

try {
    cart = JSON.parse(localStorage.getItem("savorybite-cart")) || [];
} catch (error) {
    cart = [];
}


// SAVE CART

function saveCart() {
    localStorage.setItem("savorybite-cart", JSON.stringify(cart));
}


// ADD FOOD TO CART

function addToCart(foodId) {

    const food = foods.find(function(item) {
        return item.id === foodId;
    });

    if (!food) return;

    const existingItem = cart.find(function(item) {
        return item.id === foodId;
    });

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: foodId,
            quantity: 1
        });
    }

    saveCart();
    displayCart();

    alert(food.name + " added to cart!");
}


// DISPLAY CART ITEMS

function displayCart() {

    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");
    const cartCount = document.getElementById("cart-count");

    cartItems.innerHTML = "";

    let total = 0;
    let totalQuantity = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is currently empty.</p>";
    }

    cart.forEach(function(item) {

        const food = foods.find(function(food) {
            return food.id === item.id;
        });

        if (!food) return;

        const subtotal = food.price * item.quantity;

        total += subtotal;
        totalQuantity += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">

                <img src="${food.image}" alt="${food.name}">

                <div class="cart-item-info">

                    <h3>${food.name}</h3>

                    <p>
                        ₦${food.price.toLocaleString("en-NG")}
                        each
                    </p>

                    <div class="quantity-controls">

                        <button onclick="changeQuantity(${food.id}, -1)">
                            -
                        </button>

                        <span>${item.quantity}</span>

                        <button onclick="changeQuantity(${food.id}, 1)">
                            +
                        </button>

                    </div>

                </div>

                <div class="cart-item-price">

                    <strong>
                        ₦${subtotal.toLocaleString("en-NG")}
                    </strong>

                    <button
                        class="remove-button"
                        onclick="removeFromCart(${food.id})">
                        Remove
                    </button>

                </div>

            </div>
        `;

    });

    cartTotal.textContent = total.toLocaleString("en-NG");
    cartCount.textContent = totalQuantity;

}


// CHANGE FOOD QUANTITY

function changeQuantity(foodId, amount) {

    const item = cart.find(function(item) {
        return item.id === foodId;
    });

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(function(item) {
            return item.id !== foodId;
        });
    }

    saveCart();
    displayCart();

}


// REMOVE FOOD FROM CART

function removeFromCart(foodId) {

    cart = cart.filter(function(item) {
        return item.id !== foodId;
    });

    saveCart();
    displayCart();

}


// CART BUTTON SCROLL

document.getElementById("cart-button").addEventListener("click", function() {

    document.getElementById("cart").scrollIntoView({
        behavior: "smooth"
    });

});


// INITIAL CART DISPLAY

displayCart();



// CHECKOUT AND WHATSAPP ORDERING

const checkoutButton = document.getElementById("checkout-button");
const checkoutForm = document.getElementById("checkout-form");

// Scroll to checkout when button is clicked
checkoutButton.addEventListener("click", function() {
    if (cart.length === 0) {
        alert("Your cart is empty. Please add food items first.");
        return;
    }

    document.getElementById("checkout").scrollIntoView({
        behavior: "smooth"
    });
});

// Process the customer's order
checkoutForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty. Please add food items first.");
        return;
    }

    const customerName = document.getElementById("customer-name").value.trim();
    const customerPhone = document.getElementById("customer-phone").value.trim();
    const customerAddress = document.getElementById("customer-address").value.trim();

    let orderMessage = "Hello SavoryBite! I would like to place an order.\n\n";

    orderMessage += "CUSTOMER DETAILS\n";
    orderMessage += "Name: " + customerName + "\n";
    orderMessage += "Phone: " + customerPhone + "\n";
    orderMessage += "Address: " + customerAddress + "\n\n";

    orderMessage += "ORDER DETAILS\n";

    let total = 0;

    cart.forEach(function(item) {
        const food = foods.find(function(food) {
            return food.id === item.id;
        });

        if (!food) return;

        const subtotal = food.price * item.quantity;
        total += subtotal;

        orderMessage += food.name + " x " + item.quantity +
            " = ₦" + subtotal.toLocaleString("en-NG") + "\n";
    });

    orderMessage += "\nTOTAL: ₦" + total.toLocaleString("en-NG");
    orderMessage += "\n\nThank you!";

    // Replace this with the restaurant's real WhatsApp number
    const whatsappNumber = "2348000000000";

    const whatsappURL = "https://wa.me/" + whatsappNumber +
        "?text=" + encodeURIComponent(orderMessage);

    window.open(whatsappURL, "_blank");
});



// MOBILE NAVIGATION


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");
const menuIcon = document.getElementById("menu-icon");

menuToggle.addEventListener("click", function() {
    mainNav.classList.toggle("show-menu");

    const isOpen = mainNav.classList.contains("show-menu");

    if (isOpen) {
        menuIcon.textContent = "✕";
        menuToggle.setAttribute("aria-label", "Close menu");
        menuToggle.setAttribute("aria-expanded", "true");
    } else {
        menuIcon.textContent = "☰";
        menuToggle.setAttribute("aria-label", "Open menu");
        menuToggle.setAttribute("aria-expanded", "false");
    }
});

// Close menu when a navigation link is clicked
const navLinks = mainNav.querySelectorAll("a");

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        mainNav.classList.remove("show-menu");
        menuIcon.textContent = "☰";
        menuToggle.setAttribute("aria-label", "Open menu");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});
