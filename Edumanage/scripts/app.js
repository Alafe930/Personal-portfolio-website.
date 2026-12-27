
/* =====================================
   EDUMANAGE
   MAIN JAVASCRIPT
===================================== */


/* 1. MOBILE NAVIGATION */

const menuToggle = document.getElementById("menu-toggle");

const mainNav = document.getElementById("main-nav");


/* OPEN AND CLOSE MENU */

menuToggle.addEventListener("click", function() {

    mainNav.classList.toggle("show-menu");


    /* CHECK IF MENU IS OPEN */

    if (mainNav.classList.contains("show-menu")) {

        menuToggle.textContent = "✕";

        menuToggle.setAttribute(
            "aria-label",
            "Close navigation menu"
        );

        menuToggle.setAttribute(
            "aria-expanded",
            "true"
        );

    } else {

        menuToggle.textContent = "☰";

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    }

});


/* 2. CLOSE MENU AFTER CLICKING A LINK */

const navLinks = mainNav.querySelectorAll("a");

for (let i = 0; i < navLinks.length; i++) {

    navLinks[i].addEventListener("click", function() {

        mainNav.classList.remove("show-menu");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    });

}


/* 3. AUTOMATIC FOOTER YEAR */

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}
