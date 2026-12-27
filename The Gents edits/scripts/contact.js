

/* =========================================
   THE GENT'S EDIT
   CONTACT FORM FUNCTIONALITY
========================================= */


// Get the contact form
const contactForm = document.getElementById("contactForm");


// Get the feedback message element
const contactFeedback = document.getElementById(
    "contactFeedback"
);


// WhatsApp business number
// Replace this with the real number later
const businessWhatsApp = "2348000000000";


// Listen for form submission
if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        // Stop the default form submission
        event.preventDefault();


        // Get the user's information
        const customerName = document.getElementById(
            "contactName"
        ).value.trim();

        const customerEmail = document.getElementById(
            "contactEmail"
        ).value.trim();

        const customerSubject = document.getElementById(
            "contactSubject"
        ).value;

        const customerMessage = document.getElementById(
            "contactMessage"
        ).value.trim();


        // Check that all fields have been completed
        if (
            !customerName ||
            !customerEmail ||
            !customerSubject ||
            !customerMessage
        ) {

            contactFeedback.textContent =
                "Please complete all fields.";

            return;

        }


        // Prepare the WhatsApp message
        const whatsappMessage =
            "Hello The Gent's Edit.%0A%0A" +
            "Name: " + encodeURIComponent(customerName) + "%0A" +
            "Email: " + encodeURIComponent(customerEmail) + "%0A" +
            "Subject: " + encodeURIComponent(customerSubject) + "%0A%0A" +
            "Message: " + encodeURIComponent(customerMessage);


        // Create the WhatsApp URL
        const whatsappURL =
            "https://wa.me/" +
            businessWhatsApp +
            "?text=" +
            whatsappMessage;


        // Inform the visitor
        contactFeedback.textContent =
            "Opening WhatsApp. Please review and send your message.";


        // Open WhatsApp in a new tab or app
        window.open(whatsappURL, "_blank");

    });

}

