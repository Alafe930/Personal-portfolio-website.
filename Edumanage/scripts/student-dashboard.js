
document.addEventListener("DOMContentLoaded", function () {

    // Check logged-in user
    var loggedInUser = localStorage.getItem("edumanageUser");

    if (!loggedInUser) {
        window.location.href = "login.html";
        return;
    }

    var user;

    try {
        user = JSON.parse(loggedInUser);
    } catch (error) {
        localStorage.removeItem("edumanageUser");
        window.location.href = "login.html";
        return;
    }

    if (user.role !== "student") {
        window.location.href = "login.html";
        return;
    }

    // Retrieve saved records
    var students = JSON.parse(localStorage.getItem("edumanageStudents")) || [];
    var results = JSON.parse(localStorage.getItem("edumanageResults")) || [];

    // Find student's profile using their email
    var student = null;

    for (var i = 0; i < students.length; i++) {
        if (
            students[i].email &&
            user.email &&
            students[i].email.toLowerCase() === user.email.toLowerCase()
        ) {
            student = students[i];
            break;
        }
    }

    if (!student) {
        alert("Your student profile could not be found. Please contact the school administrator.");
        return;
    }

    // Display student information
    document.getElementById("student-name").textContent = student.name;
    document.getElementById("student-class").textContent =
        "Class: " + student.studentClass;

    document.getElementById("profile-name").textContent = student.name;
    document.getElementById("profile-admission").textContent = student.admission;
    document.getElementById("profile-class").textContent = student.studentClass;
    document.getElementById("profile-gender").textContent = student.gender || "Not specified";
    document.getElementById("profile-email").textContent = student.email || "Not provided";

    document.getElementById("student-avatar").textContent =
        student.name.charAt(0).toUpperCase();

    document.getElementById("year").textContent = new Date().getFullYear();

    // Selectors
    var termSelect = document.getElementById("term-select");
    var sessionSelect = document.getElementById("session-select");
    var resultsTable = document.getElementById("student-results");

    // Find academic sessions belonging to this student
    function loadSessions() {

        var sessions = [];

        for (var i = 0; i < results.length; i++) {
            if (
                results[i].admission === student.admission &&
                sessions.indexOf(results[i].session) === -1
            ) {
                sessions.push(results[i].session);
            }
        }

        sessions.sort();

        sessionSelect.innerHTML = '<option value="">Select Session</option>';

        for (var j = 0; j < sessions.length; j++) {
            var option = document.createElement("option");
            option.value = sessions[j];
            option.textContent = sessions[j];
            sessionSelect.appendChild(option);
        }
    }

    // Display results for selected term and session
    function loadResults() {

        var selectedTerm = termSelect.value;
        var selectedSession = sessionSelect.value;

        resultsTable.innerHTML = "";

        var studentResults = [];
        var totalScore = 0;

        if (!selectedSession) {
            resultsTable.innerHTML =
                '<tr><td colspan="6">Please select an academic session.</td></tr>';

            updateSummary(0, 0);
            return;
        }

        for (var i = 0; i < results.length; i++) {

            if (
                results[i].admission === student.admission &&
                results[i].term === selectedTerm &&
                results[i].session === selectedSession
            ) {
                studentResults.push(results[i]);
            }
        }

        if (studentResults.length === 0) {
            resultsTable.innerHTML =
                '<tr><td colspan="6">No results available for this term.</td></tr>';

            updateSummary(0, 0);
            return;
        }

        for (var j = 0; j < studentResults.length; j++) {

            var result = studentResults[j];

            totalScore += Number(result.total);

            var row = document.createElement("tr");

            row.innerHTML =
                "<td>" + escapeHTML(result.subject) + "</td>" +
                "<td>" + Number(result.test).toFixed(1) + "</td>" +
                "<td>" + Number(result.exam).toFixed(1) + "</td>" +
                "<td>" + Number(result.total).toFixed(1) + "</td>" +
                "<td>" + escapeHTML(result.grade) + "</td>" +
                "<td>" + escapeHTML(result.remark) + "</td>";

            resultsTable.appendChild(row);
        }

        var average = totalScore / studentResults.length;

        updateSummary(studentResults.length, totalScore, average);
    }

    // Update academic summary
    function updateSummary(count, total, average) {

        document.getElementById("subject-count").textContent = count;
        document.getElementById("total-score").textContent = total.toFixed(1);

        if (average === undefined) {
            average = 0;
        }

        document.getElementById("average-score").textContent =
            average.toFixed(2) + "%";
    }

    // Escape HTML
    function escapeHTML(value) {

        return String(value).replace(/[&<>"']/g, function (character) {

            var entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            };

            return entities[character];
        });
    }

    // Listen for selection changes
    termSelect.addEventListener("change", loadResults);
    sessionSelect.addEventListener("change", loadResults);

    // Logout
    document.getElementById("logout-button").addEventListener("click", function () {

        localStorage.removeItem("edumanageUser");

        window.location.href = "login.html";
    });

    // Initialize dashboard
    loadSessions();

});


