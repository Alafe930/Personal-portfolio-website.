
document.addEventListener("DOMContentLoaded", function () {
    var currentUser = JSON.parse(localStorage.getItem("edumanageUser"));

    if (!currentUser || currentUser.role !== "administrator") {
        window.location.href = "login.html";
        return;
    }

    var timetable = JSON.parse(localStorage.getItem("edumanageTimetable")) || [];
    var teachers = JSON.parse(localStorage.getItem("edumanageTeachers")) || [];
    var subjects = JSON.parse(localStorage.getItem("edumanageSubjects")) || [];

    var form = document.getElementById("timetable-form");
    var classInput = document.getElementById("timetable-class");
    var dayInput = document.getElementById("timetable-day");
    var subjectInput = document.getElementById("timetable-subject");
    var teacherInput = document.getElementById("timetable-teacher");
    var startInput = document.getElementById("timetable-start");
    var endInput = document.getElementById("timetable-end");

    var viewClass = document.getElementById("view-class");
    var timetableList = document.getElementById("timetable-list");
    var message = document.getElementById("timetable-message");

    var headerName = document.getElementById("header-user-name");
    var sidebarName = document.getElementById("sidebar-user-name");
    var avatar = document.getElementById("profile-avatar");
    var footerYear = document.getElementById("footer-year");
    var logoutButton = document.getElementById("logout-button");

    var days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

    if (headerName) headerName.textContent = currentUser.name;
    if (sidebarName) sidebarName.textContent = currentUser.name;
    if (avatar) avatar.textContent = currentUser.name.charAt(0).toUpperCase();
    if (footerYear) footerYear.textContent = new Date().getFullYear();

    if (logoutButton) {
        logoutButton.addEventListener("click", function () {
            localStorage.removeItem("edumanageUser");
            window.location.href = "login.html";
        });
    }

    function saveTimetable() {
        localStorage.setItem("edumanageTimetable", JSON.stringify(timetable));
    }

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

    function loadSubjects() {
        subjectInput.innerHTML = '<option value="">Select Subject</option>';

        subjects.forEach(function (subject) {
            var name = subject.name || subject.subjectName;

            if (name) {
                var option = document.createElement("option");
                option.value = name;
                option.textContent = name;
                subjectInput.appendChild(option);
            }
        });
    }

    function loadTeachers() {
        teacherInput.innerHTML = '<option value="">Select Teacher</option>';

        teachers.forEach(function (teacher) {
            var option = document.createElement("option");
            option.value = teacher.staffId || teacher.id || teacher.name;
            option.textContent = teacher.name;
            teacherInput.appendChild(option);
        });
    }

    function loadClasses() {
        viewClass.innerHTML = '<option value="">Select Class</option>';

        var classes = ["JSS1", "JSS2", "JSS3", "SS1", "SS2", "SS3"];

        classes.forEach(function (className) {
            var option = document.createElement("option");
            option.value = className;
            option.textContent = className;
            viewClass.appendChild(option);
        });
    }

    function getTeacherName(teacherId) {
        var teacher = teachers.find(function (item) {
            return (item.staffId || item.id || item.name) === teacherId;
        });

        return teacher ? teacher.name : teacherId;
    }

    function renderTimetable() {
        var selectedClass = viewClass.value;

        if (!selectedClass) {
            timetableList.innerHTML =
                '<tr><td colspan="5">Select a class to view its timetable.</td></tr>';
            return;
        }

        var records = timetable.filter(function (lesson) {
            return lesson.studentClass === selectedClass;
        });

        records.sort(function (a, b) {
            var dayDifference = days.indexOf(a.day) - days.indexOf(b.day);

            if (dayDifference !== 0) return dayDifference;

            return a.startTime.localeCompare(b.startTime);
        });

        if (records.length === 0) {
            timetableList.innerHTML =
                '<tr><td colspan="5">No lessons have been scheduled for this class.</td></tr>';
            return;
        }

        timetableList.innerHTML = "";

        records.forEach(function (lesson) {
            var row = document.createElement("tr");

            row.innerHTML =
                "<td>" + escapeHTML(lesson.day) + "</td>" +
                "<td>" + escapeHTML(lesson.startTime) +
                " - " + escapeHTML(lesson.endTime) + "</td>" +
                "<td>" + escapeHTML(lesson.subject) + "</td>" +
                "<td>" + escapeHTML(getTeacherName(lesson.teacherId)) + "</td>" +
                '<td><button type="button" class="delete-lesson" data-id="' +
                escapeHTML(lesson.id) + '">Delete</button></td>';

            timetableList.appendChild(row);
        });
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        var studentClass = classInput.value;
        var day = dayInput.value;
        var subject = subjectInput.value;
        var teacherId = teacherInput.value;
        var startTime = startInput.value;
        var endTime = endInput.value;

        message.textContent = "";
        message.style.color = "#e74c3c";

        if (!studentClass || !day || !subject || !teacherId ||
            !startTime || !endTime) {
            message.textContent = "Please complete all fields.";
            return;
        }

        if (startTime >= endTime) {
            message.textContent = "End time must be later than start time.";
            return;
        }

        var conflict = timetable.some(function (lesson) {
            if (lesson.day !== day) return false;

            var overlaps =
                startTime < lesson.endTime &&
                endTime > lesson.startTime;

            if (!overlaps) return false;

            return lesson.studentClass === studentClass ||
                lesson.teacherId === teacherId;
        });

        if (conflict) {
            message.textContent =
                "Scheduling conflict! This class or teacher already has a lesson during that period.";
            return;
        }

        var newLesson = {
            id: String(Date.now()),
            studentClass: studentClass,
            day: day,
            subject: subject,
            teacherId: teacherId,
            startTime: startTime,
            endTime: endTime
        };

        timetable.push(newLesson);
        saveTimetable();

        message.style.color = "#10a36b";
        message.textContent = "Lesson scheduled successfully!";

        form.reset();

        viewClass.value = studentClass;
        renderTimetable();
    });

    viewClass.addEventListener("change", renderTimetable);

    timetableList.addEventListener("click", function (event) {
        if (event.target.classList.contains("delete-lesson")) {
            var lessonId = event.target.getAttribute("data-id");

            if (confirm("Are you sure you want to delete this lesson?")) {
                timetable = timetable.filter(function (lesson) {
                    return lesson.id !== lessonId;
                });

                saveTimetable();
                renderTimetable();
            }
        }
    });

    loadSubjects();
    loadTeachers();
    loadClasses();
    renderTimetable();
});


