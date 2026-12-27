
const profileUser = getCurrentUser();

if (!profileUser || profileUser.role !== "seeker") {
  window.location.href = "../login.html";
} else {
  loadProfile();
}

const profileForm = document.getElementById("profile-form");
const resumeInput = document.getElementById("profile-resume");
const profileMessage = document.getElementById("profile-message");

let existingResume = null;

// Load saved profile information
function loadProfile() {
  const users = getUsers();

  const account = users.find(
    user => user.email.toLowerCase() === profileUser.email.toLowerCase()
  );

  const profile = account?.profile || {};

  document.getElementById("profile-fullname").value =
    account?.name || profileUser.name || "";

  document.getElementById("profile-email").value =
    profileUser.email || "";

  document.getElementById("profile-phone").value =
    account?.phone || profileUser.phone || "";

  document.getElementById("profile-headline").value =
    profile.headline || "";

  document.getElementById("profile-summary").value =
    profile.summary || "";

  document.getElementById("profile-skills").value =
    profile.skills || "";

  document.getElementById("profile-education").value =
    profile.education || "";

  document.getElementById("profile-experience").value =
    profile.experience || "";

  existingResume = profile.resume || null;

  showCurrentResume();
}

// Display the saved CV filename
function showCurrentResume() {
  const resumeDisplay = document.getElementById("resume-current");

  if (existingResume) {
    resumeDisplay.textContent =
      "Current CV: " + existingResume.name;
  } else {
    resumeDisplay.textContent = "No CV uploaded yet.";
  }
}

// Read an uploaded file as a data URL
function readResume(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Could not read the CV file."));

    reader.readAsDataURL(file);
  });
}

// Save profile
profileForm.addEventListener("submit", async function(event) {
  event.preventDefault();

  profileMessage.className = "form-message";
  profileMessage.textContent = "";

  const users = getUsers();

  const accountIndex = users.findIndex(
    user => user.email.toLowerCase() === profileUser.email.toLowerCase()
  );

  if (accountIndex === -1) {
    profileMessage.textContent = "Your account could not be found.";
    profileMessage.classList.add("error");
    return;
  }

  const selectedFile = resumeInput.files[0];
  let resume = existingResume;

  if (selectedFile) {
    if (selectedFile.type !== "application/pdf" &&
        !selectedFile.name.toLowerCase().endsWith(".pdf")) {
      profileMessage.textContent = "Please upload a PDF file.";
      profileMessage.classList.add("error");
      return;
    }

    if (selectedFile.size > 1024 * 1024) {
      profileMessage.textContent = "Your CV must be 1 MB or smaller.";
      profileMessage.classList.add("error");
      return;
    }

    try {
      const fileData = await readResume(selectedFile);

      resume = {
        name: selectedFile.name,
        data: fileData
      };
    } catch (error) {
      profileMessage.textContent = error.message;
      profileMessage.classList.add("error");
      return;
    }
  }

  const updatedProfile = {
    headline: document.getElementById("profile-headline").value.trim(),
    summary: document.getElementById("profile-summary").value.trim(),
    skills: document.getElementById("profile-skills").value.trim(),
    education: document.getElementById("profile-education").value.trim(),
    experience: document.getElementById("profile-experience").value.trim(),
    resume: resume
  };

  users[accountIndex].name =
    document.getElementById("profile-fullname").value.trim();

  users[accountIndex].phone =
    document.getElementById("profile-phone").value.trim();

  users[accountIndex].profile = updatedProfile;

  try {
    saveUsers(users);

    // Update the currently logged-in account too
    const updatedSession = {
      ...profileUser,
      name: users[accountIndex].name,
      phone: users[accountIndex].phone
    };

    localStorage.setItem(
      "careerconnect_current_user",
      JSON.stringify(updatedSession)
    );

    profileMessage.textContent = "Your profile has been saved successfully.";
    profileMessage.classList.add("success");

    existingResume = resume;
    resumeInput.value = "";
    showCurrentResume();

  } catch (error) {
    profileMessage.textContent =
      "Unable to save. Your browser storage may be full.";
    profileMessage.classList.add("error");
  }
});

// Logout
document.getElementById("logout-link").addEventListener("click", function(event) {
  event.preventDefault();
  logoutUser();
  window.location.href = "../login.html";
});

// Mobile navigation
document.getElementById("menu-toggle").addEventListener("click", function() {
  document.getElementById("main-nav").classList.toggle("show-menu");
});
