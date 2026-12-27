
/* =====================================
   CAREERCONNECT JOB SEARCH ENGINE
===================================== */

const jobsList = document.getElementById("jobs-list");
const resultsCount = document.getElementById("results-count");
const noResults = document.getElementById("no-results");

const keywordInput = document.getElementById("search-keyword");
const locationInput = document.getElementById("search-location");

const searchButton = document.getElementById("search-button");
const sortSelect = document.getElementById("sort-jobs");
const clearButton = document.getElementById("clear-filters");


// READ SEARCH PARAMETERS FROM URL

const urlParams = new URLSearchParams(window.location.search);

keywordInput.value = urlParams.get("keyword") || "";
locationInput.value = urlParams.get("location") || "";

const categoryFromURL = urlParams.get("category");

if (categoryFromURL) {
  document.querySelectorAll(".category-filter").forEach(input => {
    input.checked = input.value === categoryFromURL;
  });
}


// GET SELECTED FILTERS

function getCheckedValues(className) {

  return [...document.querySelectorAll("." + className + ":checked")]
    .map(input => input.value);

}


// FILTER JOBS

function filterJobs() {

  let jobs = getJobs();

  const keyword = keywordInput.value.trim().toLowerCase();
  const location = locationInput.value.trim().toLowerCase();

  const categories = getCheckedValues("category-filter");
  const types = getCheckedValues("type-filter");
  const experiences = getCheckedValues("experience-filter");


  // Keyword filter
  if (keyword) {

    jobs = jobs.filter(job =>
      job.title.toLowerCase().includes(keyword) ||
      job.company.toLowerCase().includes(keyword) ||
      job.category.toLowerCase().includes(keyword)
    );

  }


  // Location filter
  if (location) {

    jobs = jobs.filter(job =>
      job.location.toLowerCase().includes(location)
    );

  }


  // Category filter
  if (categories.length > 0) {

    jobs = jobs.filter(job =>
      categories.includes(job.category)
    );

  }


  // Employment type filter
  if (types.length > 0) {

    jobs = jobs.filter(job =>
      types.includes(job.type)
    );

  }


  // Experience filter
  if (experiences.length > 0) {

    jobs = jobs.filter(job =>
      experiences.includes(job.experience)
    );

  }


  // SORT JOBS
  const sortValue = sortSelect.value;

  if (sortValue === "newest") {
    jobs.sort((a, b) =>
      new Date(b.posted) - new Date(a.posted)
    );
  }

  if (sortValue === "oldest") {
    jobs.sort((a, b) =>
      new Date(a.posted) - new Date(b.posted)
    );
  }

  if (sortValue === "title") {
    jobs.sort((a, b) =>
      a.title.localeCompare(b.title)
    );
  }


  displayJobs(jobs);

}


// DISPLAY JOBS

function displayJobs(jobs) {

  resultsCount.textContent =
    `${jobs.length} job${jobs.length !== 1 ? "s" : ""} found`;

  noResults.hidden = jobs.length !== 0;

  jobsList.innerHTML = jobs.map(job => `

    <article class="job-card">

      <div class="job-card-top">

        <div class="company-icon">
          ${job.company.charAt(0)}
        </div>

        <span class="job-type">${job.type}</span>

      </div>

      <h3>${job.title}</h3>

      <p class="company-name">${job.company}</p>

      <div class="job-details">
        <span>📍 ${job.location}</span>
        <span>💰 ${job.salary}</span>
        <span>💼 ${job.experience}</span>
      </div>

      <p class="job-description">
        ${job.description}
      </p>

      <div class="job-card-bottom">

        <span>${job.category}</span>

        <a href="job-details.html?id=${job.id}">
          View Details →
        </a>

      </div>

    </article>

  `).join("");

}


// SEARCH BUTTON

searchButton.addEventListener("click", filterJobs);


// SEARCH WHEN ENTER IS PRESSED

keywordInput.addEventListener("keydown", event => {
  if (event.key === "Enter") filterJobs();
});

locationInput.addEventListener("keydown", event => {
  if (event.key === "Enter") filterJobs();
});


// FILTER CHANGE EVENTS

document.querySelectorAll(
  ".category-filter, .type-filter, .experience-filter"
).forEach(input => {

  input.addEventListener("change", filterJobs);

});


// SORT CHANGE

sortSelect.addEventListener("change", filterJobs);


// CLEAR ALL FILTERS

clearButton.addEventListener("click", () => {

  keywordInput.value = "";
  locationInput.value = "";

  document.querySelectorAll(
    ".category-filter, .type-filter, .experience-filter"
  ).forEach(input => {

    input.checked = false;

  });

  sortSelect.value = "newest";

  filterJobs();

});


// INITIAL DISPLAY

filterJobs();
