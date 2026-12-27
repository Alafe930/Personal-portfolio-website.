
/* =========================================
   VELORA ESTATES
   PROPERTY DETAILS FUNCTIONALITY
========================================= */


/* PROPERTY DATABASE */

const properties = {

    "velora-001": {
        title: "Modern Luxury Residence",
        location: "Lekki Phase 1, Lagos",
        price: 185000000,
        purpose: "For Sale",
        type: "Duplex",
        bedrooms: 4,
        bathrooms: 5,

        description:
            "Experience refined living in this beautifully designed residence. This property combines contemporary architecture, elegant interiors and comfortable living spaces in one of Lagos' desirable residential neighbourhoods.",

        features: [
            "Spacious Living Room",
            "Modern Kitchen",
            "Secure Parking",
            "Fitted Wardrobes",
            "24/7 Security",
            "Premium Finishing"
        ],

        locationDescription:
            "Situated in Lekki Phase 1, Lagos, with access to shopping centres, restaurants, schools and other essential services.",

        images: [
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85",
            "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=900&q=85"
        ]
    },


    "velora-002": {
        title: "Contemporary City Apartment",
        location: "Ikoyi, Lagos",
        price: 12000000,
        purpose: "For Rent",
        type: "Apartment",
        bedrooms: 3,
        bathrooms: 3,

        description:
            "Discover stylish city living in this contemporary apartment. Designed with comfort and functionality in mind, it offers an elegant living environment with carefully considered interior spaces.",

        features: [
            "Modern Kitchen",
            "Air Conditioning",
            "Swimming Pool",
            "24/7 Security",
            "Dedicated Parking",
            "Elevator Access"
        ],

        locationDescription:
            "Located in Ikoyi, Lagos, with convenient access to business districts, restaurants and lifestyle destinations.",

        images: [
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85",
            "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=900&q=85"
        ]
    },


    "velora-003": {
        title: "Elegant Family Home",
        location: "Maitama, Abuja",
        price: 250000000,
        purpose: "For Sale",
        type: "House",
        bedrooms: 5,
        bathrooms: 6,

        description:
            "A spacious family residence offering generous living areas, elegant finishes and a welcoming atmosphere. Designed to provide comfort, privacy and functionality.",

        features: [
            "Large Family Lounge",
            "Fitted Kitchen",
            "Private Garden",
            "Guest Bedroom",
            "Security System",
            "Ample Parking"
        ],

        locationDescription:
            "Situated in Maitama, Abuja, a prominent residential district with access to major amenities and services.",

        images: [
            "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85",
            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85"
        ]
    },


    "velora-004": {
        title: "Signature Luxury Villa",
        location: "Banana Island, Lagos",
        price: 320000000,
        purpose: "For Sale",
        type: "House",
        bedrooms: 6,
        bathrooms: 7,

        description:
            "An impressive luxury residence featuring spacious interiors, sophisticated finishes and carefully designed living spaces for a premium residential experience.",

        features: [
            "Luxury Kitchen",
            "Private Swimming Pool",
            "Home Cinema",
            "Smart Home Features",
            "Private Garden",
            "Dedicated Security"
        ],

        locationDescription:
            "Located in Banana Island, Lagos, an exclusive residential neighbourhood.",

        images: [
            "https://images.unsplash.com/photo-1600047509782-20d39509f26d?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85",
            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85"
        ]
    },


    "velora-005": {
        title: "Prime Residential Land",
        location: "Akobo, Ibadan",
        price: 35000000,
        purpose: "For Sale",
        type: "Land",
        bedrooms: 0,
        bathrooms: 0,

        description:
            "A sample residential land opportunity for buyers interested in future development and residential investment.",

        features: [
            "Residential Use",
            "Accessible Location",
            "Development Potential",
            "Neighbourhood Access",
            "Investment Opportunity",
            "Site Inspection Available"
        ],

        locationDescription:
            "Located in Akobo, Ibadan. Contact the property team for further information about the sample listing.",

        images: [
            "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=900&q=85",
            "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=85"
        ]
    },


    "velora-006": {
        title: "Modern Urban Apartment",
        location: "Wuse 2, Abuja",
        price: 8500000,
        purpose: "For Rent",
        type: "Apartment",
        bedrooms: 2,
        bathrooms: 2,

        description:
            "A modern apartment designed for convenient urban living. It features practical living spaces, contemporary styling and a comfortable residential atmosphere.",

        features: [
            "Modern Kitchen",
            "Comfortable Bedrooms",
            "Air Conditioning",
            "Secure Parking",
            "24/7 Security",
            "Contemporary Interiors"
        ],

        locationDescription:
            "Located in Wuse 2, Abuja, with access to commercial areas, restaurants and essential services.",

        images: [
            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85",
            "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=900&q=85"
        ]
    }

};


/* GET PROPERTY ID FROM URL */

const urlParams = new URLSearchParams(window.location.search);
const propertyId = urlParams.get("id");

const selectedProperty = properties[propertyId];


/* FORMAT PROPERTY PRICE */

function formatPropertyPrice(price, purpose) {

    const formattedPrice = new Intl.NumberFormat("en-NG").format(price);

    if (purpose === "For Rent") {
        return `₦${formattedPrice}/year`;
    }

    return `₦${formattedPrice}`;
}


/* DISPLAY PROPERTY INFORMATION */

function displayProperty(property) {

    document.title = `${property.title} | Velora Estates`;

    document.getElementById("propertyTitle").textContent =
        property.title;

    document.getElementById("propertyLocation").innerHTML =
        `<span>⌖</span> ${property.location}`;

    document.getElementById("propertyPrice").textContent =
        formatPropertyPrice(property.price, property.purpose);

    document.getElementById("propertyPurpose").textContent =
        property.purpose;

    document.getElementById("propertyDescription").textContent =
        property.description;

    document.getElementById("propertyType").textContent =
        property.type;

    document.getElementById("propertyBedrooms").textContent =
        property.bedrooms || "N/A";

    document.getElementById("propertyBathrooms").textContent =
        property.bathrooms || "N/A";

    document.getElementById("locationDescription").textContent =
        property.locationDescription;

    document.getElementById("locationName").textContent =
        property.location;


    /* UPDATE PROPERTY IMAGES */

    document.getElementById("mainPropertyImage").src =
        property.images[0];

    document.getElementById("galleryImageTwo").src =
        property.images[1];

    document.getElementById("galleryImageThree").src =
        property.images[2];


    /* UPDATE IMAGE ALTERNATIVE TEXT */

    document.getElementById("mainPropertyImage").alt =
        `${property.title} main image`;

    document.getElementById("galleryImageTwo").alt =
        `${property.title} interior image`;

    document.getElementById("galleryImageThree").alt =
        `${property.title} additional image`;


    /* DISPLAY PROPERTY FEATURES */

    const featuresContainer =
        document.getElementById("propertyFeatures");

    featuresContainer.innerHTML = "";

    property.features.forEach(feature => {

        const featureItem = document.createElement("div");

        featureItem.className = "feature-item";
        featureItem.textContent = `✓ ${feature}`;

        featuresContainer.appendChild(featureItem);

    });

}


/* HANDLE INVALID PROPERTY ID */

if (selectedProperty) {

    displayProperty(selectedProperty);

} else {

    document.querySelector(".property-details-section").innerHTML = `
        <div class="details-container invalid-property">
            <h1>Property Not Found</h1>
            <p>
                Sorry, we couldn't find the property you're looking for.
            </p>
            <a href="properties.html">Explore Properties</a>
        </div>
    `;

}


/* WHATSAPP ENQUIRY */

const whatsappEnquiry =
    document.getElementById("whatsappEnquiry");

const whatsappNumber = "234XXXXXXXXXX";

if (selectedProperty && whatsappEnquiry) {

    const whatsappMessage =
        `Hello Velora Estates,

I am interested in this property:

Property: ${selectedProperty.title}
Location: ${selectedProperty.location}
Price: ${formatPropertyPrice(selectedProperty.price, selectedProperty.purpose)}

Please provide more information.`;

    whatsappEnquiry.href =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    whatsappEnquiry.target = "_blank";
    whatsappEnquiry.rel = "noopener noreferrer";

}


/* VIEWING REQUEST FORM */

const viewingForm = document.getElementById("viewingForm");

if (viewingForm && selectedProperty) {

    viewingForm.addEventListener("submit", event => {

        event.preventDefault();

        const visitorName =
            document.getElementById("visitorName").value.trim();

        const visitorEmail =
            document.getElementById("visitorEmail").value.trim();

        const visitorPhone =
            document.getElementById("visitorPhone").value.trim();

        const visitorMessage =
            document.getElementById("visitorMessage").value.trim();

        const message = `
Hello Velora Estates,

I would like to request a viewing.

Name: ${visitorName}
Email: ${visitorEmail}
Phone: ${visitorPhone}

Property: ${selectedProperty.title}
Location: ${selectedProperty.location}
Price: ${formatPropertyPrice(selectedProperty.price, selectedProperty.purpose)}

Message: ${visitorMessage || "I would like more information about this property."}
        `;

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank");

    });

}


