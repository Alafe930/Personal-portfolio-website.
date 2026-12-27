
// =====================================
// VÉRA RESTAURANT - GLOBAL JAVASCRIPT
// =====================================

const menuToggle = document.getElementById("menuToggle");
const menuClose = document.getElementById("menuClose");
const mobileMenu = document.getElementById("mobileMenu");

const mobileLinks = document.querySelectorAll(
    ".mobile-nav-links a"
);

const header = document.getElementById("header");


// OPEN MOBILE MENU
function openMobileMenu() {

    mobileMenu.classList.add("active");

    document.body.classList.add("menu-open");

    menuToggle.setAttribute("aria-expanded", "true");

}


// CLOSE MOBILE MENU
function closeMobileMenu() {

    mobileMenu.classList.remove("active");

    document.body.classList.remove("menu-open");

    menuToggle.setAttribute("aria-expanded", "false");

}


// MENU BUTTON EVENTS
if (menuToggle && menuClose && mobileMenu) {

    menuToggle.addEventListener("click", openMobileMenu);

    menuClose.addEventListener("click", closeMobileMenu);

}


// CLOSE MENU AFTER CLICKING A LINK
mobileLinks.forEach(function(link) {

    link.addEventListener("click", closeMobileMenu);

});


// CLOSE MENU WITH ESCAPE KEY
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeMobileMenu();
    }

});


// HEADER SCROLL EFFECT
window.addEventListener("scroll", function() {

    if (!header) return;

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});


