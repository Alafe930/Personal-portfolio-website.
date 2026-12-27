
/* =================================
   BESPOKE ENQUIRY FORM
================================= */

const bespokeForm = document.getElementById("bespokeForm");

// Replace with Trivee Empire's actual WhatsApp number
const whatsappNumber = "234XXXXXXXXXX";


if (bespokeForm) {

    bespokeForm.addEventListener("submit", event => {

        event.preventDefault();

        // Collect form information
        const fullName = document.getElementById("fullName").value.trim();

        const email = document.getElementById("email").value.trim();

        const phone = document.getElementById("phone").value.trim();

        const outfitType = document.getElementById("outfitType").value;

        const occasion = document.getElementById("occasion").value;

        const preferredColour = document.getElementById("preferredColour").value.trim();

        const budget = document.getElementById("budget").value;

        const deadline = document.getElementById("deadline").value;

        const designDetails = document.getElementById("designDetails").value.trim();


        // Format the date
        const formattedDeadline = deadline
            ? new Date(deadline + "T00:00:00").toLocaleDateString("en-GB")
            : "Not specified";


        // Prepare WhatsApp message
        const message = `
Hello Trivee Empire,

I would like to make a bespoke outfit enquiry.

PERSONAL DETAILS

Full Name: ${fullName}
Email: ${email}
Phone: ${phone}

DESIGN DETAILS

Outfit Type: ${outfitType}
Occasion: ${occasion || "Not specified"}
Preferred Colour: ${preferredColour || "Not specified"}
Estimated Budget: ${budget || "Not specified"}
Preferred Completion Date: ${formattedDeadline}

DESIGN DESCRIPTION

${designDetails}

I look forward to hearing from you.

Thank you.
        `;


        // Create WhatsApp URL
        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;


        // Open WhatsApp
        window.open(whatsappURL, "_blank", "noopener");

    });

}


