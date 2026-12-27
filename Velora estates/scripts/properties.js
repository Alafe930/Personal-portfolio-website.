
/* =========================================
   VELORA ESTATES
   PROPERTY LISTING FUNCTIONALITY
========================================= */


/* =========================================
   SELECT HTML ELEMENTS
========================================= */

const filterLocation = document.getElementById("filterLocation");
const filterType = document.getElementById("filterType");
const filterPurpose = document.getElementById("filterPurpose");

const sortProperties = document.getElementById("sortProperties");

const clearFilters = document.getElementById("clearFilters");
const emptyClearFilters = document.getElementById("emptyClearFilters");

const listingGrid = document.getElementById("listingGrid");
const propertyCards = Array.from(
    document.querySelectorAll(".listing-card")
);

const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");


/* =========================================
   SAVE ORIGINAL PROPERTY ORDER
========================================= */

const originalOrder = [...propertyCards];


/* =========================================
   READ HOMEPAGE SEARCH PARAMETERS
========================================= */

const searchParams = new URLSearchParams(window.location.search);

if (filterLocation) {
    filterLocation.value = searchParams.get("location") || "";
}

if (filterType) {
    filterType.value = searchParams.get("type") || "";
}

if (filterPurpose) {
    filterPurpose.value = searchParams.get("purpose") || "";
}


/* =========================================
   FILTER PROPERTIES
========================================= */

function filterProperties() {

    const selectedLocation = filterLocation.value;
    const selectedType = filterType.value;
    const selectedPurpose = filterPurpose.value;

    let visibleCount = 0;


    propertyCards.forEach(card => {

        const cardLocation = card.dataset.location;
        const cardType = card.dataset.type;
        const cardPurpose = card.dataset.purpose;


        const matchesLocation =
            !selectedLocation ||
            selectedLocation === cardLocation;

        const matchesType =
            !selectedType ||
            selectedType === cardType;

        const matchesPurpose =
            !selectedPurpose ||
            selectedPurpose === cardPurpose;


        const matchesAll =
            matchesLocation &&
            matchesType &&
            matchesPurpose;


        if (matchesAll) {

            card.classList.remove("hidden");

            visibleCount++;

        } else {

            card.classList.add("hidden");

        }

    });


    // UPDATE RESULT COUNT

    if (resultCount) {

        resultCount.textContent =
            `Showing ${visibleCount} of ${propertyCards.length} properties`;

    }


    // SHOW EMPTY STATE

    if (emptyState) {

        emptyState.hidden = visibleCount !== 0;

    }

}


/* =========================================
   SORT PROPERTIES BY PRICE
========================================= */

function sortPropertyCards() {

    const sortValue = sortProperties.value;

    let sortedCards = [...propertyCards];


    if (sortValue === "low") {

        sortedCards.sort((a, b) => {

            return Number(a.dataset.price) -
                Number(b.dataset.price);

        });

    }


    else if (sortValue === "high") {

        sortedCards.sort((a, b) => {

            return Number(b.dataset.price) -
                Number(a.dataset.price);

        });

    }


    else {

        sortedCards = [...originalOrder];

    }


    // REARRANGE CARDS IN THE HTML

    sortedCards.forEach(card => {

        listingGrid.appendChild(card);

    });

}


/* =========================================
   UPDATE URL PARAMETERS
========================================= */

function updateSearchURL() {

    const params = new URLSearchParams();

    if (filterLocation.value) {
        params.set("location", filterLocation.value);
    }

    if (filterType.value) {
        params.set("type", filterType.value);
    }

    if (filterPurpose.value) {
        params.set("purpose", filterPurpose.value);
    }


    const queryString = params.toString();

    const newURL = queryString
        ? `${window.location.pathname}?${queryString}`
        : window.location.pathname;


    window.history.replaceState({}, "", newURL);

}


/* =========================================
   APPLY FILTERS AND SORTING
========================================= */

function updateProperties() {

    filterProperties();

    sortPropertyCards();

    updateSearchURL();

}


/* =========================================
   FILTER EVENT LISTENERS
========================================= */

if (filterLocation) {

    filterLocation.addEventListener("change", updateProperties);

}

if (filterType) {

    filterType.addEventListener("change", updateProperties);

}

if (filterPurpose) {

    filterPurpose.addEventListener("change", updateProperties);

}


/* =========================================
   SORT EVENT LISTENER
========================================= */

if (sortProperties) {

    sortProperties.addEventListener("change", () => {

        sortPropertyCards();

    });

}


/* =========================================
   CLEAR ALL FILTERS
========================================= */

function resetFilters() {

    filterLocation.value = "";

    filterType.value = "";

    filterPurpose.value = "";

    sortProperties.value = "default";


    updateProperties();

}


if (clearFilters) {

    clearFilters.addEventListener("click", resetFilters);

}

if (emptyClearFilters) {

    emptyClearFilters.addEventListener("click", resetFilters);

}


/* =========================================
   INITIAL PAGE LOAD
========================================= */

updateProperties();


