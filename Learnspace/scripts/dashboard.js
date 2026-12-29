
/* =========================================
   LEARNSPACE DASHBOARD
========================================= */


/* =========================================
   GET ENROLLED COURSES
========================================= */

const getEnrolledCourses = () => {
    try {
        const savedCourses = localStorage.getItem("learnspaceEnrolled");

        if (!savedCourses) {
            return [];
        }

        const parsedCourses = JSON.parse(savedCourses);

        return Array.isArray(parsedCourses) ? parsedCourses : [];

    } catch (error) {
        console.error("Unable to load enrolled courses:", error);
        return [];
    }
};


/* =========================================
   HTML SECURITY HELPER
========================================= */

const escapeHTML = (value) => {
    return String(value ?? "").replace(/[&<>"']/g, (character) => {
        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return characters[character];
    });
};


/* =========================================
   GET COURSE PROGRESS
========================================= */

const getCourseProgress = (course) => {
    const progress = Number(course.progress) || 0;

    return Math.min(100, Math.max(0, progress));
};


/* =========================================
   DISPLAY ENROLLED COURSES
========================================= */

const displayDashboardCourses = (courses) => {

    const coursesContainer = document.getElementById("dashboardCourses");
    const emptyState = document.getElementById("dashboardEmpty");

    if (!coursesContainer || !emptyState) return;

    coursesContainer.innerHTML = "";

    if (courses.length === 0) {
        emptyState.style.display = "block";
        coursesContainer.style.display = "none";
        return;
    }

    emptyState.style.display = "none";
    coursesContainer.style.display = "grid";

    courses.forEach((course) => {

        const progress = getCourseProgress(course);

        const courseTitle = escapeHTML(course.title || "Untitled Course");
        const category = escapeHTML(course.category || "General");
        const instructor = escapeHTML(course.instructor || "LearnSpace Instructor");
        const duration = escapeHTML(course.duration || "Not specified");
        const lessons = escapeHTML(course.lessons ?? "0");

        const courseId = encodeURIComponent(course.id || "");

        const image = course.image
            ? escapeHTML(course.image)
            : "";

        const courseCard = document.createElement("article");

        courseCard.className = "dashboard-course-card";

        courseCard.innerHTML = `

            ${image ? `
                <img
                    src="${image}"
                    alt="${courseTitle}"
                    class="dashboard-course-image"
                    loading="lazy"
                >
            ` : `
                <div class="dashboard-course-image course-image-placeholder">
                    <i class="fas fa-book-open"></i>
                </div>
            `}

            <div class="dashboard-course-body">

                <span class="dashboard-course-category">
                    ${category}
                </span>

                <h3>${courseTitle}</h3>

                <p class="dashboard-course-instructor">
                    Instructor: ${instructor}
                </p>

                <div class="course-progress-heading">
                    <span>Course Progress</span>
                    <strong>${progress}%</strong>
                </div>

                <div
                    class="course-progress-track"
                    role="progressbar"
                    aria-valuenow="${progress}"
                    aria-valuemin="0"
                    aria-valuemax="100"
                >
                    <div
                        class="course-progress-fill"
                        style="width: ${progress}%"
                    ></div>
                </div>

                <div class="dashboard-course-meta">

                    <span>
                        <i class="fas fa-clock"></i>
                        ${duration}
                    </span>

                    <span>
                        <i class="fas fa-book"></i>
                        ${lessons} Lessons
                    </span>

                </div>

                <a
                    href="learn.html?id=${courseId}"
                    class="dashboard-course-button"
                >
                    ${progress >= 100 ? "Review Course" : "Continue Learning"}
                    <i class="fas fa-arrow-right"></i>
                </a>

            </div>

        `;

        coursesContainer.appendChild(courseCard);

    });

};


/* =========================================
   UPDATE DASHBOARD STATISTICS
========================================= */

const updateDashboardStatistics = (courses) => {

    const enrolledCount = courses.length;

    const completedCourses = courses.filter((course) => {
        return getCourseProgress(course) >= 100;
    });

    const completedCount = completedCourses.length;

    const enrolledElement = document.getElementById(
        "dashboardEnrolledCount"
    );

    const completedElement = document.getElementById(
        "dashboardCompletedCount"
    );

    const hoursElement = document.getElementById(
        "dashboardHours"
    );

    const certificatesElement = document.getElementById(
        "dashboardCertificates"
    );

    if (enrolledElement) {
        enrolledElement.textContent = enrolledCount;
    }

    if (completedElement) {
        completedElement.textContent = completedCount;
    }

    /*
       Learning time tracking has not been implemented yet.
       Keep this at zero rather than inventing learning hours.
    */

    if (hoursElement) {
        hoursElement.textContent = "0";
    }

    /*
       Certificate generation has not been implemented yet.
       Keep this at zero until certificates are actually issued.
    */

    const certificates = courses.filter(
    course => Number(course.progress) >= 100
).length;

const certificateElement = document.getElementById(
    "dashboardCertificates"
);

if (certificateElement) {
    certificateElement.textContent = certificates;
}

};


/* =========================================
   UPDATE ACHIEVEMENTS
========================================= */

const updateAchievements = (courses) => {

    const completedCourses = courses.filter((course) => {
        return getCourseProgress(course) >= 100;
    });

    const firstCourseBadge = document.getElementById(
        "firstCourseBadge"
    );

    const courseFinisherBadge = document.getElementById(
        "courseFinisherBadge"
    );

    const knowledgeBadge = document.getElementById(
        "knowledgeBadge"
    );


    if (firstCourseBadge) {

        const unlocked = courses.length >= 1;

        firstCourseBadge.textContent = unlocked ? "Unlocked" : "Locked";

        firstCourseBadge.classList.toggle("unlocked", unlocked);

    }


    if (courseFinisherBadge) {

        const unlocked = completedCourses.length >= 1;

        courseFinisherBadge.textContent = unlocked
            ? "Unlocked"
            : "Locked";

        courseFinisherBadge.classList.toggle("unlocked", unlocked);

    }


    if (knowledgeBadge) {

        const unlocked = courses.length >= 3;

        knowledgeBadge.textContent = unlocked ? "Unlocked" : "Locked";

        knowledgeBadge.classList.toggle("unlocked", unlocked);

    }

};


/* =========================================
   UPDATE LEARNING ACTIVITY
========================================= */

const updateLearningActivity = (courses) => {

    const activityElement = document.getElementById(
        "dashboardActivity"
    );

    if (!activityElement) return;

    if (courses.length === 0) {

        activityElement.textContent =
            "Your learning activity will appear here after you enrol in a course.";

        return;

    }

    const completedCourses = courses.filter((course) => {
        return getCourseProgress(course) >= 100;
    }).length;

    activityElement.textContent =
        `You have enrolled in ${courses.length} course(s) and completed ${completedCourses}. Keep learning and working towards your goals!`;

};


/* =========================================
   UPDATE LEARNER PROFILE DISPLAY
========================================= */

const updateLearnerProfile = () => {

    const savedName = localStorage.getItem("learnspaceUserName");

    const learnerName = savedName || "Learner";

    const welcomeName = document.getElementById("dashboardName");
    const profileName = document.getElementById("profileDisplayName");
    const profileAvatar = document.getElementById("profileAvatar");

    if (welcomeName) {
        welcomeName.textContent = learnerName;
    }

    if (profileName) {
        profileName.textContent = learnerName;
    }

    if (profileAvatar) {
        profileAvatar.textContent =
            learnerName.trim().charAt(0).toUpperCase() || "L";
    }

};


/* =========================================
   INITIALIZE DASHBOARD
========================================= */

const initializeDashboard = () => {

    const enrolledCourses = getEnrolledCourses();

    displayDashboardCourses(enrolledCourses);

    updateDashboardStatistics(enrolledCourses);

    updateAchievements(enrolledCourses);

    updateLearningActivity(enrolledCourses);

    updateLearnerProfile();

};


/* =========================================
   RUN DASHBOARD
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    initializeDashboard();

});



/* =================================
   EDIT LEARNER PROFILE
================================= */

const initializeProfileEditor = () => {
    const profileSection = document.getElementById("profile");

    if (!profileSection) return;

    const profileCard = profileSection.querySelector(".profile-card");

    if (!profileCard) return;

    // Create the edit button
    const editButton = document.createElement("button");

    editButton.type = "button";
    editButton.className = "profile-edit-button";
    editButton.innerHTML = '<i class="fas fa-pen"></i> Edit Profile';

    profileCard.appendChild(editButton);

    // Create the profile editor
    const profileModal = document.createElement("div");

    profileModal.className = "profile-modal";

    profileModal.innerHTML = `
        <div class="profile-modal-content">
            <div class="profile-modal-heading">
                <h3>Edit Your Profile</h3>
                <button type="button" class="profile-modal-close">
                    &times;
                </button>
            </div>

            <form id="profileEditForm">
                <label for="profileNameInput">Full Name</label>
                <input
                    type="text"
                    id="profileNameInput"
                    placeholder="Enter your full name"
                    required
                >

                <label for="profileEmailInput">Email Address</label>
                <input
                    type="email"
                    id="profileEmailInput"
                    placeholder="Enter your email address"
                >

                <div class="profile-modal-actions">
                    <button type="button" class="profile-cancel">
                        Cancel
                    </button>

                    <button type="submit" class="profile-save">
                        Save Changes
                    </button>
                </div>
            </form>
        </div>
    `;

    document.body.appendChild(profileModal);

    const nameInput = document.getElementById("profileNameInput");
    const emailInput = document.getElementById("profileEmailInput");
    const editForm = document.getElementById("profileEditForm");

    const closeButton = profileModal.querySelector(
        ".profile-modal-close"
    );

    const cancelButton = profileModal.querySelector(
        ".profile-cancel"
    );

    // Load saved profile information
    const savedName = localStorage.getItem("learnspaceUserName") || "";
    const savedEmail = localStorage.getItem("learnspaceUserEmail") || "";

    nameInput.value = savedName;
    emailInput.value = savedEmail;

    // Open editor
    editButton.addEventListener("click", () => {
        nameInput.value =
            localStorage.getItem("learnspaceUserName") || "";

        emailInput.value =
            localStorage.getItem("learnspaceUserEmail") || "";

        profileModal.classList.add("show");
    });

    // Close editor
    const closeModal = () => {
        profileModal.classList.remove("show");
    };

    closeButton.addEventListener("click", closeModal);
    cancelButton.addEventListener("click", closeModal);

    profileModal.addEventListener("click", (event) => {
        if (event.target === profileModal) {
            closeModal();
        }
    });

    // Save profile
    editForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const fullName = nameInput.value.trim();
        const email = emailInput.value.trim();

        if (!fullName) {
            alert("Please enter your full name.");
            return;
        }

        localStorage.setItem("learnspaceUserName", fullName);
        localStorage.setItem("learnspaceUserEmail", email);

        // Update displayed profile name
        const dashboardName = document.getElementById("dashboardName");
        const profileDisplayName = document.getElementById(
            "profileDisplayName"
        );
        const profileAvatar = document.getElementById("profileAvatar");

        if (dashboardName) {
            dashboardName.textContent = fullName;
        }

        if (profileDisplayName) {
            profileDisplayName.textContent = fullName;
        }

        if (profileAvatar) {
            profileAvatar.textContent = fullName.charAt(0).toUpperCase();
        }

        alert("Your profile has been updated successfully!");

        closeModal();
    });
};

document.addEventListener("DOMContentLoaded", initializeProfileEditor);
