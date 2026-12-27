
// MOBILE NAVIGATION
const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

menuToggle.addEventListener("click", () => {
  mainNav.classList.toggle("show-menu");

  menuToggle.textContent =
    mainNav.classList.contains("show-menu") ? "✕" : "☰";
});

// CLOSE MENU AFTER CLICKING A LINK
document.querySelectorAll("#main-nav a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("show-menu");
    menuToggle.textContent = "☰";
  });
});

// HERO SEARCH
const heroSearch = document.getElementById("hero-search");

heroSearch.addEventListener("submit", event => {
  event.preventDefault();

  const keyword = document.getElementById("job-keyword").value.trim();
  const location = document.getElementById("job-location").value.trim();

  const params = new URLSearchParams();

  if (keyword) params.set("keyword", keyword);
  if (location) params.set("location", location);

  window.location.href = "jobs.html?" + params.toString();
});




/* =================================
   DISPLAY FEATURED JOBS
================================= */

function displayFeaturedJobs() {

  const container = document.getElementById("featured-jobs");

  if (!container) return;

  const featuredJobs = getJobs()
    .filter(job => job.featured)
    .slice(0, 4);

  container.innerHTML = featuredJobs.map(job => `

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
      </div>

      <div class="job-card-bottom">
        <span>${job.experience}</span>

        <a href="job-details.html?id=${job.id}">
          View Details →
        </a>
      </div>

    </article>

  `).join("");

}

displayFeaturedJobs();
