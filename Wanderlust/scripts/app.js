
// ===================================
// WANDERLUST TRAVELS
// ===================================


// 1. DESTINATION DATA

const destinations = [
  {
    name: "Dubai",
    country: "United Arab Emirates",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800",
    description: "Experience luxury shopping, desert adventures and amazing city views."
  },
  {
    name: "Paris",
    country: "France",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800",
    description: "Discover romantic streets, beautiful architecture and French culture."
  },
  {
    name: "Cape Town",
    country: "South Africa",
    image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=800",
    description: "Enjoy beautiful beaches, mountains and unforgettable scenery."
  },
  {
    name: "Maldives",
    country: "Maldives",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800",
    description: "Relax in paradise with crystal-clear waters and white sandy beaches."
  },
  {
    name: "London",
    country: "United Kingdom",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800",
    description: "Explore historic landmarks, shopping districts and vibrant city life."
  },
  {
    name: "Zanzibar",
    country: "Tanzania",
    image: "https://images.unsplash.com/photo-1505881502353-a1986add3762?w=800",
    description: "Enjoy tropical beaches, island culture and peaceful surroundings."
  }
];


// 2. DISPLAY DESTINATIONS

const destinationGrid = document.getElementById("destination-grid");

destinationGrid.innerHTML = destinations.map(destination => `
  <div class="destination-card">
    <img src="${destination.image}" alt="${destination.name}">
    <div class="destination-card-content">
      <h3>${destination.name}</h3>
      <p>${destination.country}</p>
      <p>${destination.description}</p>
    </div>
  </div>
`).join("");


// 3. TRAVEL PACKAGE DATA

const packages = [
  {
    name: "Dubai City Escape",
    duration: "5 Days / 4 Nights",
    price: "₦850,000",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800",
    description: "A memorable city experience filled with sightseeing and adventure."
  },
  {
    name: "Paris Romantic Getaway",
    duration: "6 Days / 5 Nights",
    price: "₦1,200,000",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800",
    description: "Discover the beauty, culture and romance of Paris."
  },
  {
    name: "Cape Town Adventure",
    duration: "4 Days / 3 Nights",
    price: "₦650,000",
    image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=800",
    description: "Explore breathtaking landscapes and exciting outdoor activities."
  }
];


// 4. DISPLAY TRAVEL PACKAGES

const packageGrid = document.getElementById("package-grid");

packageGrid.innerHTML = packages.map(travelPackage => `
  <div class="package-card">
    <img src="${travelPackage.image}" alt="${travelPackage.name}">
    <div class="package-card-content">
      <h3>${travelPackage.name}</h3>
      <p>${travelPackage.duration}</p>
      <p>${travelPackage.description}</p>
      <p class="package-price">${travelPackage.price}</p>
    </div>
  </div>
`).join("");


// 5. MOBILE NAVIGATION MENU

const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

menuToggle.addEventListener("click", () => {
  mainNav.classList.toggle("show-menu");

  menuToggle.textContent =
    mainNav.classList.contains("show-menu") ? "✕" : "☰";
});


// 6. CLOSE MENU AFTER CLICKING A LINK

const navLinks = document.querySelectorAll("#main-nav a");

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("show-menu");
    menuToggle.textContent = "☰";
  });
});




/* ===================================
   7. WHATSAPP BOOKING FORM
=================================== */

/*const bookingForm = document.getElementById("booking-form");

bookingForm.addEventListener("submit", function(event) {
  event.preventDefault();

  // Collect customer's information
  const name = document.getElementById("customer-name").value;
  const email = document.getElementById("customer-email").value;
  const destination = document.getElementById("travel-destination").value;
  const date = document.getElementById("travel-date").value;
  const travellers = document.getElementById("travellers").value;
  const message = document.getElementById("trip-message").value;

  // Prepare WhatsApp message
  const whatsappMessage = `
Hello Wanderlust Travels!

I would like to make a travel enquiry.

Name: ${name}
Email: ${email}
Destination: ${destination}
Travel Date: ${date}
Number of Travellers: ${travellers}

Additional Information:
${message}

Please provide more details about this trip.
  `;

  // Replace with the business WhatsApp number
  const whatsappNumber = "2348000000000";

  // Create WhatsApp link
  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  // Open WhatsApp
  window.open(whatsappURL, "_blank");

}); */


/* ===================================
   7. WHATSAPP BOOKING FORM
=================================== */

const bookingForm = document.getElementById("booking-form");
const travelDate = document.getElementById("travel-date");

// Prevent visitors from selecting a past date
const today = new Date();
const localToday = new Date(
  today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

travelDate.min = localToday;


bookingForm.addEventListener("submit", function(event) {
  event.preventDefault();

  if (!bookingForm.checkValidity()) {
    bookingForm.reportValidity();
    return;
  }

  const name = document.getElementById("customer-name").value.trim();
  const email = document.getElementById("customer-email").value.trim();
  const destination = document.getElementById("travel-destination").value;
  const date = document.getElementById("travel-date").value;
  const travellers = document.getElementById("travellers").value;
  const message = document.getElementById("trip-message").value.trim();

  const whatsappMessage = `
Hello Wanderlust Travels!

I would like to make a travel enquiry.

Name: ${name}
Email: ${email}
Destination: ${destination}
Travel Date: ${date}
Number of Travellers: ${travellers}

Additional Information:
${message}

Please provide more details about this trip.
`;

  const whatsappNumber = "2348000000000";

  const whatsappURL =
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  window.open(whatsappURL, "_blank");

  bookingForm.reset();
});



/* =================================
   8. NEWSLETTER SUBSCRIPTION
================================= */

const newsletterForm = document.getElementById("newsletter-form");

const newsletterMessage =
  document.getElementById("newsletter-message");

newsletterForm.addEventListener("submit", function(event) {

  event.preventDefault();

  const email = document.getElementById("newsletter-email").value;

  if (email.trim() === "") {
    newsletterMessage.textContent = "Please enter your email address.";
    return;
  }

  newsletterMessage.textContent =
    "Thank you for subscribing! We'll be in touch.";

  newsletterForm.reset();

});


// Back to Top Button
const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
