
document.addEventListener("DOMContentLoaded", function () {

    var classSelect = document.getElementById("report-class");
    var studentSelect = document.getElementById("report-student");
    var reportForm = document.getElementById("report-form");
    var reportCard = document.getElementById("report-card");
    var studentDetails = document.getElementById("student-details");
    var reportResults = document.getElementById("report-results");
    var reportSummary = document.getElementById("report-summary");
    var printButton = document.getElementById("print-report");

    var students = JSON.parse(localStorage.getItem("edumanageStudents")) || [];
    var results = JSON.parse(localStorage.getItem("edumanageResults")) || [];
    var classes = JSON.parse(localStorage.getItem("edumanageClasses")) || [];

    // Populate class dropdown
    function loadClasses() {
        classSelect.innerHTML = '<option value="">Select Class</option>';

        var classNames = ["JSS1", "JSS2", "JSS3", "SS1", "SS2", "SS3"];

        for (var i = 0; i < classNames.length; i++) {
            var option = document.createElement("option");
            option.value = classNames[i];
            option.textContent = classNames[i];
            classSelect.appendChild(option);
        }
    }

    // Populate students based on selected class
    function loadStudents() {
        var selectedClass = classSelect.value;

        studentSelect.innerHTML = '<option value="">Select Student</option>';

        for (var i = 0; i < students.length; i++) {
            if (students[i].studentClass === selectedClass) {
                var option = document.createElement("option");
                option.value = students[i].admission;
                option.textContent = students[i].name + " (" + students[i].admission + ")";
                studentSelect.appendChild(option);
            }
        }
    }

    classSelect.addEventListener("change", function () {
        loadStudents();
        reportCard.style.display = "none";
    });

    // Generate report card
    reportForm.addEventListener("submit", function (event) {
        event.preventDefault();

        var selectedClass = classSelect.value;
        var selectedAdmission = studentSelect.value;
        var selectedTerm = document.getElementById("report-term").value;
        var selectedSession = document.getElementById("report-session").value;

        if (!selectedClass || !selectedAdmission || !selectedTerm || !selectedSession) {
            alert("Please select all report details.");
            return;
        }

        var student = null;

        for (var i = 0; i < students.length; i++) {
            if (students[i].admission === selectedAdmission) {
                student = students[i];
                break;
            }
        }

        if (!student) {
            alert("Student record not found.");
            return;
        }

        var studentResults = [];

        for (var j = 0; j < results.length; j++) {
            if (
                results[j].admission === selectedAdmission &&
                results[j].term === selectedTerm &&
                results[j].session === selectedSession
            ) {
                studentResults.push(results[j]);
            }
        }

        if (studentResults.length === 0) {
            alert("No results found for this student and selected term.");
            reportCard.style.display = "none";
            return;
        }

        // Display student information
        studentDetails.innerHTML =
            "<p><strong>Student Name:</strong> " + escapeHTML(student.name) + "</p>" +
            "<p><strong>Admission Number:</strong> " + escapeHTML(student.admission) + "</p>" +
            "<p><strong>Class:</strong> " + escapeHTML(student.studentClass) + "</p>" +
            "<p><strong>Gender:</strong> " + escapeHTML(student.gender || "Not specified") + "</p>" +
            "<p><strong>Term:</strong> " + escapeHTML(selectedTerm) + "</p>" +
            "<p><strong>Academic Session:</strong> " + escapeHTML(selectedSession) + "</p>";

        // Display subject results
        reportResults.innerHTML = "";

        var totalScore = 0;
        var highestScore = 0;
        var lowestScore = 100;

        for (var k = 0; k < studentResults.length; k++) {
            var result = studentResults[k];

            totalScore += Number(result.total);

            if (Number(result.total) > highestScore) {
                highestScore = Number(result.total);
            }

            if (Number(result.total) < lowestScore) {
                lowestScore = Number(result.total);
            }

            var row = document.createElement("tr");

            row.innerHTML =
                "<td>" + escapeHTML(result.subject) + "</td>" +
                "<td>" + Number(result.test).toFixed(1) + "</td>" +
                "<td>" + Number(result.exam).toFixed(1) + "</td>" +
                "<td>" + Number(result.total).toFixed(1) + "</td>" +
                "<td>" + escapeHTML(result.grade) + "</td>" +
                "<td>" + escapeHTML(result.remark) + "</td>";

            reportResults.appendChild(row);
        }

        // Calculate summary
        var average = totalScore / studentResults.length;

        reportSummary.innerHTML =
            "<p><strong>Number of Subjects:</strong> " + studentResults.length + "</p>" +
            "<p><strong>Total Score:</strong> " + totalScore.toFixed(1) + "</p>" +
            "<p><strong>Average Score:</strong> " + average.toFixed(2) + "%</p>" +
            "<p><strong>Highest Score:</strong> " + highestScore.toFixed(1) + "</p>" +
            "<p><strong>Lowest Score:</strong> " + lowestScore.toFixed(1) + "</p>";

        reportCard.style.display = "block";
    });

    // Print report card
    printButton.addEventListener("click", function () {
        window.print();
    });

    // Escape HTML to prevent saved text being interpreted as markup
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

    loadClasses();

});


