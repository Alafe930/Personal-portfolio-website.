
document.addEventListener("DOMContentLoaded", function () {

    // CHECK PARENT LOGIN
    var savedUser = localStorage.getItem("edumanageUser");

    if (!savedUser) {
        window.location.href = "login.html";
        return;
    }

    var currentUser;

    try {
        currentUser = JSON.parse(savedUser);
    } catch (error) {
        localStorage.removeItem("edumanageUser");
        window.location.href = "login.html";
        return;
    }

    if (!currentUser || currentUser.role !== "parent") {
        window.location.href = "login.html";
        return;
    }

    // GET ELEMENTS
    // GET ELEMENTS
var childSelect = document.getElementById("child-select");
var termSelect = document.getElementById("term-select");
var sessionSelect = document.getElementById("session-select");
var resultList = document.getElementById("result-list");
var printButton = document.getElementById("print-button");
    // LOAD DATA
    var students = [];
    var results = [];

    try {
        students = JSON.parse(localStorage.getItem("edumanageStudents")) || [];
        results = JSON.parse(localStorage.getItem("edumanageResults")) || [];
    } catch (error) {
        students = [];
        results = [];
    }

    // PARENT DETAILS
    var parentName = currentUser.name || "Parent";

    document.getElementById("parent-name").textContent = parentName;
    document.getElementById("parent-header-name").textContent = parentName;
    document.getElementById("parent-avatar").textContent =
        parentName.charAt(0).toUpperCase();

    document.getElementById("footer-year").textContent =
        new Date().getFullYear();

    // FIND CHILDREN USING PARENT EMAIL
    var parentEmail = (currentUser.email || "").toLowerCase().trim();

    var children = students.filter(function (student) {
        return (student.parentEmail || "").toLowerCase().trim() === parentEmail;
    });

    function showMessage(message) {
        resultList.innerHTML = "";

        var row = document.createElement("tr");
        var cell = document.createElement("td");

        cell.colSpan = 6;
        cell.textContent = message;

        row.appendChild(cell);
        resultList.appendChild(row);
    }

    function resetSummary() {
        document.getElementById("subject-count").textContent = "0";
        document.getElementById("total-score").textContent = "0";
        document.getElementById("average-score").textContent = "0%";
    }

    function resetProfile() {
        document.getElementById("child-name").textContent = "-";
        document.getElementById("child-admission").textContent = "-";
        document.getElementById("child-class").textContent = "-";
        document.getElementById("child-gender").textContent = "-";
        document.getElementById("child-parent").textContent = "-";
    }

    // DISPLAY STUDENT PROFILE
    function displayProfile(student) {

        document.getElementById("child-name").textContent = student.name;
        document.getElementById("child-admission").textContent = student.admission;
        document.getElementById("child-class").textContent = student.studentClass;
        document.getElementById("child-gender").textContent = student.gender;
        document.getElementById("child-parent").textContent = student.parent;
    }

    // LOAD AVAILABLE SESSIONS FOR SELECTED CHILD
    function loadSessions() {

        var selectedAdmission = childSelect.value;

        var childResults = results.filter(function (result) {
            return result.admission === selectedAdmission;
        });

        var sessions = [];

        childResults.forEach(function (result) {
            if (result.session && sessions.indexOf(result.session) === -1) {
                sessions.push(result.session);
            }
        });

        sessions.sort();

        sessionSelect.innerHTML = "";

        if (sessions.length === 0) {
            var emptyOption = document.createElement("option");
            emptyOption.value = "";
            emptyOption.textContent = "No sessions available";
            sessionSelect.appendChild(emptyOption);
        } else {
            sessions.forEach(function (session) {
                var option = document.createElement("option");
                option.value = session;
                option.textContent = session;
                sessionSelect.appendChild(option);
            });
        }

        displayResults();
    }

    // DISPLAY RESULTS
    function displayResults() {

        var selectedAdmission = childSelect.value;
        var selectedTerm = termSelect.value;
        var selectedSession = sessionSelect.value;

        var childResults = results.filter(function (result) {
            return result.admission === selectedAdmission &&
                   result.term === selectedTerm &&
                   result.session === selectedSession;
        });

        resultList.innerHTML = "";

        if (childResults.length === 0) {
            showMessage("No results are available for this term and session.");
            resetSummary();
            return;
        }

        var totalScore = 0;

        childResults.forEach(function (result) {

            totalScore += Number(result.total) || 0;

            var row = document.createElement("tr");

            var values = [
                result.subject,
                result.test,
                result.exam,
                result.total,
                result.grade,
                result.remark
            ];

            values.forEach(function (value) {
                var cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            resultList.appendChild(row);
        });

        var subjectCount = childResults.length;
        var average = totalScore / subjectCount;

        document.getElementById("subject-count").textContent = subjectCount;
        document.getElementById("total-score").textContent = totalScore;
        document.getElementById("average-score").textContent =
            average.toFixed(1) + "%";
    }

    // POPULATE CHILD SELECTOR
    childSelect.innerHTML = "";

    if (children.length === 0) {

        var noChildOption = document.createElement("option");
        noChildOption.value = "";
        noChildOption.textContent = "No student linked to this account";

        childSelect.appendChild(noChildOption);
        childSelect.disabled = true;

        resetProfile();
        resetSummary();

        showMessage(
            "No student record is linked to this parent email. Please contact the school administrator."
        );

        document.getElementById("result-message").textContent =
            "Logged in as: " + parentEmail;

    } else {

        children.forEach(function (student) {

            var option = document.createElement("option");

            option.value = student.admission;
            option.textContent = student.name + " (" + student.admission + ")";

            childSelect.appendChild(option);
        });

        childSelect.addEventListener("change", function () {
            var selectedStudent = children.find(function (student) {
                return student.admission === childSelect.value;
            });

            if (selectedStudent) {
                displayProfile(selectedStudent);
            }

            loadSessions();
        });

        var firstStudent = children[0];

        displayProfile(firstStudent);
        loadSessions();
    }

    // FILTER EVENTS
    termSelect.addEventListener("change", displayResults);
    sessionSelect.addEventListener("change", displayResults);

    // PRINT RESULTS
    printButton.addEventListener("click", function() {
    if (!childSelect.value) {
        alert("Please select a child first.");
        return;
    }

    window.print();
});

    // LOGOUT
    document.getElementById("logout-button").addEventListener("click", function () {
        localStorage.removeItem("edumanageUser");
        window.location.href = "login.html";
    });

});


