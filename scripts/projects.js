/* =========================================
   PROJECT FILTER AND SEARCH SYSTEM
========================================= */

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".all-project-card");

const projectCount = document.getElementById("projectCount");
const emptyState = document.getElementById("emptyState");
const projectSearch = document.getElementById("projectSearch");


let activeCategory = "all";
let searchTerm = "";


/* =========================================
   DISPLAY PROJECTS
========================================= */

function displayProjects() {

    let visibleProjects = 0;

    projectCards.forEach(card => {

        const cardCategories = card.dataset.category.split(" ");

        const projectName = card.querySelector("h3").textContent.toLowerCase();

        const projectDescription = card.querySelector(".all-project-info > p")
            .textContent.toLowerCase();

        const matchesCategory =
            activeCategory === "all" ||
            cardCategories.includes(activeCategory);

        const matchesSearch =
            projectName.includes(searchTerm) ||
            projectDescription.includes(searchTerm);

        const shouldDisplay = matchesCategory && matchesSearch;

        if (shouldDisplay) {

            card.style.display = "block";
            visibleProjects++;

        } else {

            card.style.display = "none";

        }

    });


    /* UPDATE PROJECT COUNT */

    if (projectCount) {

        projectCount.textContent =
            `${visibleProjects} ${visibleProjects === 1 ? "Project" : "Projects"}`;

    }


    /* EMPTY STATE */

    if (emptyState) {

        emptyState.hidden = visibleProjects !== 0;

    }

}


/* =========================================
   CATEGORY FILTER BUTTONS
========================================= */

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        activeCategory = button.dataset.filter;

        displayProjects();

    });

});


/* =========================================
   LIVE SEARCH
========================================= */

if (projectSearch) {

    projectSearch.addEventListener("input", () => {

        searchTerm = projectSearch.value.trim().toLowerCase();

        displayProjects();

    });

}


/* =========================================
   INITIAL DISPLAY
========================================= */

displayProjects();