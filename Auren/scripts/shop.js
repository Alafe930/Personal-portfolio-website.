

/* =================================
   AUREN SHOP FUNCTIONALITY
================================= */

let shopCart = JSON.parse(localStorage.getItem("aurenCart")) || [];

const shopCartCount = document.getElementById("shopCartCount");
const shopProductGrid = document.getElementById("shopProductGrid");
const shopFilters = document.querySelectorAll(".shop-filter");
const sortProducts = document.getElementById("sortProducts");
const productResultCount = document.getElementById("productResultCount");
const shopNoResults = document.getElementById("shopNoResults");

let selectedCategory = "all";

/* UPDATE BAG COUNT */

function updateShopCartCount() {
    const total = shopCart.reduce((sum, item) => {
        return sum + item.quantity;
    }, 0);

    shopCartCount.textContent = total;
}

updateShopCartCount();

/* ADD PRODUCTS TO BAG */

const shopAddButtons = document.querySelectorAll(".shop-add-btn");

shopAddButtons.forEach(button => {

    button.addEventListener("click", function() {

        const product = {
            id: this.dataset.id,
            name: this.dataset.name,
            price: Number(this.dataset.price),
            image: this.dataset.image
        };

        const existingProduct = shopCart.find(item => {
            return item.id === product.id;
        });

        if (existingProduct) {
            existingProduct.quantity += 1;
        } else {
            shopCart.push({
                ...product,
                quantity: 1
            });
        }

        localStorage.setItem("aurenCart", JSON.stringify(shopCart));

        updateShopCartCount();

        const originalText = this.textContent;

        this.textContent = "Added ✓";

        setTimeout(() => {
            this.textContent = originalText;
        }, 1500);

    });

});

/* FILTER PRODUCTS */

function filterShopProducts() {

    const products = Array.from(
        shopProductGrid.querySelectorAll(".shop-product-card")
    );

    let visibleCount = 0;

    products.forEach(product => {

        const category = product.dataset.category;

        const matches = selectedCategory === "all" ||
                        category === selectedCategory;

        product.classList.toggle("hidden", !matches);

        if (matches) {
            visibleCount++;
        }

    });

    productResultCount.textContent = visibleCount + " products";

    shopNoResults.classList.toggle("hidden", visibleCount !== 0);
}

shopFilters.forEach(button => {

    button.addEventListener("click", function() {

        shopFilters.forEach(filter => {
            filter.classList.remove("active");
        });

        this.classList.add("active");

        selectedCategory = this.dataset.filter;

        filterShopProducts();

    });

});

/* SORT PRODUCTS */

sortProducts.addEventListener("change", function() {

    const products = Array.from(
        shopProductGrid.querySelectorAll(".shop-product-card")
    );

    const sortValue = this.value;

    products.sort((a, b) => {

        const priceA = Number(a.dataset.price);
        const priceB = Number(b.dataset.price);

        const nameA = a.dataset.name.toLowerCase();
        const nameB = b.dataset.name.toLowerCase();

        if (sortValue === "low-high") {
            return priceA - priceB;
        }

        if (sortValue === "high-low") {
            return priceB - priceA;
        }

        if (sortValue === "name") {
            return nameA.localeCompare(nameB);
        }

        return 0;

    });

    products.forEach(product => {
        shopProductGrid.appendChild(product);
    });

    filterShopProducts();

});


/* =================================
   PRODUCT DETAIL LINKS
================================= */

const shopCards = document.querySelectorAll(".shop-product-card");

shopCards.forEach(card => {

    const productId = card.querySelector(".shop-add-btn").dataset.id;

    const productInfo = card.querySelector(".shop-product-info");

    const detailsLink = document.createElement("a");

    detailsLink.href = "product.html?id=" + productId;
    detailsLink.className = "shop-details-link";
    detailsLink.textContent = "View Product Details →";

    productInfo.appendChild(detailsLink);

});


/* =================================
   SHOP PAGE CART DRAWER
================================= */

const shopBagButton = document.getElementById("shopCartBtn");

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

function formatShopPrice(amount) {
    return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 0
    }).format(amount);
}

function openShopCart() {
    cartDrawer.classList.add("active");
    cartOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeShopCart() {
    cartDrawer.classList.remove("active");
    cartOverlay.classList.remove("active");
    document.body.style.overflow = "";
}

shopBagButton.addEventListener("click", openShopCart);
cartClose.addEventListener("click", closeShopCart);
cartOverlay.addEventListener("click", closeShopCart);
continueShopping.addEventListener("click", closeShopCart);
keepShopping.addEventListener("click", closeShopCart);

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeShopCart();
    }
});

function renderShopCart() {

    shopCart = JSON.parse(localStorage.getItem("aurenCart")) || [];

    cartItems.innerHTML = "";

    if (shopCart.length === 0) {
        cartEmpty.classList.remove("hidden");
        cartFooter.classList.add("hidden");
    } else {
        cartEmpty.classList.add("hidden");
        cartFooter.classList.remove("hidden");
    }

    let subtotal = 0;

    shopCart.forEach(product => {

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
        price.textContent = formatShopPrice(product.price);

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

        cartItems.appendChild(item);

    });

    cartSubtotal.textContent = formatShopPrice(subtotal);

    updateShopCartCount();
}

cartItems.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button) return;

    const productId = button.dataset.id;
    const action = button.dataset.action;

    const product = shopCart.find(item => item.id === productId);

    if (!product) return;

    if (action === "increase") {
        product.quantity++;
    } else if (action === "decrease") {
        product.quantity--;

        if (product.quantity <= 0) {
            shopCart = shopCart.filter(item => item.id !== productId);
        }
    } else if (action === "remove") {
        shopCart = shopCart.filter(item => item.id !== productId);
    }

    localStorage.setItem("aurenCart", JSON.stringify(shopCart));

    renderShopCart();

});

checkoutBtn.addEventListener("click", function() {

    if (shopCart.length === 0) return;

    window.location.href = "checkout.html";

});

renderShopCart();



/* =================================
   AUREN WISHLIST
================================= */

let aurenWishlist = JSON.parse(
    localStorage.getItem("aurenWishlist")
) || [];

// Save wishlist
function saveWishlist() {
    localStorage.setItem(
        "aurenWishlist",
        JSON.stringify(aurenWishlist)
    );
}

// Check whether product is saved
function isWishlisted(productId) {
    return aurenWishlist.includes(Number(productId));
}

// Add wishlist buttons to shop products
document.querySelectorAll(".shop-add-btn").forEach(addButton => {

    const productId = Number(addButton.dataset.id);

    const wishlistButton = document.createElement("button");

    wishlistButton.className = "shop-wishlist-btn";
    wishlistButton.type = "button";

    wishlistButton.innerHTML = isWishlisted(productId) ? "♥" : "♡";

    wishlistButton.setAttribute(
        "aria-label",
        "Add to wishlist"
    );

    wishlistButton.addEventListener("click", () => {

        if (isWishlisted(productId)) {

            aurenWishlist = aurenWishlist.filter(
                id => id !== productId
            );

            wishlistButton.innerHTML = "♡";

        } else {

            aurenWishlist.push(productId);

            wishlistButton.innerHTML = "♥";
        }

        saveWishlist();
    });

    addButton.insertAdjacentElement(
        "afterend",
        wishlistButton
    );
});
