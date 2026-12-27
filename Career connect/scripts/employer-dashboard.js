
// Check employer login
const currentUser = getCurrentUser();

if (!currentUser || currentUser.role !== "employer") {
  window.location.href = "../login.html";
} else {
  initializeEmployerDashboard();
}

// Basic HTML escaping
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

// Start dashboard
function initializeEmployerDashboard() {
  document.getElementById("employer-name").textContent =
    currentUser.name;

  document.getElementById("company-name").textContent =
    currentUser.company;

  displayEmployerStats();
  displayEmployerJobs();
}

// Get jobs belonging to this employer's company
function getEmployerJobs() {
  return getJobs().filter(
    job => job.company === currentUser.company
  );
}

// Get applications for this employer's jobs
function getEmployerApplications() {
  const jobIds = getEmployerJobs().map(job => String(job.id));

  return getApplications().filter(application =>
    jobIds.includes(String(application.jobId))
  );
}

// Display statistics
function displayEmployerStats() {
  const jobs = getEmployerJobs();
  const applications = getEmployerApplications();

  const pending = applications.filter(
    app => app.status.toLowerCase() === "pending"
  ).length;

  const accepted = applications.filter(
    app => app.status.toLowerCase() === "accepted"
  ).length;

  document.getElementById("total-jobs").textContent = jobs.length;
  document.getElementById("total-applicants").textContent =
    applications.length;
  document.getElementById("pending-review").textContent = pending;
  document.getElementById("total-accepted").textContent = accepted;
}

// Display employer job listings
function displayEmployerJobs() {
  const container = document.getElementById("employer-jobs");
  const jobs = getEmployerJobs();
  const applications = getEmployerApplications();

  if (jobs.length === 0) {
    container.innerHTML = `
      <p class="empty-state">
        You haven't posted any jobs yet. Create your first vacancy.
      </p>
    `;
    return;
  }

  container.innerHTML = jobs.map(job => {
    const applicantCount = applications.filter(
      app => String(app.jobId) === String(job.id)
    ).length;

    return `
      <div class="employer-job-row">
        <div class="employer-job-top">
          <div>
            <h3>${escapeHTML(job.title)}</h3>
            <p>${escapeHTML(job.location)} · ${escapeHTML(job.type)}</p>
            <p>${escapeHTML(job.salary)}</p>
          </div>

          <span class="applicant-count">
            ${applicantCount} Applicant(s)
          </span>
        </div>

        <button
          class="view-applicants-btn"
          data-job-id="${escapeHTML(job.id)}">
          Review Applicants →
        </button>
      </div>
    `;
  }).join("");
}

// Show and hide job form
const jobFormPanel = document.getElementById("job-form-panel");

document.getElementById("show-job-form").addEventListener("click", () => {
  jobFormPanel.classList.remove("hidden");
  jobFormPanel.scrollIntoView({ behavior: "smooth" });
});

document.getElementById("close-job-form").addEventListener("click", () => {
  jobFormPanel.classList.add("hidden");
});

// Publish a new job
const jobForm = document.getElementById("job-form");

jobForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const requirements = document.getElementById("job-requirements")
    .value
    .split("\n")
    .map(item => item.trim())
    .filter(Boolean);

  const newJob = {
    id: Date.now(),
    title: document.getElementById("job-title").value.trim(),
    company: currentUser.company,
    location: document.getElementById("job-location").value.trim(),
    category: document.getElementById("job-category").value,
    type: document.getElementById("job-type").value,
    salary: document.getElementById("job-salary").value.trim(),
    experience: document.getElementById("job-experience").value,
    description: document.getElementById("job-description").value.trim(),
    requirements: requirements,
    posted: new Date().toISOString().slice(0, 10),
    featured: false
  };

  const jobs = getJobs();
  jobs.unshift(newJob);
  saveJobs(jobs);

  const message = document.getElementById("job-form-message");
  message.textContent = "Your job has been published successfully.";
  message.className = "form-message success";

  jobForm.reset();

  displayEmployerStats();
  displayEmployerJobs();

  setTimeout(() => {
    jobFormPanel.classList.add("hidden");
    message.textContent = "";
  }, 1200);
});

// Review applicants for a selected job
document.getElementById("employer-jobs").addEventListener("click", function(event) {
  const button = event.target.closest(".view-applicants-btn");

  if (!button) return;

  displayJobApplicants(button.dataset.jobId);
});

// Display applicants
function displayJobApplicants(jobId) {
  const container = document.getElementById("employer-applicants");

  const job = getEmployerJobs().find(
    item => String(item.id) === String(jobId)
  );

  if (!job) {
    container.textContent = "Job listing not found.";
    return;
  }

  const applications = getApplications().filter(
    app => String(app.jobId) === String(jobId)
  );

  if (applications.length === 0) {
    container.innerHTML = `
      <p class="empty-state">
        No applications have been submitted for ${escapeHTML(job.title)} yet.
      </p>
    `;
    return;
  }

  container.innerHTML = `
    <h3>${escapeHTML(job.title)}</h3>
    <p class="empty-state">${applications.length} application(s)</p>

    ${applications.map(app => `
      <div class="applicant-card">
        <h3>${escapeHTML(app.name)}</h3>
        <p>Email: ${escapeHTML(app.email)}</p>
        <p>Phone: ${escapeHTML(app.phone)}</p>
        <p>Applied: ${new Date(app.appliedAt).toLocaleDateString()}</p>

        <div class="applicant-cover">
          <strong>Cover Letter</strong>
          <p>${escapeHTML(app.coverLetter || "No cover letter provided.")}</p>
        </div>

        <div class="applicant-status-control">
          <label for="status-${escapeHTML(app.id)}">Application Status</label>

          <select
            class="applicant-status-select"
            id="status-${escapeHTML(app.id)}"
            data-application-id="${escapeHTML(app.id)}">

            <option value="Pending" ${app.status === "Pending" ? "selected" : ""}>Pending</option>
            <option value="Accepted" ${app.status === "Accepted" ? "selected" : ""}>Accepted</option>
            <option value="Rejected" ${app.status === "Rejected" ? "selected" : ""}>Rejected</option>
          </select>
        </div>
      </div>
    `).join("")}
  `;

  document.getElementById("applicants-panel").scrollIntoView({
    behavior: "smooth"
  });
}

// Update applicant status
document.getElementById("employer-applicants").addEventListener("change", function(event) {
  const select = event.target.closest(".applicant-status-select");

  if (!select) return;

  const applicationId = select.dataset.applicationId;
  const applications = getApplications();

  const application = applications.find(
    app => String(app.id) === String(applicationId)
  );

  if (!application) return;

  application.status = select.value;

  saveApplications(applications);
  displayEmployerStats();
});

// Logout
function handleEmployerLogout(event) {
  event.preventDefault();
  logoutUser();
  window.location.href = "../login.html";
}

document.getElementById("logout-link").addEventListener(
  "click",
  handleEmployerLogout
);

// Mobile navigation
document.getElementById("menu-toggle").addEventListener("click", function() {
  document.getElementById("main-nav").classList.toggle("show-menu");
});
