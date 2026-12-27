
document.addEventListener("DOMContentLoaded", function () {

    var subjectForm = document.getElementById("subject-form");
    var subjectList = document.getElementById("subject-list");
    var subjectSearch = document.getElementById("subject-search");

    var subjectName = document.getElementById("subject-name");
    var subjectCode = document.getElementById("subject-code");
    var subjectClass = document.getElementById("subject-class");
    var subjectTeacher = document.getElementById("subject-teacher");
    var subjectSubmit = document.getElementById("subject-submit");

    var subjects = JSON.parse(localStorage.getItem("edumanageSubjects")) || [];
    var teachers = JSON.parse(localStorage.getItem("edumanageTeachers")) || [];

    var editingIndex = -1;

    // Populate teacher dropdown
    function loadTeachers() {

        subjectTeacher.innerHTML = '<option value="">Select Teacher</option>';

        teachers = JSON.parse(localStorage.getItem("edumanageTeachers")) || [];

        teachers.forEach(function (teacher) {

            var option = document.createElement("option");

            option.value = teacher.staffId;
            option.textContent = teacher.name + " (" + teacher.staffId + ")";

            subjectTeacher.appendChild(option);

        });

        if (teachers.length === 0) {
            subjectTeacher.innerHTML =
                '<option value="">Register a teacher first</option>';
        }
    }

    // Save subjects
    function saveSubjects() {
        localStorage.setItem("edumanageSubjects", JSON.stringify(subjects));
    }

    // Find teacher name using staff ID
    function getTeacherName(staffId) {

        var teacher = teachers.find(function (item) {
            return item.staffId === staffId;
        });

        return teacher ? teacher.name : "Teacher unavailable";
    }

    // Display subjects
    function displaySubjects(searchText) {

        subjectList.innerHTML = "";

        var filteredSubjects = subjects.filter(function (subject) {

            var searchValue = searchText.toLowerCase();

            return (
                subject.name.toLowerCase().indexOf(searchValue) !== -1 ||
                subject.code.toLowerCase().indexOf(searchValue) !== -1 ||
                subject.subjectClass.toLowerCase().indexOf(searchValue) !== -1 ||
                getTeacherName(subject.teacherId).toLowerCase().indexOf(searchValue) !== -1
            );

        });

        if (filteredSubjects.length === 0) {

            subjectList.innerHTML =
                '<tr><td colspan="5">No subjects found.</td></tr>';

            return;
        }

        filteredSubjects.forEach(function (subject) {

            var originalIndex = subjects.indexOf(subject);

            var row = document.createElement("tr");

            row.innerHTML =
                '<td>' + escapeHTML(subject.name) + '</td>' +
                '<td>' + escapeHTML(subject.code) + '</td>' +
                '<td>' + escapeHTML(subject.subjectClass) + '</td>' +
                '<td>' + escapeHTML(getTeacherName(subject.teacherId)) + '</td>' +
                '<td>' +
                    '<button type="button" class="edit-btn" data-index="' + originalIndex + '">Edit</button>' +
                    '<button type="button" class="delete-btn" data-index="' + originalIndex + '">Delete</button>' +
                '</td>';

            subjectList.appendChild(row);

        });

    }

    // Escape user-entered text before displaying it as HTML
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

    // Reset form
    function resetForm() {

        subjectForm.reset();
        editingIndex = -1;
        subjectSubmit.textContent = "Add Subject";

    }

    // Add or update subject
    subjectForm.addEventListener("submit", function (event) {

        event.preventDefault();

        var name = subjectName.value.trim();
        var code = subjectCode.value.trim();
        var selectedClass = subjectClass.value;
        var selectedTeacher = subjectTeacher.value;

        if (!name || !selectedClass || !selectedTeacher) {
            alert("Please complete all required fields.");
            return;
        }

        // Check duplicate subject in the same class
        var duplicate = subjects.some(function (subject, index) {

            return (
                index !== editingIndex &&
                subject.name.toLowerCase() === name.toLowerCase() &&
                subject.subjectClass === selectedClass
            );

        });

        if (duplicate) {
            alert("This subject already exists in this class.");
            return;
        }

        var subjectData = {
            name: name,
            code: code,
            subjectClass: selectedClass,
            teacherId: selectedTeacher
        };

        if (editingIndex === -1) {

            subjects.push(subjectData);
            alert("Subject added successfully!");

        } else {

            subjects[editingIndex] = subjectData;
            alert("Subject updated successfully!");

        }

        saveSubjects();
        displaySubjects(subjectSearch.value);
        resetForm();

    });

    // Edit and delete buttons
    subjectList.addEventListener("click", function (event) {

        var target = event.target;

        if (target.classList.contains("edit-btn")) {

            editingIndex = Number(target.getAttribute("data-index"));

            var subject = subjects[editingIndex];

            subjectName.value = subject.name;
            subjectCode.value = subject.code;
            subjectClass.value = subject.subjectClass;

            subjectTeacher.value = subject.teacherId;

            subjectSubmit.textContent = "Update Subject";

            subjectForm.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

        if (target.classList.contains("delete-btn")) {

            var deleteIndex = Number(target.getAttribute("data-index"));

            var confirmDelete = confirm(
                "Are you sure you want to delete this subject?"
            );

            if (confirmDelete) {

                subjects.splice(deleteIndex, 1);

                saveSubjects();
                displaySubjects(subjectSearch.value);

                if (editingIndex === deleteIndex) {
                    resetForm();
                } else if (editingIndex > deleteIndex) {
                    editingIndex--;
                }

            }

        }

    });

    // Search subjects
    subjectSearch.addEventListener("input", function () {
        displaySubjects(subjectSearch.value);
    });

    // Initial setup
    loadTeachers();
    displaySubjects("");

});


