
/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navMenu.classList.toggle("open");

        menuToggle.classList.toggle("active", isOpen);

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });


    // Close menu when a navigation link is clicked

    const navLinks = navMenu.querySelectorAll("a");

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("open");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");

        });

    });


    // Close menu when clicking outside

    document.addEventListener("click", (event) => {

        const clickedInsideMenu = navMenu.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {

            navMenu.classList.remove("open");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");

        }

    });


    // Close menu when Escape is pressed

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            navMenu.classList.remove("open");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");

        }

    });

}


/* =========================================
   AUTOMATIC FOOTER YEAR
========================================= */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}




// =====================================
// FLOATING BACK TO TOP BUTTON
// =====================================

const floatingTop = document.getElementById("floatingTop");

if (floatingTop) {

    // Show button after scrolling
    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {
            floatingTop.classList.add("show");
        } else {
            floatingTop.classList.remove("show");
        }

    });

    // Scroll to page top
    floatingTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// =================================
// HOMEPAGE SECTION NAVIGATION
// =================================

const aboutSection = document.getElementById("about");
const servicesSection = document.getElementById("services");

const aboutLink = document.querySelector('.nav-link[href="#about"]');
const servicesLink = document.querySelector('.nav-link[href="#services"]');
const homeLink = document.querySelector('.nav-link[href="index.html"]');

if (aboutSection && servicesSection) {

    const sectionObserver = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                aboutLink?.classList.remove("active");
                servicesLink?.classList.remove("active");
                homeLink?.classList.remove("active");

                if (entry.target.id === "about") {
                    aboutLink?.classList.add("active");
                }

                if (entry.target.id === "services") {
                    servicesLink?.classList.add("active");
                }
            }

        });

    }, {
        threshold: 0.35
    });

    sectionObserver.observe(aboutSection);
    sectionObserver.observe(servicesSection);
}