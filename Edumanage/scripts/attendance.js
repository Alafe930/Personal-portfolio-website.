
document.addEventListener("DOMContentLoaded", function () {

    // CHECK ADMIN LOGIN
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

    if (!currentUser || currentUser.role !== "administrator") {
        window.location.href = "login.html";
        return;
    }

    // GET HTML ELEMENTS
    var classSelect = document.getElementById("attendance-class");
    var dateInput = document.getElementById("attendance-date");
    var loadButton = document.getElementById("load-students");
    var attendanceList = document.getElementById("attendance-list");
    var saveButton = document.getElementById("save-attendance");
    var historyClass = document.getElementById("history-class");
    var historyList = document.getElementById("attendance-history");
    var attendanceMessage = document.getElementById("attendance-message");

    // LOAD STUDENTS AND ATTENDANCE
    var students = [];
    var attendanceRecords = [];

    try {
        students = JSON.parse(localStorage.getItem("edumanageStudents")) || [];
        attendanceRecords = JSON.parse(localStorage.getItem("edumanageAttendance")) || [];
    } catch (error) {
        students = [];
        attendanceRecords = [];
    }

    // DISPLAY ADMIN DETAILS
    var adminName = currentUser.name || "Administrator";

    document.getElementById("header-user-name").textContent = adminName;
    document.getElementById("sidebar-user-name").textContent = adminName;
    document.getElementById("profile-avatar").textContent =
        adminName.charAt(0).toUpperCase();

    document.getElementById("footer-year").textContent =
        new Date().getFullYear();

    // SET TODAY'S DATE
    var today = new Date();
    var year = today.getFullYear();
    var month = String(today.getMonth() + 1).padStart(2, "0");
    var day = String(today.getDate()).padStart(2, "0");

    dateInput.value = year + "-" + month + "-" + day;

    // CURRENT STUDENTS
    var currentStudents = [];

    // FIND SAVED ATTENDANCE
    function findAttendance(className, attendanceDate) {

        return attendanceRecords.find(function (record) {
            return record.studentClass === className &&
                   record.date === attendanceDate;
        });
    }

    // UPDATE SUMMARY
    function updateSummary() {

        var total = currentStudents.length;
        var present = 0;
        var absent = 0;
        var late = 0;

        currentStudents.forEach(function (student) {

            var status = student.attendanceStatus;

            if (status === "Present") {
                present++;
            } else if (status === "Absent") {
                absent++;
            } else if (status === "Late") {
                late++;
            }
        });

        document.getElementById("total-students").textContent = total;
        document.getElementById("present-count").textContent = present;
        document.getElementById("absent-count").textContent = absent;
        document.getElementById("late-count").textContent = late;
    }

    // DISPLAY ATTENDANCE STUDENTS
    function displayAttendance() {

        attendanceList.innerHTML = "";

        if (currentStudents.length === 0) {

            attendanceList.innerHTML =
                '<tr><td colspan="5">No students found in this class.</td></tr>';

            updateSummary();
            return;
        }

        currentStudents.forEach(function (student, index) {

            var row = document.createElement("tr");

            row.innerHTML =
                "<td>" + (index + 1) + "</td>" +
                "<td>" + student.admission + "</td>" +
                "<td>" + student.name + "</td>" +
                "<td>" + student.studentClass + "</td>";

            var statusCell = document.createElement("td");

            var statusSelect = document.createElement("select");

            var statuses = ["Present", "Absent", "Late"];

            statuses.forEach(function (status) {

                var option = document.createElement("option");

                option.value = status;
                option.textContent = status;

                if (student.attendanceStatus === status) {
                    option.selected = true;
                }

                statusSelect.appendChild(option);
            });

            statusSelect.addEventListener("change", function () {

                student.attendanceStatus = statusSelect.value;

                updateSummary();
            });

            statusCell.appendChild(statusSelect);
            row.appendChild(statusCell);

            attendanceList.appendChild(row);
        });

        updateSummary();
    }

    // LOAD STUDENTS
    function loadStudents() {

        var selectedClass = classSelect.value;
        var selectedDate = dateInput.value;

        attendanceMessage.textContent = "";

        if (!selectedClass || !selectedDate) {
            alert("Please select a class and attendance date.");
            return;
        }

        currentStudents = students.filter(function (student) {
            return student.studentClass === selectedClass;
        });

        if (currentStudents.length === 0) {
            displayAttendance();
            attendanceMessage.textContent =
                "No students are registered in " + selectedClass + ".";
            return;
        }

        // CHECK FOR EXISTING RECORDS
        var savedAttendance = findAttendance(selectedClass, selectedDate);

        currentStudents.forEach(function (student) {

            student.attendanceStatus = "Present";

            if (savedAttendance) {

                var savedStudent = savedAttendance.students.find(function (item) {
                    return item.admission === student.admission;
                });

                if (savedStudent) {
                    student.attendanceStatus = savedStudent.status;
                }
            }
        });

        displayAttendance();

        if (savedAttendance) {
            attendanceMessage.textContent =
                "Existing attendance loaded. You can update it.";
        } else {
            attendanceMessage.textContent =
                "Students loaded. Please mark their attendance.";
        }
    }

    // SAVE ATTENDANCE
    function saveAttendance() {

        var selectedClass = classSelect.value;
        var selectedDate = dateInput.value;

        if (!selectedClass || !selectedDate) {
            alert("Please select a class and date.");
            return;
        }

        if (currentStudents.length === 0) {
            alert("Load students before saving attendance.");
            return;
        }

        var record = {
            studentClass: selectedClass,
            date: selectedDate,
            students: currentStudents.map(function (student) {

                return {
                    admission: student.admission,
                    name: student.name,
                    status: student.attendanceStatus
                };

            })
        };

        var existingIndex = attendanceRecords.findIndex(function (item) {

            return item.studentClass === selectedClass &&
                   item.date === selectedDate;

        });

        if (existingIndex !== -1) {
            attendanceRecords[existingIndex] = record;
        } else {
            attendanceRecords.push(record);
        }

        localStorage.setItem(
            "edumanageAttendance",
            JSON.stringify(attendanceRecords)
        );

        attendanceMessage.textContent =
            "Attendance saved successfully!";

        updateSummary();
        displayHistory();
    }

    // DISPLAY ATTENDANCE HISTORY
    function displayHistory() {

        historyList.innerHTML = "";

        var selectedHistoryClass = historyClass.value;

        var filteredRecords = attendanceRecords.filter(function (record) {

            return !selectedHistoryClass ||
                   record.studentClass === selectedHistoryClass;

        });

        filteredRecords.sort(function (a, b) {
            return b.date.localeCompare(a.date);
        });

        if (filteredRecords.length === 0) {

            historyList.innerHTML =
                '<tr><td colspan="6">No attendance records available.</td></tr>';

            return;
        }

        filteredRecords.forEach(function (record) {

            var present = 0;
            var absent = 0;
            var late = 0;

            record.students.forEach(function (student) {

                if (student.status === "Present") {
                    present++;
                } else if (student.status === "Absent") {
                    absent++;
                } else if (student.status === "Late") {
                    late++;
                }

            });

            var row = document.createElement("tr");

            var values = [
                record.date,
                record.studentClass,
                record.students.length,
                present,
                absent,
                late
            ];

            values.forEach(function (value) {

                var cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);

            });

            historyList.appendChild(row);

        });
    }

    // EVENT LISTENERS
    loadButton.addEventListener("click", loadStudents);

    saveButton.addEventListener("click", saveAttendance);

    historyClass.addEventListener("change", displayHistory);

    dateInput.addEventListener("change", function () {

        if (classSelect.value) {
            loadStudents();
        }

    });

    classSelect.addEventListener("change", function () {

        currentStudents = [];
        attendanceList.innerHTML =
            '<tr><td colspan="5">Click Load Students to continue.</td></tr>';

        updateSummary();
        attendanceMessage.textContent = "";

    });

    // LOGOUT
    document.getElementById("logout-button").addEventListener("click", function () {

        localStorage.removeItem("edumanageUser");
        window.location.href = "login.html";

    });

    // INITIAL DISPLAY
    displayHistory();
    updateSummary();

});
