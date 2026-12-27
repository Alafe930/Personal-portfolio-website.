
document.addEventListener("DOMContentLoaded", function () {

    var settingsForm = document.getElementById("settings-form");
    var feedback = document.getElementById("settings-feedback");

    var schoolName = document.getElementById("school-name");
    var schoolEmail = document.getElementById("school-email");
    var schoolPhone = document.getElementById("school-phone");
    var schoolAddress = document.getElementById("school-address");

    var academicSession = document.getElementById("academic-session");
    var academicTerm = document.getElementById("academic-term");

    var adminName = document.getElementById("admin-name");
    var adminEmail = document.getElementById("admin-email");

    var currentUser = null;

    try {
        currentUser = JSON.parse(
            localStorage.getItem("edumanageUser")
        );
    } catch (error) {
        currentUser = null;
    }

    // LOAD ADMIN INFORMATION

    if (currentUser) {
        var name = currentUser.name || currentUser.fullName || "Administrator";
        var email = currentUser.email || "";

        document.getElementById("header-user-name").textContent = name;
        document.getElementById("sidebar-user-name").textContent = name;
        document.getElementById("profile-avatar").textContent =
            name.charAt(0).toUpperCase();

        adminName.value = name;
        adminEmail.value = email;
    }

    // LOAD SAVED SETTINGS

    var savedSettings = {};

    try {
        savedSettings = JSON.parse(
            localStorage.getItem("edumanageSettings")
        ) || {};
    } catch (error) {
        savedSettings = {};
    }

    schoolName.value = savedSettings.schoolName || "";
    schoolEmail.value = savedSettings.schoolEmail || "";
    schoolPhone.value = savedSettings.schoolPhone || "";
    schoolAddress.value = savedSettings.schoolAddress || "";

    academicSession.value = savedSettings.academicSession || "";
    academicTerm.value = savedSettings.academicTerm || "";

    // SAVE SETTINGS

    settingsForm.addEventListener("submit", function (event) {

        event.preventDefault();

        var settings = {
            schoolName: schoolName.value.trim(),
            schoolEmail: schoolEmail.value.trim(),
            schoolPhone: schoolPhone.value.trim(),
            schoolAddress: schoolAddress.value.trim(),

            academicSession: academicSession.value.trim(),
            academicTerm: academicTerm.value,

            adminName: adminName.value.trim(),
            adminEmail: adminEmail.value.trim()
        };

        localStorage.setItem(
            "edumanageSettings",
            JSON.stringify(settings)
        );

        feedback.textContent = "Settings saved successfully.";
        feedback.style.color = "#087e51";

        // Update the current administrator's display name.

        if (currentUser) {
            currentUser.name = settings.adminName;
            currentUser.email = settings.adminEmail;

            localStorage.setItem(
                "edumanageUser",
                JSON.stringify(currentUser)
            );

            document.getElementById("header-user-name").textContent =
                settings.adminName;

            document.getElementById("sidebar-user-name").textContent =
                settings.adminName;

            document.getElementById("profile-avatar").textContent =
                settings.adminName.charAt(0).toUpperCase();
        }

    });

    // FOOTER YEAR

    document.getElementById("footer-year").textContent =
        new Date().getFullYear();

    // LOGOUT

    document.getElementById("logout-button").addEventListener("click", function () {
        localStorage.removeItem("edumanageUser");
        window.location.href = "login.html";
    });

});


