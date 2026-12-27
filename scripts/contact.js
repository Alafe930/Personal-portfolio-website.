
// =====================================
// CONTACT FORM - WHATSAPP INTEGRATION
// =====================================

const contactForm = document.getElementById("contactFormElement");
const formStatus = document.getElementById("formStatus");
const submitBtn = document.getElementById("submitBtn");

// Replace with your actual WhatsApp number
const whatsappNumber = "2347063483091";


contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    // Get visitor information
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    // Check for empty fields
    if (!name || !email || !subject || !message) {

        formStatus.textContent = "Please complete all fields.";
        return;

    }

    // Prepare WhatsApp message
    const whatsappMessage = `
Hello Princely!

You have received a new portfolio enquiry.

Name: ${name}

Email: ${email}

Subject: ${subject}

Message:
${message}
`;

    // Create WhatsApp URL
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    // Show feedback
    formStatus.textContent = "Opening WhatsApp...";

    // Open WhatsApp
    const whatsappWindow = window.open(whatsappURL, "_blank");

    if (!whatsappWindow) {
        formStatus.textContent = "WhatsApp could not open. Please allow pop-ups and try again.";
        return;
    }

    // Clear form after opening WhatsApp
    contactForm.reset();

});


