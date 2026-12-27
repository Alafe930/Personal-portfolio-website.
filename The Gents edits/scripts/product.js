/* =========================================
   THE GENT'S EDIT
   PRODUCT DETAILS FUNCTIONALITY
========================================= */


// Product catalogue
const detailProducts = [

    {
        id: "product-1",
        name: "Signature Essence",
        category: "FRAGRANCES",
        price: 28500,
        rating: "4.9",
        badge: "BESTSELLER",
        image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800",
        description: "Make a lasting impression with Signature Essence. A refined fragrance selection for the modern gentleman, designed to complement your everyday style."
    },

    {
        id: "product-2",
        name: "Daily Skin Ritual",
        category: "SKINCARE",
        price: 18000,
        rating: "4.8",
        badge: "NEW ARRIVAL",
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800",
        description: "Build a simple and refreshing skincare routine with Daily Skin Ritual. An everyday essential for keeping your grooming routine consistent."
    },

    {
        id: "product-3",
        name: "Beard Care Essential",
        category: "BEARD & HAIR",
        price: 12500,
        rating: "4.7",
        badge: "",
        image: "https://images.unsplash.com/photo-1621607512214-68297480165e?w=800",
        description: "Give your grooming routine the attention it deserves. Beard Care Essential is a practical addition to your daily beard-care collection."
    },

    {
        id: "product-4",
        name: "Everyday Comfort Pack",
        category: "EVERYDAY ESSENTIALS",
        price: 15000,
        rating: "4.9",
        badge: "POPULAR",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800",
        description: "Everyday comfort starts with the right essentials. This carefully selected pack is designed to support your daily lifestyle."
    },

    {
        id: "product-5",
        name: "Noir Oud",
        category: "FRAGRANCES",
        price: 35000,
        rating: "4.8",
        badge: "",
        image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800",
        description: "Discover Noir Oud, a fragrance selection for men who appreciate a confident and distinctive personal style."
    },

    {
        id: "product-6",
        name: "Gentleman's Face Wash",
        category: "SKINCARE",
        price: 9500,
        rating: "4.7",
        badge: "",
        image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=800",
        description: "Keep your daily grooming routine simple with Gentleman's Face Wash, an everyday skincare essential."
    },

    {
        id: "product-7",
        name: "The Beard Tonic",
        category: "BEARD & HAIR",
        price: 11000,
        rating: "4.8",
        badge: "",
        image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800",
        description: "Add another essential to your beard-care routine with The Beard Tonic, selected for the modern gentleman."
    },

    {
        id: "product-8",
        name: "Daily Grooming Kit",
        category: "EVERYDAY ESSENTIALS",
        price: 22000,
        rating: "4.9",
        badge: "EDITOR'S PICK",
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800",
        description: "Bring your everyday grooming essentials together with the Daily Grooming Kit. A convenient addition to your personal-care routine."
    }

];


// Format prices
function formatDetailPrice(amount) {

    return "₦" + amount.toLocaleString("en-NG");

}


// Read product ID from the URL
const detailParams = new URLSearchParams(window.location.search);

const selectedProductId = detailParams.get("id");


// Find the selected product
const selectedProduct = detailProducts.find(function(product) {

    return product.id === selectedProductId;

});


// Page elements
const detailImage = document.getElementById("detailImage");
const detailBadge = document.getElementById("detailBadge");
const detailName = document.getElementById("detailName");
const detailCategory = document.getElementById("detailCategory");
const detailRating = document.getElementById("detailRating");
const detailPrice = document.getElementById("detailPrice");
const detailDescription = document.getElementById("detailDescription");
const detailQuantity = document.getElementById("detailQuantity");
const detailAddToCart = document.getElementById("detailAddToCart");
const breadcrumbProduct = document.getElementById("breadcrumbProduct");


// Starting quantity
let selectedQuantity = 1;


// Load product details
function loadProductDetails() {

    if (!selectedProduct) {

        document.querySelector(".product-detail-layout").innerHTML = `
            <div class="empty-cart">
                <h3>Product not found</h3>
                <p>Sorry, this product could not be found.</p>
                <a href="shop.html" class="btn btn-primary">
                    RETURN TO SHOP
                </a>
            </div>
        `;

        document.querySelector(".related-products").hidden = true;

        return;

    }


    detailImage.src = selectedProduct.image;
    detailImage.alt = selectedProduct.name;

    detailName.textContent = selectedProduct.name;
    detailCategory.textContent = selectedProduct.category;
    detailRating.textContent = selectedProduct.rating;
    detailPrice.textContent = formatDetailPrice(selectedProduct.price);
    detailDescription.textContent = selectedProduct.description;

    breadcrumbProduct.textContent = selectedProduct.name;


    if (selectedProduct.badge) {

        detailBadge.textContent = selectedProduct.badge;
        detailBadge.hidden = false;

    } else {

        detailBadge.hidden = true;

    }


    document.title =
        selectedProduct.name + " | The Gent's Edit";


    displayRelatedProducts();

}


// Increase quantity
document.getElementById("quantityPlus").addEventListener(
    "click",
    function() {

        selectedQuantity++;

        detailQuantity.textContent = selectedQuantity;

    }
);


// Decrease quantity
document.getElementById("quantityMinus").addEventListener(
    "click",
    function() {

        if (selectedQuantity > 1) {

            selectedQuantity--;

            detailQuantity.textContent = selectedQuantity;

        }

    }
);


// Add selected product to cart
detailAddToCart.addEventListener("click", function() {

    if (!selectedProduct) return;


    let savedCart = JSON.parse(
        localStorage.getItem("gentsEditCart")
    ) || [];


    const existingProduct = savedCart.find(function(item) {

        return item.id === selectedProduct.id;

    });


    if (existingProduct) {

        existingProduct.quantity += selectedQuantity;

    } else {

        savedCart.push({

            id: selectedProduct.id,
            name: selectedProduct.name,
            price: selectedProduct.price,
            quantity: selectedQuantity

        });

    }


    localStorage.setItem(
        "gentsEditCart",
        JSON.stringify(savedCart)
    );


    // Update header counter
    const currentCartCount = document.getElementById("cartCount");

    if (currentCartCount) {

        const totalQuantity = savedCart.reduce(
            function(total, item) {
                return total + item.quantity;
            },
            0
        );

        currentCartCount.textContent = totalQuantity;

    }


    // Show confirmation
    if (typeof showGentCartMessage === "function") {

        showGentCartMessage(
            selectedProduct.name + " added to your bag."
        );

    } else {

        alert(selectedProduct.name + " added to your bag.");

    }


    // Reset selected quantity
    selectedQuantity = 1;
    detailQuantity.textContent = selectedQuantity;

});


// Display related products
function displayRelatedProducts() {

    const relatedContainer =
        document.getElementById("relatedProducts");


    const related = detailProducts
        .filter(function(product) {

            return product.id !== selectedProduct.id;

        })
        .slice(0, 4);


    relatedContainer.innerHTML = related.map(function(product) {

        return `
            <article class="related-product-card">

                <a href="product.html?id=${product.id}">
                    <img src="${product.image}"
                         alt="${product.name}"
                         loading="lazy">
                </a>

                <div class="related-product-info">

                    <h3>${product.name}</h3>

                    <p>${formatDetailPrice(product.price)}</p>

                    <a href="product.html?id=${product.id}">
                        VIEW DETAILS
                    </a>

                </div>

            </article>
        `;

    }).join("");

}


// Load the page
loadProductDetails();

