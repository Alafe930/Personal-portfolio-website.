/* =================================
   AUREN PRODUCT DETAILS
================================= */

const products = [
    {
        id: "1",
        name: "Daily Facial Cleanser",
        category: "Skincare",
        categoryKey: "skincare",
        price: 18500,
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700",
        description: "A refreshing daily cleanser designed to remove everyday dirt and excess oil while leaving your skin feeling clean and comfortable.",
        longDescription: "A good grooming routine begins with clean skin. AUREN Daily Facial Cleanser is presented as an everyday essential for a simple and refreshing skincare ritual. Use it as part of your morning or evening routine."
    },
    {
        id: "2",
        name: "Signature Eau de Parfum",
        category: "Fragrance",
        categoryKey: "fragrance",
        price: 35000,
        image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=700",
        description: "A refined fragrance concept for the modern man. Designed to complement your presence from everyday occasions to special moments.",
        longDescription: "Fragrance is an expression of personal style. AUREN Signature Eau de Parfum represents a confident, considered approach to everyday grooming and personal presentation."
    },
    {
        id: "3",
        name: "Premium Beard Oil",
        category: "Beard Care",
        categoryKey: "beard",
        price: 15000,
        image: "https://images.unsplash.com/photo-1621607512214-68297480165e?w=700",
        description: "An everyday beard-care essential designed to help keep facial hair looking neat, soft and well-groomed.",
        longDescription: "A well-maintained beard requires consistent attention. Make beard care part of your daily grooming ritual with this AUREN beard-care essential."
    },
    {
        id: "4",
        name: "Daily Body Essentials",
        category: "Body Care",
        categoryKey: "body",
        price: 22000,
        image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=700",
        description: "A convenient body-care selection for maintaining a fresh and comfortable everyday routine.",
        longDescription: "Your grooming routine should extend beyond your face. Daily Body Essentials is presented as a practical addition to a complete personal-care routine."
    },
    {
        id: "5",
        name: "Hydrating Face Moisturiser",
        category: "Skincare",
        categoryKey: "skincare",
        price: 24000,
        image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=700",
        description: "A skincare essential designed to support a comfortable, hydrated-feeling complexion.",
        longDescription: "Moisturising is an important part of a balanced skincare routine. Add this AUREN skincare selection to your daily morning or evening ritual."
    },
    {
        id: "6",
        name: "Midnight Oud Cologne",
        category: "Fragrance",
        categoryKey: "fragrance",
        price: 42000,
        image: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=700",
        description: "A bold fragrance concept for those who appreciate a distinctive and sophisticated personal style.",
        longDescription: "A fragrance can become part of your signature. Midnight Oud Cologne represents a more expressive addition to the AUREN fragrance collection."
    },
    {
        id: "7",
        name: "Beard Grooming Kit",
        category: "Beard Care",
        categoryKey: "beard",
        price: 28000,
        image: "https://images.unsplash.com/photo-1621607512022-6aecc4fed814?w=700",
        description: "A curated grooming kit concept for keeping your beard-care routine organised and consistent.",
        longDescription: "Consistency makes a difference in personal grooming. This AUREN beard-care selection is designed around the idea of making everyday maintenance simple."
    },
    {
        id: "8",
        name: "Nourishing Body Lotion",
        category: "Body Care",
        categoryKey: "body",
        price: 19500,
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700",
        description: "An everyday body-care product concept for a smooth and comfortable-feeling skin routine.",
        longDescription: "Give your body-care routine the same attention as your facial skincare. This AUREN selection completes a considered everyday grooming ritual."
    }
];

/* GET SELECTED PRODUCT */

const urlParameters = new URLSearchParams(window.location.search);
const productId = urlParameters.get("id");

const selectedProduct = products.find(product => {
    return product.id === productId;
});

/* FORMAT PRICE */

function formatProductPrice(amount) {
    return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 0
    }).format(amount);
}

/* DISPLAY PRODUCT */

if (!selectedProduct) {

    document.querySelector(".product-detail-layout").innerHTML = `
        <div class="product-not-found">
            <h2>Product Not Found</h2>
            <p>Sorry, we couldn't find the product you requested.</p>
            <a href="shop.html">Return to Shop</a>
        </div>
    `;

    document.querySelector(".product-story").classList.add("hidden");
    document.querySelector(".related-products").classList.add("hidden");

} else {

    document.title = selectedProduct.name + " | AUREN";

    document.getElementById("detailImage").src = selectedProduct.image;
    document.getElementById("detailImage").alt = selectedProduct.name;

    document.getElementById("detailName").textContent = selectedProduct.name;

    document.getElementById("detailCategory").textContent =
        selectedProduct.category.toUpperCase();

    document.getElementById("detailCategoryName").textContent =
        selectedProduct.category;

    document.getElementById("detailPrice").textContent =
        formatProductPrice(selectedProduct.price);

    document.getElementById("detailDescription").textContent =
        selectedProduct.description;

    document.getElementById("detailLongDescription").textContent =
        selectedProduct.longDescription;

}

/* =================================
   QUANTITY CONTROLS
================================= */

let quantity = 1;

const quantityDisplay = document.getElementById("detailQuantity");
const quantityDecrease = document.getElementById("quantityDecrease");
const quantityIncrease = document.getElementById("quantityIncrease");

quantityDecrease.addEventListener("click", function() {

    if (quantity > 1) {
        quantity--;
        quantityDisplay.textContent = quantity;
    }

});

quantityIncrease.addEventListener("click", function() {

    quantity++;
    quantityDisplay.textContent = quantity;

});

/* =================================
   SHOPPING BAG
================================= */

let detailCart = JSON.parse(localStorage.getItem("aurenCart")) || [];

const detailCartCount = document.getElementById("detailCartCount");
const detailAddToBag = document.getElementById("detailAddToBag");
const detailMessage = document.getElementById("detailMessage");

function updateDetailCartCount() {

    const total = detailCart.reduce((sum, item) => {
        return sum + item.quantity;
    }, 0);

    detailCartCount.textContent = total;

}

updateDetailCartCount();

if (selectedProduct) {

    detailAddToBag.addEventListener("click", function() {

        const existingProduct = detailCart.find(item => {
            return item.id === selectedProduct.id;
        });

        if (existingProduct) {

            existingProduct.quantity += quantity;

        } else {

            detailCart.push({
                id: selectedProduct.id,
                name: selectedProduct.name,
                price: selectedProduct.price,
                image: selectedProduct.image,
                quantity: quantity
            });

        }

        localStorage.setItem("aurenCart", JSON.stringify(detailCart));

        updateDetailCartCount();

        detailMessage.textContent =
            quantity + " × " + selectedProduct.name + " added to your bag.";

        quantity = 1;
        quantityDisplay.textContent = quantity;

    });

}

/* =================================
   RELATED PRODUCTS
================================= */

const relatedProductGrid = document.getElementById("relatedProductGrid");

if (selectedProduct) {

    const relatedProducts = products
        .filter(product => {
            return product.categoryKey === selectedProduct.categoryKey &&
                   product.id !== selectedProduct.id;
        })
        .slice(0, 3);

    // If the category has fewer than three products,
    // fill the remaining spaces with other products.
    if (relatedProducts.length < 3) {

        const additionalProducts = products.filter(product => {
            return product.id !== selectedProduct.id &&
                   !relatedProducts.some(item => item.id === product.id);
        });

        relatedProducts.push(
            ...additionalProducts.slice(0, 3 - relatedProducts.length)
        );

    }

    relatedProducts.forEach(product => {

        const card = document.createElement("article");
        card.className = "related-product-card";

        const link = document.createElement("a");
        link.href = "product.html?id=" + product.id;

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;

        const category = document.createElement("p");
        category.textContent = product.category.toUpperCase();

        const name = document.createElement("h3");
        name.textContent = product.name;

        const price = document.createElement("strong");
        price.textContent = formatProductPrice(product.price);

        link.appendChild(image);

        card.appendChild(link);
        card.appendChild(category);
        card.appendChild(name);
        card.appendChild(price);

        relatedProductGrid.appendChild(card);

    });

}


/* =================================
   PRODUCT PAGE CART DRAWER
================================= */

const detailBagButton = document.getElementById("detailCartBtn");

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

function formatDetailPrice(amount) {
    return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 0
    }).format(amount);
}

function openDetailCart() {
    cartDrawer.classList.add("active");
    cartOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeDetailCart() {
    cartDrawer.classList.remove("active");
    cartOverlay.classList.remove("active");
    document.body.style.overflow = "";
}

detailBagButton.addEventListener("click", openDetailCart);
cartClose.addEventListener("click", closeDetailCart);
cartOverlay.addEventListener("click", closeDetailCart);
continueShopping.addEventListener("click", closeDetailCart);
keepShopping.addEventListener("click", closeDetailCart);

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeDetailCart();
    }
});

function renderDetailCart() {

    detailCart = JSON.parse(localStorage.getItem("aurenCart")) || [];

    cartItems.innerHTML = "";

    if (detailCart.length === 0) {
        cartEmpty.classList.remove("hidden");
        cartFooter.classList.add("hidden");
    } else {
        cartEmpty.classList.add("hidden");
        cartFooter.classList.remove("hidden");
    }

    let subtotal = 0;

    detailCart.forEach(product => {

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
        price.textContent = formatDetailPrice(product.price);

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

    cartSubtotal.textContent = formatDetailPrice(subtotal);

    updateDetailCartCount();
}

cartItems.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button) return;

    const productId = button.dataset.id;
    const action = button.dataset.action;

    const product = detailCart.find(item => item.id === productId);

    if (!product) return;

    if (action === "increase") {
        product.quantity++;
    } else if (action === "decrease") {
        product.quantity--;

        if (product.quantity <= 0) {
            detailCart = detailCart.filter(item => item.id !== productId);
        }
    } else if (action === "remove") {
        detailCart = detailCart.filter(item => item.id !== productId);
    }

    localStorage.setItem("aurenCart", JSON.stringify(detailCart));

    renderDetailCart();

});

checkoutBtn.addEventListener("click", function() {

    if (detailCart.length === 0) return;

    window.location.href = "checkout.html";

});

renderDetailCart();

