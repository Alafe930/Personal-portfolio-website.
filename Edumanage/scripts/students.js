
document.addEventListener("DOMContentLoaded", function () {

    var studentForm = document.getElementById("student-form");
    var studentList = document.getElementById("student-list");
    var studentSearch = document.getElementById("student-search");
    var submitButton = studentForm.querySelector("button[type='submit']");

    var students = [];
    var editingAdmission = null;

    try {
        students = JSON.parse(localStorage.getItem("edumanageStudents")) || [];
    } catch (error) {
        students = [];
    }

    function saveStudents() {
        localStorage.setItem("edumanageStudents", JSON.stringify(students));
    }

    function displayStudents(searchText) {

        studentList.innerHTML = "";

        var filteredStudents = students.filter(function (student) {
            return student.name.toLowerCase().indexOf(searchText) !== -1 ||
                   student.admission.toLowerCase().indexOf(searchText) !== -1;
        });

        if (filteredStudents.length === 0) {
            studentList.innerHTML =
                '<tr><td colspan="7">No matching students found.</td></tr>';
            return;
        }

        filteredStudents.forEach(function (student) {

            var row = document.createElement("tr");

            var admissionCell = document.createElement("td");
            admissionCell.textContent = student.admission;

            var nameCell = document.createElement("td");
            nameCell.textContent = student.name;

            var genderCell = document.createElement("td");
            genderCell.textContent = student.gender;

            var classCell = document.createElement("td");
            classCell.textContent = student.studentClass;

            var parentCell = document.createElement("td");
            parentCell.textContent = student.parent || "";

            var parentEmailCell = document.createElement("td");
            parentEmailCell.textContent = student.parentEmail || "Not provided";

            var actionCell = document.createElement("td");

            var editButton = document.createElement("button");
            editButton.textContent = "Edit";
            editButton.style.background = "#e8f5ef";
            editButton.style.color = "#087e51";
            editButton.style.border = "none";
            editButton.style.padding = "7px 10px";
            editButton.style.borderRadius = "5px";
            editButton.style.marginRight = "5px";
            editButton.style.cursor = "pointer";

            editButton.addEventListener("click", function () {
                editStudent(student.admission);
            });

            var deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-btn";

            deleteButton.addEventListener("click", function () {

                if (confirm("Delete " + student.name + "?")) {

                    students = students.filter(function (item) {
                        return item.admission !== student.admission;
                    });

                    saveStudents();
                    displayStudents(studentSearch.value.toLowerCase().trim());
                }
            });

            actionCell.appendChild(editButton);
            actionCell.appendChild(deleteButton);

            row.appendChild(admissionCell);
            row.appendChild(nameCell);
            row.appendChild(genderCell);
            row.appendChild(classCell);
            row.appendChild(parentCell);
            row.appendChild(parentEmailCell);
            row.appendChild(actionCell);

            studentList.appendChild(row);
        });
    }

    // LOAD STUDENT INTO FORM FOR EDITING
    function editStudent(admission) {

        var student = students.find(function (item) {
            return item.admission === admission;
        });

        if (!student) {
            return;
        }

        document.getElementById("student-name").value = student.name;
        document.getElementById("admission-number").value = student.admission;
        document.getElementById("student-gender").value = student.gender;
        document.getElementById("student-class").value = student.studentClass;
        document.getElementById("student-email").value = student.email || "";
        document.getElementById("student-phone").value = student.phone || "";
        document.getElementById("parent-name").value = student.parent || "";
        document.getElementById("parent-email").value = student.parentEmail || "";

        editingAdmission = student.admission;

        submitButton.textContent = "Update Student";

        studentForm.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    // REGISTER OR UPDATE STUDENT
    studentForm.addEventListener("submit", function (event) {

        event.preventDefault();

        var student = {
            name: document.getElementById("student-name").value.trim(),
            admission: document.getElementById("admission-number").value.trim(),
            gender: document.getElementById("student-gender").value,
            studentClass: document.getElementById("student-class").value,
            email: document.getElementById("student-email").value.trim().toLowerCase(),
            phone: document.getElementById("student-phone").value.trim(),
            parent: document.getElementById("parent-name").value.trim(),
            parentEmail: document.getElementById("parent-email").value.trim().toLowerCase()
        };

        if (editingAdmission !== null) {

            var duplicate = students.some(function (item) {
                return item.admission.toLowerCase() ===
                       student.admission.toLowerCase() &&
                       item.admission !== editingAdmission;
            });

            if (duplicate) {
                alert("Another student already uses this admission number.");
                return;
            }

            students = students.map(function (item) {
                if (item.admission === editingAdmission) {
                    return student;
                }
                return item;
            });

            alert("Student information updated successfully!");

            editingAdmission = null;

        } else {

            var duplicateAdmission = students.some(function (item) {
                return item.admission.toLowerCase() ===
                       student.admission.toLowerCase();
            });

            if (duplicateAdmission) {
                alert("This admission number already exists.");
                return;
            }

            students.push(student);

            alert("Student registered successfully!");
        }

        saveStudents();

        studentForm.reset();

        submitButton.textContent = "Register Student";

        displayStudents(studentSearch.value.toLowerCase().trim());
    });

    // CANCEL EDIT WHEN FORM IS RESET
    studentForm.addEventListener("reset", function () {
        editingAdmission = null;
        submitButton.textContent = "Register Student";
    });

    // SEARCH
    studentSearch.addEventListener("input", function () {
        displayStudents(studentSearch.value.toLowerCase().trim());
    });

    displayStudents("");

});
