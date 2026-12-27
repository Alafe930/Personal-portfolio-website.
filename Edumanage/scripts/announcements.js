
document.addEventListener("DOMContentLoaded", function () {

    // Check administrator login
    var currentUser = JSON.parse(localStorage.getItem("edumanageUser"));

    if (!currentUser || currentUser.role !== "administrator") {
        window.location.href = "login.html";
        return;
    }

    // Load saved announcements
    var announcements = JSON.parse(
        localStorage.getItem("edumanageAnnouncements")
    ) || [];

    // HTML elements
    var form = document.getElementById("announcement-form");
    var titleInput = document.getElementById("announcement-title");
    var audienceInput = document.getElementById("announcement-audience");
    var messageInput = document.getElementById("announcement-message");
    var feedback = document.getElementById("announcement-feedback");
    var announcementList = document.getElementById("announcement-list");
    var searchInput = document.getElementById("announcement-search");

    var headerName = document.getElementById("header-user-name");
    var sidebarName = document.getElementById("sidebar-user-name");
    var avatar = document.getElementById("profile-avatar");
    var footerYear = document.getElementById("footer-year");
    var logoutButton = document.getElementById("logout-button");

    // Display administrator information
    if (headerName) headerName.textContent = currentUser.name;
    if (sidebarName) sidebarName.textContent = currentUser.name;

    if (avatar) {
        avatar.textContent = currentUser.name.charAt(0).toUpperCase();
    }

    if (footerYear) {
        footerYear.textContent = new Date().getFullYear();
    }

    // Logout
    if (logoutButton) {
        logoutButton.addEventListener("click", function () {
            localStorage.removeItem("edumanageUser");
            window.location.href = "login.html";
        });
    }

    // Save announcements
    function saveAnnouncements() {
        localStorage.setItem(
            "edumanageAnnouncements",
            JSON.stringify(announcements)
        );
    }

    // Protect displayed text from HTML injection
    function escapeHTML(value) {
        return String(value || "").replace(/[&<>"']/g, function (character) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            }[character];
        });
    }

    // Display announcements
    function displayAnnouncements(searchTerm) {

        var filteredAnnouncements = announcements.filter(function (item) {

            var searchText = (
                item.title + " " +
                item.message + " " +
                item.audience
            ).toLowerCase();

            return searchText.indexOf(searchTerm.toLowerCase()) !== -1;
        });

        if (filteredAnnouncements.length === 0) {
            announcementList.innerHTML =
                '<p class="empty-announcements">No announcements found.</p>';
            return;
        }

        announcementList.innerHTML = "";

        // Newest announcement first
        filteredAnnouncements.sort(function (a, b) {
            return b.id - a.id;
        });

        filteredAnnouncements.forEach(function (item) {

            var card = document.createElement("div");
            card.className = "announcement-card";

            var date = new Date(item.date).toLocaleString();

            card.innerHTML =
                "<h3>" + escapeHTML(item.title) + "</h3>" +

                '<div class="announcement-meta">' +
                    '<span class="audience-tag">' +
                        escapeHTML(item.audience) +
                    '</span>' +
                    "<span>" + escapeHTML(date) + "</span>" +
                "</div>" +

                "<p>" + escapeHTML(item.message).replace(/\n/g, "<br>") + "</p>" +

                '<button class="delete-announcement" data-id="' +
                    escapeHTML(item.id) +
                '" type="button">Delete Announcement</button>';

            announcementList.appendChild(card);
        });
    }

    // Publish announcement
    form.addEventListener("submit", function (event) {

        event.preventDefault();

        var title = titleInput.value.trim();
        var audience = audienceInput.value;
        var message = messageInput.value.trim();

        feedback.style.color = "#e74c3c";

        if (!title || !audience || !message) {
            feedback.textContent = "Please complete all fields.";
            return;
        }

        var newAnnouncement = {
            id: Date.now(),
            title: title,
            audience: audience,
            message: message,
            author: currentUser.name,
            date: new Date().toISOString()
        };

        announcements.push(newAnnouncement);

        saveAnnouncements();

        form.reset();

        feedback.style.color = "#10a36b";
        feedback.textContent = "Announcement published successfully!";

        displayAnnouncements("");
    });

    // Search announcements
    searchInput.addEventListener("input", function () {
        displayAnnouncements(searchInput.value.trim());
    });

    // Delete announcements
    announcementList.addEventListener("click", function (event) {

        if (event.target.classList.contains("delete-announcement")) {

            var announcementId = event.target.getAttribute("data-id");

            if (confirm("Are you sure you want to delete this announcement?")) {

                announcements = announcements.filter(function (item) {
                    return String(item.id) !== announcementId;
                });

                saveAnnouncements();

                displayAnnouncements(searchInput.value.trim());
            }
        }
    });

    // Initial display
    displayAnnouncements("");

});


