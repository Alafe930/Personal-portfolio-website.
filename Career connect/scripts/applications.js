
/* =================================
   APPLICATION MANAGEMENT SYSTEM
================================= */

// GET ALL APPLICATIONS

function getApplications() {

  return JSON.parse(
    localStorage.getItem("careerconnect_applications")
  ) || [];

}


// SAVE APPLICATIONS

function saveApplications(applications) {

  localStorage.setItem(
    "careerconnect_applications",
    JSON.stringify(applications)
  );

}


// SUBMIT A NEW APPLICATION

function submitApplication(application) {

  const applications = getApplications();

  // Prevent duplicate application
  const alreadyApplied = applications.some(app =>
    app.jobId === application.jobId &&
    app.email.toLowerCase() === application.email.toLowerCase()
  );

  if (alreadyApplied) {
    return {
      success: false,
      message: "You have already applied for this job."
    };
  }

  const newApplication = {

    id: Date.now(),

    ...application,

    status: "Pending",

    appliedAt: new Date().toISOString()

  };

  applications.push(newApplication);

  saveApplications(applications);

  return {
    success: true,
    message: "Your application has been submitted successfully!"
  };

}
