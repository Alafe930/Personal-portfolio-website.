
document.addEventListener("DOMContentLoaded", function () {

    var classForm = document.getElementById("class-form");
    var classList = document.getElementById("class-list");
    var classSearch = document.getElementById("class-search");
    var teacherSelect = document.getElementById("class-teacher");
    var classSelect = document.getElementById("class-name");
    var submitButton = classForm.querySelector("button[type='submit']");

    var classes = [];
    var teachers = [];
    var students = [];
    var editingClass = null;

    // LOAD SAVED DATA
    try {
        classes = JSON.parse(localStorage.getItem("edumanageClasses")) || [];
        teachers = JSON.parse(localStorage.getItem("edumanageTeachers")) || [];
        students = JSON.parse(localStorage.getItem("edumanageStudents")) || [];
    } catch (error) {
        classes = [];
        teachers = [];
        students = [];
    }

    // SAVE CLASSES
    function saveClasses() {
        localStorage.setItem("edumanageClasses", JSON.stringify(classes));
    }

    // LOAD REGISTERED TEACHERS INTO DROPDOWN
    function loadTeachers() {

        teacherSelect.innerHTML = '<option value="">Select Teacher</option>';

        teachers.forEach(function (teacher) {

            var option = document.createElement("option");

            option.value = teacher.staffId;
            option.textContent = teacher.name + " (" + teacher.staffId + ")";

            teacherSelect.appendChild(option);
        });

        if (teachers.length === 0) {
            teacherSelect.innerHTML =
                '<option value="">Register a teacher first</option>';
        }
    }

    // COUNT STUDENTS IN A CLASS
    function countStudents(className) {

        return students.filter(function (student) {
            return student.studentClass.toLowerCase() ===
                   className.toLowerCase();
        }).length;
    }

    // DISPLAY CLASSES
    function displayClasses(searchText) {

        classList.innerHTML = "";

        var filteredClasses = classes.filter(function (item) {
            return item.name.toLowerCase().indexOf(searchText) !== -1;
        });

        if (filteredClasses.length === 0) {
            classList.innerHTML =
                '<tr><td colspan="4">No matching classes found.</td></tr>';
            return;
        }

        filteredClasses.forEach(function (item) {

            var row = document.createElement("tr");

            var nameCell = document.createElement("td");
            nameCell.textContent = item.name;

            var teacherCell = document.createElement("td");
            var assignedTeacher = teachers.find(function (teacher) {
                return teacher.staffId === item.teacherId;
            });

            teacherCell.textContent = assignedTeacher ?
                assignedTeacher.name : "Teacher not found";

            var countCell = document.createElement("td");
            countCell.textContent = countStudents(item.name);

            var actionCell = document.createElement("td");

            // EDIT BUTTON
            var editButton = document.createElement("button");
            editButton.textContent = "Edit";
            editButton.className = "edit-btn";

            editButton.addEventListener("click", function () {
                editClass(item.name);
            });

            // DELETE BUTTON
            var deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-btn";

            deleteButton.addEventListener("click", function () {
                deleteClass(item.name);
            });

            actionCell.appendChild(editButton);
            actionCell.appendChild(deleteButton);

            row.appendChild(nameCell);
            row.appendChild(teacherCell);
            row.appendChild(countCell);
            row.appendChild(actionCell);

            classList.appendChild(row);
        });
    }

    // CREATE OR EDIT CLASS
    classForm.addEventListener("submit", function (event) {

        event.preventDefault();

        var selectedClass = classSelect.value;
        var selectedTeacher = teacherSelect.value;

        if (!selectedClass || !selectedTeacher) {
            alert("Please select a class and a class teacher.");
            return;
        }

        // CHECK IF CLASS ALREADY EXISTS
        var duplicate = classes.some(function (item) {
            return item.name.toLowerCase() === selectedClass.toLowerCase() &&
                   item.name !== editingClass;
        });

        if (duplicate) {
            alert("This class has already been created.");
            return;
        }

        var classData = {
            name: selectedClass,
            teacherId: selectedTeacher
        };

        if (editingClass !== null) {

            // UPDATE STUDENT CLASS NAMES IF CLASS NAME CHANGES
            students = students.map(function (student) {

                if (student.studentClass === editingClass) {
                    student.studentClass = selectedClass;
                }

                return student;
            });

            localStorage.setItem(
                "edumanageStudents",
                JSON.stringify(students)
            );

            classes = classes.map(function (item) {

                if (item.name === editingClass) {
                    return classData;
                }

                return item;
            });

            alert("Class information updated successfully!");

            editingClass = null;

        } else {

            classes.push(classData);

            alert("Class created successfully!");
        }

        saveClasses();

        classForm.reset();

        submitButton.textContent = "Create Class";

        displayClasses(classSearch.value.toLowerCase().trim());
    });

    // EDIT CLASS
    function editClass(className) {

        var selected = classes.find(function (item) {
            return item.name === className;
        });

        if (!selected) {
            return;
        }

        classSelect.value = selected.name;
        teacherSelect.value = selected.teacherId;

        editingClass = selected.name;

        submitButton.textContent = "Update Class";

        classForm.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    // DELETE CLASS
    function deleteClass(className) {

        var numberOfStudents = countStudents(className);

        if (numberOfStudents > 0) {
            alert(
                "This class has " + numberOfStudents +
                " registered student(s). Reassign those students before deleting the class."
            );
            return;
        }

        if (confirm("Are you sure you want to delete " + className + "?")) {

            classes = classes.filter(function (item) {
                return item.name !== className;
            });

            saveClasses();

            displayClasses(classSearch.value.toLowerCase().trim());

            alert("Class deleted successfully!");
        }
    }

    // CANCEL EDIT WHEN FORM IS RESET
    classForm.addEventListener("reset", function () {
        editingClass = null;
        submitButton.textContent = "Create Class";
    });

    // SEARCH CLASSES
    classSearch.addEventListener("input", function () {

        displayClasses(classSearch.value.toLowerCase().trim());
    });

    // INITIALIZE PAGE
    loadTeachers();
    displayClasses("");

});


