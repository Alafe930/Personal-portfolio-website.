
document.addEventListener("DOMContentLoaded", function () {

    /* 1. CHECK LOGIN SESSION */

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

    if (user.role !== "teacher") {
        window.location.href = "login.html";
        return;
    }


    /* 2. LOAD SCHOOL RECORDS */

    var teachers = JSON.parse(localStorage.getItem("edumanageTeachers")) || [];
    var students = JSON.parse(localStorage.getItem("edumanageStudents")) || [];
    var classes = JSON.parse(localStorage.getItem("edumanageClasses")) || [];
    var subjects = JSON.parse(localStorage.getItem("edumanageSubjects")) || [];


    /* 3. FIND LOGGED-IN TEACHER */

    var teacher = null;

    for (var i = 0; i < teachers.length; i++) {

        if (
            teachers[i].email &&
            user.email &&
            teachers[i].email.toLowerCase() === user.email.toLowerCase()
        ) {
            teacher = teachers[i];
            break;
        }
    }

    if (!teacher) {
        alert("Your teacher profile could not be found. Please contact the school administrator.");
        return;
    }


    /* 4. DISPLAY TEACHER PROFILE */

    document.getElementById("teacher-name").textContent = teacher.name;

    document.getElementById("teacher-avatar").textContent =
        teacher.name.charAt(0).toUpperCase();

    document.getElementById("profile-name").textContent = teacher.name;

    document.getElementById("profile-id").textContent = teacher.staffId;

    document.getElementById("profile-email").textContent =
        teacher.email || "Not provided";

    document.getElementById("profile-phone").textContent =
        teacher.phone || "Not provided";

    document.getElementById("profile-subject").textContent =
        teacher.subject || "Not assigned";

    document.getElementById("profile-class").textContent =
        teacher.teacherClass || "Not assigned";

    document.getElementById("year").textContent =
        new Date().getFullYear();


    /* 5. FIND ASSIGNED CLASSES */

    var assignedClasses = [];

    for (var j = 0; j < classes.length; j++) {

        if (classes[j].teacherId === teacher.staffId) {

            assignedClasses.push(classes[j].name);

        }
    }

    // Include the class recorded directly on the teacher profile
    if (
        teacher.teacherClass &&
        assignedClasses.indexOf(teacher.teacherClass) === -1
    ) {
        assignedClasses.push(teacher.teacherClass);
    }


    /* 6. FIND ASSIGNED SUBJECTS */

    var assignedSubjects = [];

    for (var k = 0; k < subjects.length; k++) {

        if (subjects[k].teacherId === teacher.staffId) {

            if (assignedSubjects.indexOf(subjects[k].name) === -1) {
                assignedSubjects.push(subjects[k].name);
            }

        }
    }

    // Include the subject recorded directly on the teacher profile
    if (
        teacher.subject &&
        assignedSubjects.indexOf(teacher.subject) === -1
    ) {
        assignedSubjects.push(teacher.subject);
    }


    /* 7. COUNT STUDENTS IN ASSIGNED CLASSES */

    var assignedStudents = [];

    for (var m = 0; m < students.length; m++) {

        if (assignedClasses.indexOf(students[m].studentClass) !== -1) {

            assignedStudents.push(students[m]);

        }
    }


    /* 8. DISPLAY SUMMARY CARDS */

    document.getElementById("class-count").textContent =
        assignedClasses.length;

    document.getElementById("subject-count").textContent =
        assignedSubjects.length;

    document.getElementById("student-count").textContent =
        assignedStudents.length;


    /* 9. DISPLAY ASSIGNED CLASSES */

    var classTable = document.getElementById("assigned-classes");

    classTable.innerHTML = "";

    if (assignedClasses.length === 0) {

        classTable.innerHTML =
            '<tr><td colspan="3">No assigned classes available.</td></tr>';

    } else {

        for (var n = 0; n < assignedClasses.length; n++) {

            var className = assignedClasses[n];
            var classSubjects = [];

            for (var p = 0; p < subjects.length; p++) {

                if (
                    subjects[p].teacherId === teacher.staffId &&
                    subjects[p].subjectClass === className
                ) {
                    classSubjects.push(subjects[p].name);
                }
            }

            // Use teacher profile subject as a fallback
            if (
                classSubjects.length === 0 &&
                teacher.teacherClass === className &&
                teacher.subject
            ) {
                classSubjects.push(teacher.subject);
            }

            var classStudentCount = 0;

            for (var q = 0; q < students.length; q++) {

                if (students[q].studentClass === className) {
                    classStudentCount++;
                }
            }

            var row = document.createElement("tr");

            row.innerHTML =
                "<td>" + escapeHTML(className) + "</td>" +
                "<td>" + escapeHTML(
                    classSubjects.length > 0 ?
                    classSubjects.join(", ") : "Not assigned"
                ) + "</td>" +
                "<td>" + classStudentCount + "</td>";

            classTable.appendChild(row);
        }
    }


    /* 10. DISPLAY ASSIGNED STUDENTS */

    var studentTable = document.getElementById("teacher-students");

    var searchInput = document.getElementById("student-search");

    function displayStudents(searchTerm) {

        studentTable.innerHTML = "";

        var displayedCount = 0;

        for (var r = 0; r < assignedStudents.length; r++) {

            var currentStudent = assignedStudents[r];

            var searchText = (
                currentStudent.name + " " +
                currentStudent.admission + " " +
                currentStudent.studentClass
            ).toLowerCase();

            if (searchText.indexOf(searchTerm.toLowerCase()) === -1) {
                continue;
            }

            var row = document.createElement("tr");

            row.innerHTML =
                "<td>" + escapeHTML(currentStudent.admission) + "</td>" +
                "<td>" + escapeHTML(currentStudent.name) + "</td>" +
                "<td>" + escapeHTML(currentStudent.studentClass) + "</td>";

            studentTable.appendChild(row);

            displayedCount++;
        }

        if (displayedCount === 0) {

            studentTable.innerHTML =
                '<tr><td colspan="3">No matching students found.</td></tr>';

        }
    }

    // Initial student display
    displayStudents("");

    // Student search
    searchInput.addEventListener("input", function () {

        displayStudents(searchInput.value.trim());

    });


    /* 11. LOGOUT */

    document.getElementById("logout-button").addEventListener("click", function () {

        localStorage.removeItem("edumanageUser");

        window.location.href = "login.html";

    });


    /* 12. ESCAPE HTML */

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

});


