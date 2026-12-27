
/* =================================
   JOB DETAILS PAGE
================================= */

// GET JOB ID FROM URL

const params = new URLSearchParams(window.location.search);

const jobId = params.get("id");

const selectedJob = getJobById(jobId);

const detailsContainer =
  document.getElementById("job-details-content");


// DISPLAY JOB DETAILS

function displayJobDetails() {

  if (!selectedJob) {

    detailsContainer.innerHTML = `
      <div class="details-main">
        <h2>Job Not Found</h2>
        <p>This job may have been removed or the link is incorrect.</p>
        <a href="jobs.html" class="apply-button">
          Browse Available Jobs
        </a>
      </div>
    `;

    return;
  }

  detailsContainer.innerHTML = `

    <div class="details-layout">

      <main class="details-main">

        <div class="details-company">

          <div class="company-icon">
            ${selectedJob.company.charAt(0)}
          </div>

          <div>
            <h1>${selectedJob.title}</h1>
            <p>${selectedJob.company}</p>
          </div>

        </div>

        <div class="details-tags">
          <span>${selectedJob.category}</span>
          <span>${selectedJob.type}</span>
          <span>${selectedJob.experience}</span>
        </div>

        <h2>Job Description</h2>

        <p>${selectedJob.description}</p>

        <h2>Job Requirements</h2>

        <ul>
          ${selectedJob.requirements.map(requirement =>
            `<li>${requirement}</li>`
          ).join("")}
        </ul>

      </main>


      <aside class="details-sidebar">

        <h3>Job Overview</h3>

        <div class="sidebar-item">
          <small>Location</small>
          <strong>${selectedJob.location}</strong>
        </div>

        <div class="sidebar-item">
          <small>Salary</small>
          <strong>${selectedJob.salary}</strong>
        </div>

        <div class="sidebar-item">
          <small>Employment Type</small>
          <strong>${selectedJob.type}</strong>
        </div>

        <div class="sidebar-item">
          <small>Experience</small>
          <strong>${selectedJob.experience}</strong>
        </div>

        <div class="sidebar-item">
          <small>Date Posted</small>
          <strong>${selectedJob.posted}</strong>
        </div>

        <button class="apply-button" id="open-application">
          Apply for This Job
        </button>

      </aside>

    </div>

  `;

  document.getElementById("open-application")
    .addEventListener("click", openApplicationModal);

}


// INITIALIZE

displayJobDetails();


// APPLICATION MODAL

const applicationModal =
  document.getElementById("application-modal");

const applicationForm =
  document.getElementById("application-form");

const closeModal =
  document.getElementById("close-modal");


function openApplicationModal() {

  applicationModal.classList.add("show");

}


function closeApplicationModal() {

  applicationModal.classList.remove("show");

}


closeModal.addEventListener(
  "click",
  closeApplicationModal
);


// CLOSE WHEN CLICKING OUTSIDE THE MODAL

applicationModal.addEventListener("click", event => {

  if (event.target === applicationModal) {
    closeApplicationModal();
  }

});


// HANDLE APPLICATION SUBMISSION

applicationForm.addEventListener("submit", event => {

  event.preventDefault();

  if (!selectedJob) return;

  const application = {

    jobId: selectedJob.id,

    jobTitle: selectedJob.title,

    company: selectedJob.company,

    name: document.getElementById("applicant-name").value.trim(),

    email: document.getElementById("applicant-email").value.trim(),

    phone: document.getElementById("applicant-phone").value.trim(),

    coverLetter: document.getElementById("applicant-cover").value.trim()

  };


  const result = submitApplication(application);

  const message =
    document.getElementById("application-message");

  message.textContent = result.message;

  message.style.color =
    result.success ? "#10865b" : "#d93636";


  if (result.success) {

    applicationForm.reset();

    setTimeout(() => {

      closeApplicationModal();

      message.textContent = "";

    }, 1800);

  }

});

