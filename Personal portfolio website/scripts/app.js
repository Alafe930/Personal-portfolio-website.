

// BACK TO TOP FUNCTIONALITY

const backToTop = document.getElementById("back-to-top");

// Show button when user scrolls down

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }

});

// Scroll to top when button is clicked

backToTop.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});




// CONTACT FORM FUNCTIONALITY

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get visitor information

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    // Prepare email content

    const emailBody =
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message;

    // Open the visitor's email application

    const mailLink =
        "mailto:YOUR_EMAIL@example.com" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(emailBody);

    window.location.href = mailLink;

});





// SCROLL REVEAL

const revealElements = document.querySelectorAll(
    ".section-heading, .about-text, .about-card, .skill-card, .project-card, .service-card, .contact-info, .contact-form"
);

const revealObserver = new IntersectionObserver(
    function(entries, observer) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.15
    }
);

revealElements.forEach(function(element) {

    element.classList.add("reveal");

    revealObserver.observe(element);

});



// ACTIVE NAVIGATION LINK

const pageSections = document.querySelectorAll(
    "main section[id]"
);

const navigationLinks = document.querySelectorAll(
    "header nav a"
);

const sectionObserver = new IntersectionObserver(
    function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                navigationLinks.forEach(function(link) {

                    link.classList.remove("current");

                    if (
                        link.getAttribute("href") ===
                        "#" + entry.target.id
                    ) {
                        link.classList.add("current");
                    }

                });

            }

        });

    },
    {
        rootMargin: "-35% 0px -55% 0px"
    }
);

pageSections.forEach(function(section) {
    sectionObserver.observe(section);
});
