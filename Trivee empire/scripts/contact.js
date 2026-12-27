

/* =========================================
   TRIVEE EMPIRE
   CONTACT FORM — WHATSAPP INTEGRATION
========================================= */

const contactForm = document.getElementById("contactForm");

// Replace this with the actual WhatsApp number.
// Include country code without + or spaces.
const whatsappNumber = "2348161874556";


if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();


        // GET FORM VALUES

        const fullName = document
            .getElementById("contactName")
            .value.trim();

        const email = document
            .getElementById("contactEmail")
            .value.trim();

        const subject = document
            .getElementById("contactSubject")
            .value;

        const messageText = document
            .getElementById("contactMessage")
            .value.trim();


        // CHECK REQUIRED FIELDS

        if (!fullName || !email || !subject || !messageText) {

            alert("Please complete all the required fields.");

            return;
        }


        // CREATE WHATSAPP MESSAGE

        const whatsappMessage = `
Hello Trivee Empire,

I would like to make an enquiry.

CUSTOMER DETAILS

Name: ${fullName}
Email: ${email}

ENQUIRY DETAILS

Subject: ${subject}

Message:

${messageText}

I look forward to hearing from you.

Thank you.
        `;


        // CREATE WHATSAPP URL

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;


        // OPEN WHATSAPP

        if (whatsappNumber === "234xxxxxxxxxx") {

            alert(
                "Please configure the Trivee Empire WhatsApp number before using this form."
            );

            return;
        }

        window.open(whatsappURL, "_blank", "noopener");

    });

}

