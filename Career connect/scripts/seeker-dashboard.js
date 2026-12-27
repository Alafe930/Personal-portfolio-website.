
// Check whether a job seeker is logged in
const currentUser = getCurrentUser();

if (!currentUser || currentUser.role !== "seeker") {
  window.location.href = "../login.html";
} else {
  loadSeekerDashboard();
}

// Load dashboard information
function loadSeekerDashboard() {
  document.getElementById("user-name").textContent = currentUser.name;
  document.getElementById("profile-name").textContent = currentUser.name;
  document.getElementById("profile-email").textContent = currentUser.email;
  document.getElementById("profile-phone").textContent =
    currentUser.phone || "Not provided";

  document.getElementById("profile-avatar").textContent =
    currentUser.name.charAt(0).toUpperCase();

  loadApplications();
  loadRecommendedJobs();
}

// Get only applications belonging to this user
function loadApplications() {
  const allApplications = getApplications();

  const userApplications = allApplications.filter(
    application =>
      application.email.toLowerCase() === currentUser.email.toLowerCase()
  );

  const total = userApplications.length;

  const pending = userApplications.filter(
    application => application.status.toLowerCase() === "pending"
  ).length;

  const accepted = userApplications.filter(
    application => application.status.toLowerCase() === "accepted"
  ).length;

  const rejected = userApplications.filter(
    application => application.status.toLowerCase() === "rejected"
  ).length;

  document.getElementById("total-applications").textContent = total;
  document.getElementById("pending-applications").textContent = pending;
  document.getElementById("accepted-applications").textContent = accepted;
  document.getElementById("rejected-applications").textContent = rejected;

  displayApplications(userApplications);
}

// Display recent applications
function displayApplications(applications) {
  const container = document.getElementById("applications-list");

  if (applications.length === 0) {
    container.innerHTML = `
      <p class="empty-state">
        You haven't applied for any jobs yet.
        <a href="../jobs.html">Start exploring jobs.</a>
      </p>
    `;
    return;
  }

  const recentApplications = [...applications]
    .sort((a, b) => new Date(b.appliedAt) - new Date(a.appliedAt))
    .slice(0, 5);

  container.innerHTML = recentApplications.map(application => {
    const status = application.status.toLowerCase();

    return `
      <div class="application-row">
        <div>
          <h3>${escapeHTML(application.jobTitle)}</h3>
          <p>${escapeHTML(application.company)}</p>
          <p>Applied: ${new Date(application.appliedAt).toLocaleDateString()}</p>
        </div>

        <span class="status ${status}">
          ${escapeHTML(application.status)}
        </span>
      </div>
    `;
  }).join("");
}

// Display recommended jobs
function loadRecommendedJobs() {
  const container = document.getElementById("recommended-jobs");
  const jobs = getJobs();

  const recommended = jobs.slice(0, 4);

  if (recommended.length === 0) {
    container.innerHTML = `
      <p class="empty-state">No jobs are available right now.</p>
    `;
    return;
  }

  container.innerHTML = recommended.map(job => `
    <div class="recommended-job">
      <div>
        <h3>${escapeHTML(job.title)}</h3>
        <p>${escapeHTML(job.company)} · ${escapeHTML(job.location)}</p>
      </div>

      <a class="job-view-link"
         href="../job-details.html?id=${encodeURIComponent(job.id)}">
        View Job
      </a>
    </div>
  `).join("");
}

// Basic HTML escaping for text displayed from stored data
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

// Logout
function handleLogout(event) {
  event.preventDefault();
  logoutUser();
  window.location.href = "../login.html";
}

document.getElementById("logout-link").addEventListener("click", handleLogout);
document.getElementById("sidebar-logout").addEventListener("click", handleLogout);

// Mobile navigation
const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

menuToggle.addEventListener("click", function () {
  mainNav.classList.toggle("show-menu");
});
