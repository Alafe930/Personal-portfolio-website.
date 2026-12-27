
document.addEventListener("DOMContentLoaded", function () {

    // 1. CHECK LOGIN SESSION
    var savedUser = localStorage.getItem("edumanageUser");

    if (!savedUser) {
        window.location.href = "login.html";
        return;
    }

    var user;

    try {
        user = JSON.parse(savedUser);
    } catch (error) {
        localStorage.removeItem("edumanageUser");
        window.location.href = "login.html";
        return;
    }

    // 2. CHECK ADMINISTRATOR ROLE
    if (!user || user.role !== "administrator") {
        alert("Access denied. Administrator login required.");
        window.location.href = "login.html";
        return;
    }

    // 3. GET USER NAME
    var userName = user.name || user.fullName || "Administrator";
    var initial = userName.charAt(0).toUpperCase();

    // 4. DISPLAY USER INFORMATION
    var welcomeName = document.getElementById("welcome-user-name");
    var sidebarName = document.getElementById("sidebar-user-name");
    var profileAvatar = document.getElementById("profile-avatar");
    var headerAvatar = document.getElementById("header-avatar");

    if (welcomeName) {
        welcomeName.textContent = userName;
    }

    if (sidebarName) {
        sidebarName.textContent = userName;
    }

    if (profileAvatar) {
        profileAvatar.textContent = initial;
    }

    if (headerAvatar) {
        headerAvatar.textContent = initial;
    }

    // 5. DISPLAY CURRENT DATE
    var dateElement = document.getElementById("current-date");

    if (dateElement) {
        var today = new Date();

        dateElement.textContent = today.toLocaleDateString("en-NG", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });
    }

    // 6. DISPLAY CURRENT YEAR IN FOOTER
    var yearElement = document.getElementById("dashboard-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // 7. MOBILE SIDEBAR FUNCTIONALITY
    var sidebar = document.getElementById("sidebar");
    var toggleButton = document.getElementById("sidebar-toggle");
    var backdrop = document.getElementById("sidebar-backdrop");

    function openSidebar() {
        if (sidebar) {
            sidebar.classList.add("show-sidebar");
        }

        if (backdrop) {
            backdrop.classList.add("show-backdrop");
        }

        if (toggleButton) {
            toggleButton.textContent = "✕";
            toggleButton.setAttribute("aria-label", "Close navigation menu");
            toggleButton.setAttribute("aria-expanded", "true");
        }
    }

    function closeSidebar() {
        if (sidebar) {
            sidebar.classList.remove("show-sidebar");
        }

        if (backdrop) {
            backdrop.classList.remove("show-backdrop");
        }

        if (toggleButton) {
            toggleButton.textContent = "☰";
            toggleButton.setAttribute("aria-label", "Open navigation menu");
            toggleButton.setAttribute("aria-expanded", "false");
        }
    }

    if (toggleButton) {
        toggleButton.addEventListener("click", function () {
            if (sidebar && sidebar.classList.contains("show-sidebar")) {
                closeSidebar();
            } else {
                openSidebar();
            }
        });
    }

    if (backdrop) {
        backdrop.addEventListener("click", closeSidebar);
    }

    // Close sidebar after clicking a navigation link
    var navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(function (link) {
        link.addEventListener("click", closeSidebar);
    });

    // 8. LOGOUT FUNCTIONALITY
    var logoutButton = document.getElementById("logout-button");

    if (logoutButton) {
        logoutButton.addEventListener("click", function () {
            var confirmLogout = confirm("Are you sure you want to log out?");

            if (confirmLogout) {
                localStorage.removeItem("edumanageUser");
                window.location.href = "login.html";
            }
        });
    }

});
