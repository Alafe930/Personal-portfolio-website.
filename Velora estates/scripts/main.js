
/* =========================================
   VELORA ESTATES
   MAIN JAVASCRIPT
========================================= */


/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");


if (menuToggle && navMenu) {

    // OPEN AND CLOSE MENU

    menuToggle.addEventListener("click", () => {

        const isOpen = navMenu.classList.toggle("active");

        menuToggle.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });


    // CLOSE MENU AFTER CLICKING A LINK

    const navLinks = navMenu.querySelectorAll("a");

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("active");

            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute("aria-label", "Open navigation");

        });

    });


    // CLOSE MENU WITH ESCAPE KEY

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            navMenu.classList.remove("active");

            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute("aria-label", "Open navigation");

        }

    });

}



/* =========================================
   PROPERTY SEARCH
========================================= */

const propertySearch = document.getElementById("propertySearch");


if (propertySearch) {

    propertySearch.addEventListener("submit", event => {

        event.preventDefault();


        // GET SELECTED VALUES

        const location = document.getElementById("location").value;

        const propertyType = document.getElementById("propertyType").value;

        const purpose = document.getElementById("purpose").value;


        // CREATE SEARCH PARAMETERS

        const searchParams = new URLSearchParams();

        if (location) {
            searchParams.set("location", location);
        }

        if (propertyType) {
            searchParams.set("type", propertyType);
        }

        if (purpose) {
            searchParams.set("purpose", purpose);
        }


        // REDIRECT TO PROPERTIES PAGE

        const queryString = searchParams.toString();

        window.location.href = queryString
            ? `properties.html?${queryString}`
            : "properties.html";

    });

}


