
/* =================================
   VÉRA GALLERY SYSTEM
================================= */

// GET GALLERY ELEMENTS

const veraGalleryItems = document.querySelectorAll(".gallery-item");

const veraGalleryFilters = document.querySelectorAll(".gallery-filter");

const veraLightbox = document.getElementById("galleryLightbox");

const veraLightboxImage = document.getElementById("lightboxImage");

const veraLightboxCaption = document.getElementById("lightboxCaption");

const veraLightboxClose = document.getElementById("lightboxClose");

const veraLightboxNext = document.getElementById("lightboxNext");

const veraLightboxPrev = document.getElementById("lightboxPrev");


// CURRENT IMAGE

let veraCurrentImageIndex = 0;


// GET VISIBLE IMAGES

function getVisibleGalleryItems() {

    return Array.from(veraGalleryItems).filter(function(item) {
        return !item.hidden;
    });

}


// =================================
// FILTER GALLERY
// =================================

veraGalleryFilters.forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedCategory = button.dataset.filter;


        // UPDATE ACTIVE FILTER

        veraGalleryFilters.forEach(function(filter) {
            filter.classList.remove("active");
        });

        button.classList.add("active");


        // FILTER IMAGES

        veraGalleryItems.forEach(function(item) {

            const category = item.dataset.category;

            if (
                selectedCategory === "all" ||
                category === selectedCategory
            ) {

                item.hidden = false;

            } else {

                item.hidden = true;

            }

        });

    });

});


// =================================
// OPEN LIGHTBOX
// =================================

function openVeraLightbox(index) {

    const visibleItems = getVisibleGalleryItems();

    if (!visibleItems.length) return;

    veraCurrentImageIndex =
        (index + visibleItems.length) % visibleItems.length;

    const selectedItem = visibleItems[veraCurrentImageIndex];

    const thumbnail = selectedItem.querySelector("img");

    const fullImage = selectedItem.dataset.full;

    veraLightboxImage.src = fullImage || thumbnail.src;

    veraLightboxImage.alt = thumbnail.alt;

    veraLightboxCaption.textContent = thumbnail.alt;

    veraLightbox.classList.add("active");

    veraLightbox.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    veraLightboxClose.focus();

}


// OPEN IMAGE WHEN CLICKED

veraGalleryItems.forEach(function(item) {

    item.addEventListener("click", function() {

        const visibleItems = getVisibleGalleryItems();

        const index = visibleItems.indexOf(item);

        openVeraLightbox(index);

    });

});


// =================================
// CLOSE LIGHTBOX
// =================================

function closeVeraLightbox() {

    veraLightbox.classList.remove("active");

    veraLightbox.setAttribute("aria-hidden", "true");

    veraLightboxImage.removeAttribute("src");

    document.body.style.overflow = "";

}


// CLOSE BUTTON

veraLightboxClose.addEventListener(
    "click",
    closeVeraLightbox
);


// CLOSE WHEN BACKGROUND IS CLICKED

veraLightbox.addEventListener("click", function(event) {

    if (event.target === veraLightbox) {
        closeVeraLightbox();
    }

});


// =================================
// NEXT AND PREVIOUS IMAGES
// =================================

function showNextVeraImage() {

    const visibleItems = getVisibleGalleryItems();

    openVeraLightbox(veraCurrentImageIndex + 1);

}


function showPreviousVeraImage() {

    const visibleItems = getVisibleGalleryItems();

    openVeraLightbox(veraCurrentImageIndex - 1);

}


veraLightboxNext.addEventListener(
    "click",
    showNextVeraImage
);


veraLightboxPrev.addEventListener(
    "click",
    showPreviousVeraImage
);


// =================================
// KEYBOARD CONTROLS
// =================================

document.addEventListener("keydown", function(event) {

    if (!veraLightbox.classList.contains("active")) return;

    if (event.key === "Escape") {
        closeVeraLightbox();
    }

    if (event.key === "ArrowRight") {
        showNextVeraImage();
    }

    if (event.key === "ArrowLeft") {
        showPreviousVeraImage();
    }

});


