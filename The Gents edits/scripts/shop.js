/* =========================================
   THE GENT'S EDIT
   SHOP FILTERING AND SEARCH
========================================= */


// Get shop elements
const shopSearchInput =
    document.getElementById("productSearch");

const shopCategoryFilter =
    document.getElementById("categoryFilter");

const shopSortSelect =
    document.getElementById("sortProducts");

const shopProductGrid =
    document.getElementById("shopProductGrid");

const shopProductCount =
    document.getElementById("productCount");

const shopNoProducts =
    document.getElementById("noProducts");

const shopResetButton =
    document.getElementById("resetFilters");


// Get all products
const shopProducts = Array.from(
    document.querySelectorAll(".shop-product")
);


// Filter and sort products
function updateShopProducts() {

    const searchTerm =
        shopSearchInput.value.toLowerCase().trim();

    const selectedCategory =
        shopCategoryFilter.value;

    const sortValue =
        shopSortSelect.value;


    // Filter products
    let visibleProducts = shopProducts.filter(function(product) {

        const productName =
            product.dataset.name.toLowerCase();

        const productCategory =
            product.dataset.category;

        const matchesSearch =
            productName.includes(searchTerm);

        const matchesCategory =
            selectedCategory === "all" ||
            productCategory === selectedCategory;

        return matchesSearch && matchesCategory;

    });


    // Sort products
    if (sortValue === "low-high") {

        visibleProducts.sort(function(a, b) {
            return Number(a.dataset.price) -
                   Number(b.dataset.price);
        });

    }


    if (sortValue === "high-low") {

        visibleProducts.sort(function(a, b) {
            return Number(b.dataset.price) -
                   Number(a.dataset.price);
        });

    }


    if (sortValue === "name") {

        visibleProducts.sort(function(a, b) {

            return a.dataset.name.localeCompare(
                b.dataset.name
            );

        });

    }


    // Hide all products first
    shopProducts.forEach(function(product) {
        product.style.display = "none";
    });


    // Show matching products in the correct order
    visibleProducts.forEach(function(product) {

        product.style.display = "";

        shopProductGrid.appendChild(product);

    });


    // Update product count
    shopProductCount.textContent =
        visibleProducts.length +
        (visibleProducts.length === 1 ? " product" : " products");


    // Show or hide empty message
    if (visibleProducts.length === 0) {

        shopNoProducts.hidden = false;

    } else {

        shopNoProducts.hidden = true;

    }

}


// Search as customer types
shopSearchInput.addEventListener(
    "input",
    updateShopProducts
);


// Filter by category
shopCategoryFilter.addEventListener(
    "change",
    updateShopProducts
);


// Sort products
shopSortSelect.addEventListener(
    "change",
    updateShopProducts
);


// Reset filters
shopResetButton.addEventListener("click", function() {

    shopSearchInput.value = "";
    shopCategoryFilter.value = "all";
    shopSortSelect.value = "default";

    updateShopProducts();

});


// Initial product count
updateShopProducts();

