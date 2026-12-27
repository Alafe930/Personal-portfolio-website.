
// =================================
// PRODUCT IMAGE GALLERY
// =================================

const mainProductImage = document.getElementById("mainProductImage");
const thumbnails = document.querySelectorAll(".thumbnail");

thumbnails.forEach(thumbnail => {
    thumbnail.addEventListener("click", () => {

        const newImage = thumbnail.dataset.image;

        // Change the main product image
        mainProductImage.src = newImage;

        // Update the image description
        const thumbnailImage = thumbnail.querySelector("img");

        if (thumbnailImage) {
            mainProductImage.alt = thumbnailImage.alt;
        }

        // Remove active class from all thumbnails
        thumbnails.forEach(item => {
            item.classList.remove("active");
        });

        // Highlight the selected thumbnail
        thumbnail.classList.add("active");

    });
});


// =================================
// WHATSAPP PRODUCT ENQUIRY
// =================================

const productEnquiry = document.getElementById("productEnquiry");
const productSize = document.getElementById("productSize");
const productColour = document.getElementById("productColour");

const productName = document.querySelector(
    ".product-information h1"
)?.textContent.trim();

// Replace this with the brand's actual WhatsApp number
const whatsappNumber = "234XXXXXXXXXX";

if (productEnquiry) {

    productEnquiry.addEventListener("click", event => {

        event.preventDefault();

        const size = productSize?.value || "Not selected";
        const colour = productColour?.value || "Not selected";

        const message = `
Hello Trivee Empire,

I'm interested in the ${productName}.

Preferred size: ${size}
Preferred colour: ${colour}

Please share more information about availability and pricing.

Thank you.
        `;

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank", "noopener");

    });

}
