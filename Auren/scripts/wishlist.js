
/* =================================
   AUREN WISHLIST FUNCTIONALITY
================================= */

// PRODUCT CATALOGUE

const wishlistProducts = [
    {
        id: "1",
        name: "Daily Facial Cleanser",
        category: "Skincare",
        price: 18500,
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700"
    },
    {
        id: "2",
        name: "Signature Eau de Parfum",
        category: "Fragrance",
        price: 35000,
        image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=700"
    },
    {
        id: "3",
        name: "Premium Beard Oil",
        category: "Beard Care",
        price: 15000,
        image: "https://images.unsplash.com/photo-1621607512214-68297480165e?w=700"
    },
    {
        id: "4",
        name: "Daily Body Essentials",
        category: "Body Care",
        price: 22000,
        image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=700"
    },
    {
        id: "5",
        name: "Hydrating Face Moisturiser",
        category: "Skincare",
        price: 24000,
        image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=700"
    },
    {
        id: "6",
        name: "Midnight Oud Cologne",
        category: "Fragrance",
        price: 42000,
        image: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=700"
    },
    {
        id: "7",
        name: "Beard Grooming Kit",
        category: "Beard Care",
        price: 28000,
        image: "https://images.unsplash.com/photo-1621607512022-6aecc4fed814?w=700"
    },
    {
        id: "8",
        name: "Nourishing Body Lotion",
        category: "Body Care",
        price: 19500,
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700"
    }
];


/* =================================
   STORAGE
================================= */

let wishlist = (
    JSON.parse(localStorage.getItem("aurenWishlist")) || []
).map(id => String(id));

let wishlistCart = JSON.parse(
    localStorage.getItem("aurenCart")
) || [];

function saveWishlist() {
    localStorage.setItem(
        "aurenWishlist",
        JSON.stringify(wishlist)
    );
}

function saveWishlistCart() {
    localStorage.setItem(
        "aurenCart",
        JSON.stringify(wishlistCart)
    );
}


/* =================================
   PRICE FORMATTING
================================= */

function formatWishlistPrice(amount) {
    return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 0
    }).format(amount);
}


/* =================================
   WISHLIST ELEMENTS
================================= */

const wishlistGrid = document.getElementById("wishlistGrid");
const wishlistEmpty = document.getElementById("wishlistEmpty");
const wishlistCount = document.getElementById("wishlistCount");


/* =================================
   DISPLAY WISHLIST
================================= */

function renderWishlist() {

    wishlistGrid.innerHTML = "";

    // Keep only valid product IDs
    wishlist = wishlist.filter(id => {
        return wishlistProducts.some(product => product.id === String(id));
    });

    saveWishlist();

    const savedProducts = wishlistProducts.filter(product => {
    return wishlist.includes(String(product.id));
});

    wishlistCount.textContent =
        savedProducts.length +
        (savedProducts.length === 1 ? " item" : " items");

    if (savedProducts.length === 0) {

        wishlistEmpty.classList.remove("hidden");
        wishlistGrid.classList.add("hidden");

        return;

    }

    wishlistEmpty.classList.add("hidden");
    wishlistGrid.classList.remove("hidden");

    savedProducts.forEach(product => {

        const card = document.createElement("article");
        card.className = "wishlist-card";

        // Product image and link
        const link = document.createElement("a");
        link.href = "product.html?id=" + product.id;

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;

        link.appendChild(image);

        // Product category
        const category = document.createElement("small");
        category.textContent = product.category.toUpperCase();

        // Product name
        const name = document.createElement("h3");
        name.textContent = product.name;

        // Product price
        const price = document.createElement("p");
        price.textContent = formatWishlistPrice(product.price);

        // Action buttons
        const actions = document.createElement("div");
        actions.className = "wishlist-card-actions";

        const addButton = document.createElement("button");
        addButton.className = "wishlist-add-btn";
        addButton.textContent = "Add to Bag";

        
addButton.type = "button";

addButton.addEventListener("click", function() {

    addWishlistProductToBag(product);

    this.textContent = "Added ✓";

    setTimeout(() => {
        this.textContent = "Add to Bag";
    }, 1500);

});


    // Save the cart first
    localStorage.setItem(
        "aurenCart",
        JSON.stringify(currentCart)
    );

    wishlistCart = currentCart;

    // Show feedback immediately
    this.textContent = "Added ✓";

    // Update bag count
    updateWishlistCartCount();

    // Refresh drawer only if it exists
    if (wishlistCartItems && wishlistCartDrawer) {
        renderWishlistCart();
    }

    setTimeout(() => {
        this.textContent = "Add to Bag";
    }, 1500);

});

        

    // Save the updated shopping bag
    localStorage.setItem(
        "aurenCart",
        JSON.stringify(currentCart)
    );

    // Update the page's cart data
    wishlistCart = currentCart;

    updateWishlistCartCount();
    renderWishlistCart();

    // Give visible feedback
    this.textContent = "Added ✓";

    setTimeout(() => {
        this.textContent = "Add to Bag";
    }, 1500);

});


        const removeButton = document.createElement("button");
        removeButton.className = "wishlist-remove-btn";
        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", function() {

            wishlist = wishlist.filter(id => {
                return String(id) !== product.id;
            });

            saveWishlist();
            renderWishlist();

        });

        actions.append(addButton, removeButton);

        card.append(
            link,
            category,
            name,
            price,
            actions
        );

        wishlistGrid.appendChild(card);

    });

}

renderWishlist();


/* =================================
   ADD WISHLIST PRODUCT TO BAG
================================= */

function addWishlistProductToBag(product) {

    const existingProduct = wishlistCart.find(item => {
        return String(item.id) === product.id;
    });

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        wishlistCart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });

    }

    saveWishlistCart();

    updateWishlistCartCount();
    renderWishlistCart();

}


/* =================================
   SHOPPING BAG COUNT
================================= */

const wishlistCartCount = document.getElementById(
    "wishlistCartCount"
);

function updateWishlistCartCount() {
    const total = wishlistCart.reduce((sum, item) => sum + item.quantity, 0);

    if (wishlistCartCount) {
        wishlistCartCount.textContent = total;
    }
}

updateWishlistCartCount();


/* =================================
   WISHLIST PAGE CART DRAWER
================================= */

const wishlistCartButton = document.getElementById(
    "wishlistCartBtn"
);

const wishlistCartDrawer = document.getElementById("cartDrawer");
const wishlistCartOverlay = document.getElementById("cartOverlay");
const wishlistCartClose = document.getElementById("cartClose");

const wishlistCartItems = document.getElementById("cartItems");
const wishlistCartEmpty = document.getElementById("cartEmpty");
const wishlistCartFooter = document.getElementById("cartFooter");
const wishlistCartSubtotal = document.getElementById("cartSubtotal");

const wishlistContinueShopping = document.getElementById(
    "continueShopping"
);

const wishlistKeepShopping = document.getElementById(
    "keepShopping"
);

const wishlistCheckoutButton = document.getElementById("checkoutBtn");


function openWishlistCart() {

    renderWishlistCart();

    wishlistCartDrawer.classList.add("active");
    wishlistCartOverlay.classList.add("active");

    document.body.style.overflow = "hidden";

}

function closeWishlistCart() {

    wishlistCartDrawer.classList.remove("active");
    wishlistCartOverlay.classList.remove("active");

    document.body.style.overflow = "";

}

wishlistCartButton.addEventListener("click", openWishlistCart);

wishlistCartClose.addEventListener("click", closeWishlistCart);

wishlistCartOverlay.addEventListener("click", closeWishlistCart);

wishlistContinueShopping.addEventListener(
    "click",
    closeWishlistCart
);

wishlistKeepShopping.addEventListener(
    "click",
    closeWishlistCart
);

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeWishlistCart();
    }

});


/* =================================
   RENDER SHOPPING BAG
================================= */

function renderWishlistCart() {

    wishlistCart = JSON.parse(
        localStorage.getItem("aurenCart")
    ) || [];

    wishlistCartItems.innerHTML = "";

    if (wishlistCart.length === 0) {

        wishlistCartEmpty.classList.remove("hidden");
        wishlistCartFooter.classList.add("hidden");

    } else {

        wishlistCartEmpty.classList.add("hidden");
        wishlistCartFooter.classList.remove("hidden");

    }

    let subtotal = 0;

    wishlistCart.forEach(product => {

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
        price.textContent = formatWishlistPrice(product.price);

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

        quantityControl.append(
            decrease,
            quantity,
            increase
        );

        const remove = document.createElement("button");
        remove.className = "remove-item";
        remove.textContent = "Remove";
        remove.dataset.action = "remove";
        remove.dataset.id = product.id;

        actions.append(quantityControl, remove);

        info.append(name, price, actions);

        item.append(image, info);

        wishlistCartItems.appendChild(item);

    });

    wishlistCartSubtotal.textContent =
        formatWishlistPrice(subtotal);

    updateWishlistCartCount();

}


/* =================================
   BAG QUANTITY AND REMOVE CONTROLS
================================= */

wishlistCartItems.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button) return;

    const productId = button.dataset.id;
    const action = button.dataset.action;

    const product = wishlistCart.find(item => {
        return String(item.id) === String(productId);
    });

    if (!product) return;

    if (action === "increase") {

        product.quantity++;

    } else if (action === "decrease") {

        product.quantity--;

        if (product.quantity <= 0) {

            wishlistCart = wishlistCart.filter(item => {
                return String(item.id) !== String(productId);
            });

        }

    } else if (action === "remove") {

        wishlistCart = wishlistCart.filter(item => {
            return String(item.id) !== String(productId);
        });

    }

    saveWishlistCart();
    renderWishlistCart();

});


/* =================================
   CHECKOUT
================================= */

wishlistCheckoutButton.addEventListener("click", function() {

    if (wishlistCart.length === 0) return;

    window.location.href = "checkout.html";

});


// Initial cart display
renderWishlistCart();


