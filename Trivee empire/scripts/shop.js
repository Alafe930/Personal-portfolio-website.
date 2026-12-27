
/* =========================================
   TRIVEE EMPIRE — SHOP FILTER SYSTEM
========================================= */

// Get all filter buttons
const filterButtons = document.querySelectorAll(".filter-btn");

// Get all product cards
const productCards = document.querySelectorAll(".shop-card");


// Loop through every filter button
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Get the selected category
        const selectedCategory = button.dataset.filter;


        // Remove active class from all buttons
        filterButtons.forEach(filter => {
            filter.classList.remove("active");
        });


        // Add active class to the clicked button
        button.classList.add("active");


        // Check every product card
        productCards.forEach(card => {

            // Get the product category
            const productCategory = card.dataset.category;


            // Show all products if "all" is selected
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


