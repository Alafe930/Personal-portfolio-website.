
const contactForm = document.getElementById("contactForm");
const contactStatus = document.getElementById("contactStatus");

if (contactForm) {
  contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const subject = document.getElementById("contactSubject").value;
    const message = document.getElementById("contactMessage").value.trim();

    if (!name || !email || !subject || !message) {
      contactStatus.textContent = "Please complete all fields.";
      contactStatus.style.color = "#c0392b";
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      contactStatus.textContent = "Please enter a valid email address.";
      contactStatus.style.color = "#c0392b";
      return;
    }

    contactStatus.textContent =
      "Thank you, " + name + "! Your message has been prepared successfully. This demo form does not send messages yet.";

    contactStatus.style.color = "#4a7c59";

    contactForm.reset();
  });
}


