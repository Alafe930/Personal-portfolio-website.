
/* =================================
   VELORA ESTATES CONTACT FORM
================================= */

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

const whatsappNumber = "234XXXXXXXXXX";


/* =================================
   FORM SUBMISSION
================================= */

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const enquiryType = document.getElementById("enquiryType").value;
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();


    /* CHECK REQUIRED FIELDS */

    if (
        !fullName ||
        !email ||
        !phone ||
        !enquiryType ||
        !subject ||
        !message
    ) {
        formStatus.textContent = "Please complete all required fields.";
        return;
    }


    /* CREATE WHATSAPP MESSAGE */

    const whatsappMessage = `
Hello Velora Estates,

I would like to make an enquiry.

Name: ${fullName}
Email: ${email}
Phone: ${phone}

Enquiry Type: ${enquiryType}
Subject: ${subject}

Message:
${message}

I look forward to hearing from your team.
    `;


    /* OPEN WHATSAPP */

    const encodedMessage = encodeURIComponent(whatsappMessage);

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    window.open(whatsappURL, "_blank");


    /* UPDATE FORM STATUS */

    formStatus.textContent = "Your enquiry is ready in WhatsApp. Please send the message to complete your enquiry.";

});


