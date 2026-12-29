
/* =================================
   LEARNSPACE CERTIFICATES
================================= */

const params = new URLSearchParams(window.location.search);
const courseId = params.get("id");

const enrolledCourses = JSON.parse(
    localStorage.getItem("learnspaceEnrolled") || "[]"
);

const course = enrolledCourses.find(
    item => item.id === courseId
);

const studentName =
    localStorage.getItem("learnspaceUserName") || "Learner";

const certificateMessage = document.getElementById(
    "certificateMessage"
);

const downloadButton = document.getElementById(
    "downloadCertificate"
);

const showCertificateMessage = (message) => {
    certificateMessage.textContent = message;
};

const initializeCertificate = () => {

    if (!course) {
        showCertificateMessage(
            "Course not found. Please return to your dashboard."
        );

        downloadButton.disabled = true;
        return;
    }

    const completed = Array.isArray(course.completedLessons)
        ? course.completedLessons.length
        : 0;

    const progress = Number(course.progress) || 0;

    if (progress < 100) {
        showCertificateMessage(
            "You must complete every lesson before receiving this certificate."
        );

        downloadButton.disabled = true;
        return;
    }

    document.getElementById("certificateStudent").textContent =
        studentName;

    document.getElementById("certificateCourse").textContent =
        course.title;

    document.getElementById("certificateDate").textContent =
        new Date().toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    showCertificateMessage(
        "Congratulations! Your course certificate is ready."
    );
};


// Download using the browser print dialog
downloadButton.addEventListener("click", () => {
    window.print();
});

document.addEventListener(
    "DOMContentLoaded",
    initializeCertificate
);

initializeCertificate();


