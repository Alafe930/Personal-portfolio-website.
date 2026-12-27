
document.addEventListener("DOMContentLoaded", function () {

    var teacherForm = document.getElementById("teacher-form");
    var teacherList = document.getElementById("teacher-list");
    var teacherSearch = document.getElementById("teacher-search");
    var submitButton = teacherForm.querySelector("button[type='submit']");

    var teachers = [];
    var editingStaffId = null;

    // Load saved teachers
    try {
        teachers = JSON.parse(localStorage.getItem("edumanageTeachers")) || [];
    } catch (error) {
        teachers = [];
    }

    // Save teachers
    function saveTeachers() {
        localStorage.setItem("edumanageTeachers", JSON.stringify(teachers));
    }

    // Display teachers
    function displayTeachers(searchText) {

        teacherList.innerHTML = "";

        var filteredTeachers = teachers.filter(function (teacher) {

            return teacher.name.toLowerCase().indexOf(searchText) !== -1 ||
                   teacher.staffId.toLowerCase().indexOf(searchText) !== -1;
        });

        if (filteredTeachers.length === 0) {
            teacherList.innerHTML =
                '<tr><td colspan="7">No matching teachers found.</td></tr>';
            return;
        }

        filteredTeachers.forEach(function (teacher) {

            var row = document.createElement("tr");

            var staffCell = document.createElement("td");
            staffCell.textContent = teacher.staffId;

            var nameCell = document.createElement("td");
            nameCell.textContent = teacher.name;

            var genderCell = document.createElement("td");
            genderCell.textContent = teacher.gender;

            var subjectCell = document.createElement("td");
            subjectCell.textContent = teacher.subject;

            var classCell = document.createElement("td");
            classCell.textContent = teacher.teacherClass;

            var phoneCell = document.createElement("td");
            phoneCell.textContent = teacher.phone;

            var actionCell = document.createElement("td");

            // EDIT BUTTON
            var editButton = document.createElement("button");
            editButton.textContent = "Edit";
            editButton.className = "edit-btn";

            editButton.addEventListener("click", function () {
                editTeacher(teacher.staffId);
            });

            // DELETE BUTTON
            var deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-btn";

            deleteButton.addEventListener("click", function () {

                if (confirm("Are you sure you want to delete " + teacher.name + "?")) {

                    teachers = teachers.filter(function (item) {
                        return item.staffId !== teacher.staffId;
                    });

                    saveTeachers();

                    displayTeachers(teacherSearch.value.toLowerCase().trim());
                }
            });

            actionCell.appendChild(editButton);
            actionCell.appendChild(deleteButton);

            row.appendChild(staffCell);
            row.appendChild(nameCell);
            row.appendChild(genderCell);
            row.appendChild(subjectCell);
            row.appendChild(classCell);
            row.appendChild(phoneCell);
            row.appendChild(actionCell);

            teacherList.appendChild(row);
        });
    }

    // Load teacher details into form
    function editTeacher(staffId) {

        var teacher = teachers.find(function (item) {
            return item.staffId === staffId;
        });

        if (!teacher) {
            return;
        }

        document.getElementById("teacher-name").value = teacher.name;
        document.getElementById("teacher-id").value = teacher.staffId;
        document.getElementById("teacher-gender").value = teacher.gender;
        document.getElementById("teacher-email").value = teacher.email;
        document.getElementById("teacher-phone").value = teacher.phone;
        document.getElementById("teacher-subject").value = teacher.subject;
        document.getElementById("teacher-class").value = teacher.teacherClass;

        editingStaffId = teacher.staffId;

        submitButton.textContent = "Update Teacher";

        teacherForm.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    // Register or update teacher
    teacherForm.addEventListener("submit", function (event) {

        event.preventDefault();

        var teacher = {
            name: document.getElementById("teacher-name").value.trim(),
            staffId: document.getElementById("teacher-id").value.trim(),
            gender: document.getElementById("teacher-gender").value,
            email: document.getElementById("teacher-email").value.trim(),
            phone: document.getElementById("teacher-phone").value.trim(),
            subject: document.getElementById("teacher-subject").value,
            teacherClass: document.getElementById("teacher-class").value
        };

        // Check duplicate staff ID
        var duplicate = teachers.some(function (item) {

            return item.staffId.toLowerCase() === teacher.staffId.toLowerCase() &&
                   item.staffId !== editingStaffId;
        });

        if (duplicate) {
            alert("This Staff ID already exists.");
            return;
        }

        if (editingStaffId !== null) {

            teachers = teachers.map(function (item) {

                if (item.staffId === editingStaffId) {
                    return teacher;
                }

                return item;
            });

            editingStaffId = null;

            alert("Teacher information updated successfully!");

        } else {

            teachers.push(teacher);

            alert("Teacher registered successfully!");
        }

        saveTeachers();

        teacherForm.reset();

        submitButton.textContent = "Register Teacher";

        displayTeachers(teacherSearch.value.toLowerCase().trim());
    });

    // Reset editing state when form is reset
    teacherForm.addEventListener("reset", function () {
        editingStaffId = null;
        submitButton.textContent = "Register Teacher";
    });

    // Search teachers
    teacherSearch.addEventListener("input", function () {

        displayTeachers(teacherSearch.value.toLowerCase().trim());
    });

    // Display saved teachers
    displayTeachers("");

});
