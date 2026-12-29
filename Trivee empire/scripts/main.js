
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", () => {

        const isOpen = mainNav.classList.toggle("show");

        menuToggle.innerHTML = isOpen
            ? '<i class="fas fa-xmark"></i>'
            : '<i class="fas fa-bars"></i>';

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });

}


// UPDATE COPYRIGHT YEAR

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}




/* =================================
   COLLECTION CATEGORY FILTERS
================================= */

const filterButtons = document.querySelectorAll(".filter-button");
const collectionItems = document.querySelectorAll(".collection-item");

if (filterButtons.length && collectionItems.length) {

    filterButtons.forEach((button) => {

        button.addEventListener("click", () => {

            const selectedCategory = button.dataset.filter;

            // Update active button
            filterButtons.forEach((filter) => {
                filter.classList.remove("active");
            });

            button.classList.add("active");

            // Filter collection items
            collectionItems.forEach((item) => {

                const itemCategory = item.dataset.category;

                if (
                    selectedCategory === "all" ||
                    itemCategory === selectedCategory
                ) {
                    item.style.display = "block";
                } else {
                    item.style.display = "none";
                }

            });

        });

    });

}



/* =================================
   COLLECTION DETAIL MODAL
================================= */

const collectionModal = document.getElementById("collectionModal");
const modalClose = document.getElementById("modalClose");

const modalImage = document.getElementById("modalImage");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");

const collectionCards = document.querySelectorAll(".collection-item");

let previousFocusedElement = null;

if (collectionModal && modalClose && collectionCards.length) {

    // Open modal
    function openCollectionModal(card) {

        const image = card.querySelector(".collection-item-image img");
        const title = card.querySelector(".collection-item-info h3");
        const category = card.querySelector(".collection-item-info span");

        if (!image || !title || !category) return;

        previousFocusedElement = card;

        modalImage.src = image.src;
        modalImage.alt = image.alt;

        modalTitle.textContent = title.textContent;
        modalCategory.textContent = category.textContent;

        modalDescription.textContent =
            card.dataset.description || "Explore this beautiful fashion concept.";

        collectionModal.hidden = false;
        document.body.style.overflow = "hidden";

        modalClose.focus();
    }

    // Close modal
    function closeCollectionModal() {

        collectionModal.hidden = true;
        document.body.style.overflow = "";

        if (previousFocusedElement) {
            previousFocusedElement.focus();
        }
    }

    // Card click and keyboard support
    collectionCards.forEach((card) => {

        card.addEventListener("click", () => {
            openCollectionModal(card);
        });

        card.addEventListener("keydown", (event) => {

            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openCollectionModal(card);
            }

        });

    });

    // Close button
    modalClose.addEventListener("click", closeCollectionModal);

    // Close when clicking outside the modal content
    collectionModal.addEventListener("click", (event) => {

        if (event.target === collectionModal) {
            closeCollectionModal();
        }

    });

    // Close with Escape key
    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape" && !collectionModal.hidden) {
            closeCollectionModal();
        }

    });

}


/* =================================
   CONTACT FORM - WHATSAPP SUBMISSION
================================= */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

        // Get form values
        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const service = document.getElementById("service").value;
        const eventDate = document.getElementById("eventDate").value;
        const message = document.getElementById("message").value.trim();

        // Your business WhatsApp number
        const whatsappNumber = "2347063483091";

        // Create WhatsApp message
        const whatsappMessage = `
Hello Trivee Empire!

I would like to make a fashion enquiry.

CUSTOMER DETAILS

Name: ${fullName}
Email: ${email}
Phone: ${phone}

SERVICE DETAILS

Service Required: ${service}
Event Date: ${eventDate || "Not specified"}

DESIGN DESCRIPTION

${message}

I look forward to hearing from you.

Thank you!
        `;

        // Encode message for WhatsApp
        const encodedMessage = encodeURIComponent(whatsappMessage.trim());

        // Generate WhatsApp URL
        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

        // Open WhatsApp
        window.open(whatsappURL, "_blank");

    });

}
