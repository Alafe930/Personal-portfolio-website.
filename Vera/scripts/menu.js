
// =====================================
// VÉRA RESTAURANT - MENU FUNCTIONALITY
// =====================================


// ELEMENTS
const menuSearchInput = document.getElementById("menuSearch");

const menuFilterButtons = document.querySelectorAll(".filter-btn");

const menuProductCards = document.querySelectorAll(
    ".menu-product-card"
);

const menuEmptyState = document.getElementById("menuEmptyState");

let activeCategory = "all";


// LOAD SAVED CART
let veraCart = [];

try {
    veraCart = JSON.parse(localStorage.getItem("veraCart")) || [];
} catch (error) {
    veraCart = [];
}


// SAVE CART
function saveVeraCart() {

    localStorage.setItem(
        "veraCart",
        JSON.stringify(veraCart)
    );

}


// UPDATE CART COUNT
function updateVeraCartCount() {

    const cartCount = document.querySelector(".cart-count");

    if (!cartCount) return;

    const totalQuantity = veraCart.reduce(function(total, item) {

        return total + item.quantity;

    }, 0);

    cartCount.textContent = totalQuantity;

}


// FILTER PRODUCTS
function filterMenuProducts() {

    const searchTerm = menuSearchInput.value.toLowerCase().trim();

    let visibleProducts = 0;

    menuProductCards.forEach(function(card) {

        const productName = card.dataset.name.toLowerCase();

        const productCategory = card.dataset.category;

        const matchesSearch = productName.includes(searchTerm);

        const matchesCategory =
            activeCategory === "all" ||
            productCategory === activeCategory;

        const shouldShow = matchesSearch && matchesCategory;

        card.hidden = !shouldShow;

        if (shouldShow) {
            visibleProducts++;
        }

    });

    menuEmptyState.hidden = visibleProducts !== 0;

}


// SEARCH EVENT
if (menuSearchInput) {

    menuSearchInput.addEventListener("input", filterMenuProducts);

}


// CATEGORY FILTER EVENTS
menuFilterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        menuFilterButtons.forEach(function(filterButton) {

            filterButton.classList.remove("active");

        });

        button.classList.add("active");

        activeCategory = button.dataset.filter;

        filterMenuProducts();

    });

});


// ADD FOOD TO CART
const addToCartButtons = document.querySelectorAll(".add-to-cart");

addToCartButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const productCard = button.closest(".menu-product-card");

        const productId = productCard.dataset.id;

        const productName = productCard.dataset.name;

        const productPrice = Number(productCard.dataset.price);

        const productImage = productCard.querySelector("img").src;


        // CHECK IF PRODUCT ALREADY EXISTS
        const existingProduct = veraCart.find(function(item) {

            return item.id === productId;

        });


        if (existingProduct) {

            existingProduct.quantity++;

        } else {

            veraCart.push({

                id: productId,

                name: productName,

                price: productPrice,

                image: productImage,

                quantity: 1

            });

        }


        // SAVE AND UPDATE CART
        saveVeraCart();

        updateVeraCartCount();


        // BUTTON FEEDBACK
        const originalText = button.innerHTML;

        button.innerHTML = "Added ✓";

        button.disabled = true;

        setTimeout(function() {

            button.innerHTML = originalText;

            button.disabled = false;

        }, 1000);

    });

});


// INITIALIZE
updateVeraCartCount();

filterMenuProducts();


