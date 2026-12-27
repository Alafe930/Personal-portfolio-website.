
document.addEventListener("DOMContentLoaded", function () {

    var resultForm = document.getElementById("result-form");
    var classSelect = document.getElementById("result-class");
    var studentSelect = document.getElementById("result-student");
    var subjectSelect = document.getElementById("result-subject");
    var termSelect = document.getElementById("result-term");
    var sessionInput = document.getElementById("result-session");
    var testInput = document.getElementById("result-test");
    var examInput = document.getElementById("result-exam");
    var resultList = document.getElementById("result-list");
    var resultSearch = document.getElementById("result-search");
    var resultSubmit = document.getElementById("result-submit");

    var classes = JSON.parse(localStorage.getItem("edumanageClasses")) || [];
    var students = JSON.parse(localStorage.getItem("edumanageStudents")) || [];
    var subjects = JSON.parse(localStorage.getItem("edumanageSubjects")) || [];
    var results = JSON.parse(localStorage.getItem("edumanageResults")) || [];

    var editingIndex = -1;

    // Escape text before displaying it in HTML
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

    // Save results
    function saveResults() {
        localStorage.setItem("edumanageResults", JSON.stringify(results));
    }

    // Get the student's name
    function getStudentName(admission) {

        var student = students.find(function (item) {
            return item.admission === admission;
        });

        return student ? student.name : "Student unavailable";
    }

    // Load available classes
    function loadClasses() {

        classSelect.innerHTML = '<option value="">Select Class</option>';

        classes.forEach(function (item) {

            var option = document.createElement("option");
            option.value = item.name;
            option.textContent = item.name;

            classSelect.appendChild(option);

        });

    }

    // Load students and subjects for selected class
    function loadClassDetails() {

        var selectedClass = classSelect.value;

        studentSelect.innerHTML = '<option value="">Select Student</option>';
        subjectSelect.innerHTML = '<option value="">Select Subject</option>';

        students.forEach(function (student) {

            if (student.studentClass === selectedClass) {

                var option = document.createElement("option");

                option.value = student.admission;
                option.textContent = student.name + " (" + student.admission + ")";

                studentSelect.appendChild(option);

            }

        });

        subjects.forEach(function (subject) {

            if (subject.subjectClass === selectedClass) {

                var option = document.createElement("option");

                option.value = subject.name;
                option.textContent = subject.name;

                subjectSelect.appendChild(option);

            }

        });

        if (selectedClass && studentSelect.options.length === 1) {
            studentSelect.innerHTML =
                '<option value="">No students in this class</option>';
        }

        if (selectedClass && subjectSelect.options.length === 1) {
            subjectSelect.innerHTML =
                '<option value="">No subjects for this class</option>';
        }

    }

    // Calculate grade
    function calculateGrade(total) {

        if (total >= 70) {
            return { grade: "A", remark: "Excellent" };
        }

        if (total >= 60) {
            return { grade: "B", remark: "Very Good" };
        }

        if (total >= 50) {
            return { grade: "C", remark: "Good" };
        }

        if (total >= 45) {
            return { grade: "D", remark: "Fair" };
        }

        if (total >= 40) {
            return { grade: "E", remark: "Pass" };
        }

        return { grade: "F", remark: "Fail" };

    }

    // Display results
    function displayResults(searchText) {

        resultList.innerHTML = "";

        var searchValue = searchText.toLowerCase();

        var filteredResults = results.filter(function (result) {

            return (
                result.studentName.toLowerCase().indexOf(searchValue) !== -1 ||
                result.subject.toLowerCase().indexOf(searchValue) !== -1 ||
                result.studentClass.toLowerCase().indexOf(searchValue) !== -1 ||
                result.term.toLowerCase().indexOf(searchValue) !== -1 ||
                result.session.toLowerCase().indexOf(searchValue) !== -1
            );

        });

        if (filteredResults.length === 0) {

            resultList.innerHTML =
                '<tr><td colspan="11">No results found.</td></tr>';

            return;
        }

        filteredResults.forEach(function (result) {

            var originalIndex = results.indexOf(result);

            var row = document.createElement("tr");

            row.innerHTML =
                '<td>' + escapeHTML(result.studentName) + '</td>' +
                '<td>' + escapeHTML(result.studentClass) + '</td>' +
                '<td>' + escapeHTML(result.subject) + '</td>' +
                '<td>' + escapeHTML(result.term) + '</td>' +
                '<td>' + escapeHTML(result.session) + '</td>' +
                '<td>' + result.test + '</td>' +
                '<td>' + result.exam + '</td>' +
                '<td><strong>' + result.total + '</strong></td>' +
                '<td>' + result.grade + '</td>' +
                '<td>' + escapeHTML(result.remark) + '</td>' +
                '<td>' +
                    '<button type="button" class="edit-btn" data-index="' + originalIndex + '">Edit</button>' +
                    '<button type="button" class="delete-btn" data-index="' + originalIndex + '">Delete</button>' +
                '</td>';

            resultList.appendChild(row);

        });

    }

    // Reset form
    function resetForm() {

        resultForm.reset();

        editingIndex = -1;

        studentSelect.innerHTML = '<option value="">Select Student</option>';
        subjectSelect.innerHTML = '<option value="">Select Subject</option>';

        resultSubmit.textContent = "Save Result";

    }

    // Update student and subject lists when class changes
    classSelect.addEventListener("change", function () {
        loadClassDetails();
    });

    // Save or update result
    resultForm.addEventListener("submit", function (event) {

        event.preventDefault();

        var selectedClass = classSelect.value;
        var selectedAdmission = studentSelect.value;
        var selectedSubject = subjectSelect.value;
        var selectedTerm = termSelect.value;
        var selectedSession = sessionInput.value.trim();

        var test = Number(testInput.value);
        var exam = Number(examInput.value);

        if (
            !selectedClass ||
            !selectedAdmission ||
            !selectedSubject ||
            !selectedTerm ||
            !selectedSession
        ) {
            alert("Please complete all required fields.");
            return;
        }

        if (
            testInput.value.trim() === "" ||
            examInput.value.trim() === "" ||
            !isFinite(test) ||
            !isFinite(exam) ||
            test < 0 ||
            test > 40 ||
            exam < 0 ||
            exam > 60
        ) {
            alert("Enter valid scores. CA must be 0-40 and examination must be 0-60.");
            return;
        }

        var student = students.find(function (item) {
            return item.admission === selectedAdmission &&
                   item.studentClass === selectedClass;
        });

        if (!student) {
            alert("The selected student could not be found.");
            return;
        }

        var total = test + exam;
        var grading = calculateGrade(total);

        // Prevent duplicate results
        var duplicate = results.some(function (result, index) {

            return (
                index !== editingIndex &&
                result.admission === selectedAdmission &&
                result.subject === selectedSubject &&
                result.term === selectedTerm &&
                result.session.toLowerCase() === selectedSession.toLowerCase()
            );

        });

        if (duplicate) {
            alert("A result for this student, subject, term and session already exists.");
            return;
        }

        var resultData = {
            admission: selectedAdmission,
            studentName: student.name,
            studentClass: selectedClass,
            subject: selectedSubject,
            term: selectedTerm,
            session: selectedSession,
            test: test,
            exam: exam,
            total: total,
            grade: grading.grade,
            remark: grading.remark
        };

        if (editingIndex === -1) {

            results.push(resultData);
            alert("Result saved successfully!");

        } else {

            results[editingIndex] = resultData;
            alert("Result updated successfully!");

        }

        saveResults();
        displayResults(resultSearch.value);
        resetForm();

    });

    // Edit and delete results
    resultList.addEventListener("click", function (event) {

        var target = event.target;

        if (target.classList.contains("edit-btn")) {

            editingIndex = Number(target.getAttribute("data-index"));

            var result = results[editingIndex];

            classSelect.value = result.studentClass;
            loadClassDetails();

            studentSelect.value = result.admission;
            subjectSelect.value = result.subject;
            termSelect.value = result.term;
            sessionInput.value = result.session;
            testInput.value = result.test;
            examInput.value = result.exam;

            resultSubmit.textContent = "Update Result";

            resultForm.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

        if (target.classList.contains("delete-btn")) {

            var deleteIndex = Number(target.getAttribute("data-index"));

            var confirmDelete = confirm(
                "Are you sure you want to delete this result?"
            );

            if (confirmDelete) {

                results.splice(deleteIndex, 1);

                saveResults();
                displayResults(resultSearch.value);

                if (editingIndex === deleteIndex) {
                    resetForm();
                } else if (editingIndex > deleteIndex) {
                    editingIndex--;
                }

            }

        }

    });

    // Search results
    resultSearch.addEventListener("input", function () {
        displayResults(resultSearch.value);
    });

    // Initial setup
    loadClasses();
    displayResults("");

});
