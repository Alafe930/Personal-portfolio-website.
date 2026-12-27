
/* =========================================
   EDUMANAGE - SCHOOL FEES MANAGEMENT
========================================= */

// =========================================
// 1. CHECK ADMIN LOGIN
// =========================================

var currentUser = JSON.parse(
    localStorage.getItem("edumanageUser")
);

if (!currentUser || currentUser.role !== "administrator") {
    window.location.href = "login.html";
}

// =========================================
// 2. LOCAL STORAGE
// =========================================

var students = JSON.parse(
    localStorage.getItem("edumanageStudents")
) || [];

var feeStructures = JSON.parse(
    localStorage.getItem("edumanageFeeStructures")
) || [];

var payments = JSON.parse(
    localStorage.getItem("edumanagePayments")
) || [];

function saveData() {
    localStorage.setItem(
        "edumanageFeeStructures",
        JSON.stringify(feeStructures)
    );

    localStorage.setItem(
        "edumanagePayments",
        JSON.stringify(payments)
    );
}

// =========================================
// 3. PAGE ELEMENTS
// =========================================

var feeSetupForm = document.getElementById("fee-setup-form");
var paymentForm = document.getElementById("payment-form");

var paymentStudent = document.getElementById("payment-student");
var feeSearch = document.getElementById("fee-search");

var feeRecordList = document.getElementById("fee-record-list");
var paymentHistory = document.getElementById("payment-history");

var expectedFees = document.getElementById("expected-fees");
var collectedFees = document.getElementById("collected-fees");
var outstandingFees = document.getElementById("outstanding-fees");
var paidStudents = document.getElementById("paid-students");

var feeSetupMessage = document.getElementById("fee-setup-message");
var paymentMessage = document.getElementById("payment-message");

var logoutButton = document.getElementById("logout-button");

// =========================================
// 4. GENERAL FUNCTIONS
// =========================================

function formatMoney(amount) {
    return "₦" + Number(amount).toLocaleString("en-NG", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function showMessage(element, message, success) {
    element.textContent = message;

    element.style.color = success
        ? "#087f52"
        : "#dc2626";
}

function getStudent(admission) {
    for (var i = 0; i < students.length; i++) {
        if (students[i].admission === admission) {
            return students[i];
        }
    }

    return null;
}

function getFeeStructure(studentClass, term, session) {
    for (var i = 0; i < feeStructures.length; i++) {
        var fee = feeStructures[i];

        if (
            fee.studentClass === studentClass &&
            fee.term === term &&
            fee.session === session
        ) {
            return fee;
        }
    }

    return null;
}

function getStudentPayments(admission, term, session) {
    var total = 0;

    for (var i = 0; i < payments.length; i++) {
        var payment = payments[i];

        if (
            payment.admission === admission &&
            payment.term === term &&
            payment.session === session
        ) {
            total += Number(payment.amount);
        }
    }

    return total;
}

// =========================================
// 5. LOAD STUDENTS INTO PAYMENT FORM
// =========================================

function loadStudents() {
    paymentStudent.innerHTML =
        '<option value="">Select Student</option>';

    for (var i = 0; i < students.length; i++) {
        var student = students[i];

        var option = document.createElement("option");

        option.value = student.admission;

        option.textContent =
            student.name + " - " +
            student.admission + " (" +
            student.studentClass + ")";

        paymentStudent.appendChild(option);
    }
}

// =========================================
// 6. SET UP SCHOOL FEES
// =========================================

feeSetupForm.addEventListener("submit", function(event) {

    event.preventDefault();

    var studentClass =
        document.getElementById("fee-class").value;

    var term =
        document.getElementById("fee-term").value;

    var session =
        document.getElementById("fee-session").value.trim();

    var amount = Number(
        document.getElementById("fee-amount").value
    );

    if (!studentClass || !term || !session || amount <= 0) {
        showMessage(
            feeSetupMessage,
            "Please enter valid fee information.",
            false
        );

        return;
    }

    var existingFee = getFeeStructure(
        studentClass,
        term,
        session
    );

    if (existingFee) {

        var oldAmount = Number(existingFee.amount);

        var paymentsAlreadyMade = 0;

        for (var i = 0; i < payments.length; i++) {
            var payment = payments[i];
            var student = getStudent(payment.admission);

            if (
                student &&
                student.studentClass === studentClass &&
                payment.term === term &&
                payment.session === session
            ) {
                paymentsAlreadyMade += Number(payment.amount);
            }
        }

        // Do not reduce the fee below payments already collected.
        if (amount < oldAmount &&
            amount * students.filter(function(student) {
                return student.studentClass === studentClass;
            }).length < paymentsAlreadyMade) {

            showMessage(
                feeSetupMessage,
                "The new fee is too low compared with payments already collected.",
                false
            );

            return;
        }

        existingFee.amount = amount;

        showMessage(
            feeSetupMessage,
            "Fee structure updated successfully.",
            true
        );

    } else {

        feeStructures.push({
            studentClass: studentClass,
            term: term,
            session: session,
            amount: amount
        });

        showMessage(
            feeSetupMessage,
            "New fee structure saved successfully.",
            true
        );
    }

    saveData();

    feeSetupForm.reset();

    updateDashboard();

});

// =========================================
// 7. RECORD STUDENT PAYMENT
// =========================================

paymentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    var admission = paymentStudent.value;

    var term =
        document.getElementById("payment-term").value;

    var session =
        document.getElementById("payment-session").value.trim();

    var amount = Number(
        document.getElementById("payment-amount").value
    );

    var date =
        document.getElementById("payment-date").value;

    var method =
        document.getElementById("payment-method").value;

    var reference =
        document.getElementById("payment-reference").value.trim();

    var student = getStudent(admission);

    if (!student) {
        showMessage(
            paymentMessage,
            "Please select a valid student.",
            false
        );

        return;
    }

    if (
        !term ||
        !session ||
        !date ||
        !method ||
        amount <= 0
    ) {
        showMessage(
            paymentMessage,
            "Please complete all required payment fields.",
            false
        );

        return;
    }

    // Find the student's class fee.

    var fee = getFeeStructure(
        student.studentClass,
        term,
        session
    );

    if (!fee) {
        showMessage(
            paymentMessage,
            "No fee structure exists for this student's class, term and session.",
            false
        );

        return;
    }

    // Calculate remaining balance.

    var alreadyPaid = getStudentPayments(
        admission,
        term,
        session
    );

    var balance = Number(fee.amount) - alreadyPaid;

    if (amount > balance) {
        showMessage(
            paymentMessage,
            "Payment exceeds the outstanding balance of " +
            formatMoney(balance) + ".",
            false
        );

        return;
    }

    // Generate receipt number.

    var receiptNumber =
        "EDU" + Date.now();

    var newPayment = {
        receiptNumber: receiptNumber,
        admission: student.admission,
        studentName: student.name,
        studentClass: student.studentClass,
        term: term,
        session: session,
        amount: amount,
        date: date,
        method: method,
        reference: reference
    };

    payments.push(newPayment);

    saveData();

    showMessage(
        paymentMessage,
        "Payment recorded successfully. Receipt: " +
        receiptNumber,
        true
    );

    paymentForm.reset();

    updateDashboard();

});

// =========================================
// 8. CALCULATE DASHBOARD SUMMARY
// =========================================

function updateDashboard() {

    var totalExpected = 0;
    var totalCollected = 0;

    var studentsWithPayments = [];

    // Calculate expected fees.

    for (var i = 0; i < feeStructures.length; i++) {

        var fee = feeStructures[i];

        var classStudentCount = 0;

        for (var j = 0; j < students.length; j++) {

            if (students[j].studentClass === fee.studentClass) {
                classStudentCount++;
            }
        }

        totalExpected +=
            Number(fee.amount) * classStudentCount;
    }

    // Calculate collected fees.

    for (var k = 0; k < payments.length; k++) {

        totalCollected += Number(payments[k].amount);

        if (
            studentsWithPayments.indexOf(
                payments[k].admission
            ) === -1
        ) {
            studentsWithPayments.push(
                payments[k].admission
            );
        }
    }

    var outstanding = Math.max(
        0,
        totalExpected - totalCollected
    );

    expectedFees.textContent =
        formatMoney(totalExpected);

    collectedFees.textContent =
        formatMoney(totalCollected);

    outstandingFees.textContent =
        formatMoney(outstanding);

    paidStudents.textContent =
        studentsWithPayments.length;

    displayFeeRecords();

    displayPaymentHistory();
}

// =========================================
// 9. DISPLAY STUDENT FEE RECORDS
// =========================================

function displayFeeRecords() {

    var search = feeSearch.value.toLowerCase();

    feeRecordList.innerHTML = "";

    var foundRecords = 0;

    for (var i = 0; i < students.length; i++) {

        var student = students[i];

        var expected = 0;
        var paid = 0;

        // Add all fee structures for this student's class.

        for (var j = 0; j < feeStructures.length; j++) {

            var fee = feeStructures[j];

            if (fee.studentClass === student.studentClass) {
                expected += Number(fee.amount);
            }
        }

        // Add all payments made by this student.

        for (var k = 0; k < payments.length; k++) {

            if (payments[k].admission === student.admission) {
                paid += Number(payments[k].amount);
            }
        }

        var balance = expected - paid;

        var status = "Unpaid";
        var statusClass = "status-pending";

        if (expected > 0 && balance <= 0) {
            status = "Paid";
            statusClass = "status-paid";
        } else if (paid > 0) {
            status = "Partial";
            statusClass = "status-pending";
        }

        var searchText =
            (student.name + " " + student.admission).toLowerCase();

        if (searchText.indexOf(search) === -1) {
            continue;
        }

        var row = document.createElement("tr");

        row.innerHTML =
            "<td>" + student.admission + "</td>" +
            "<td>" + student.name + "</td>" +
            "<td>" + student.studentClass + "</td>" +
            "<td>" + formatMoney(expected) + "</td>" +
            "<td>" + formatMoney(paid) + "</td>" +
            "<td>" + formatMoney(balance) + "</td>" +
            '<td><span class="' + statusClass + '">' +
            status + "</span></td>";

        feeRecordList.appendChild(row);

        foundRecords++;
    }

    if (foundRecords === 0) {

        var emptyRow = document.createElement("tr");

        emptyRow.innerHTML =
            '<td colspan="7">No matching student fee records found.</td>';

        feeRecordList.appendChild(emptyRow);
    }
}

// =========================================
// 10. DISPLAY PAYMENT HISTORY
// =========================================

function displayPaymentHistory() {

    paymentHistory.innerHTML = "";

    if (payments.length === 0) {

        paymentHistory.innerHTML =
            '<tr><td colspan="7">No payments recorded yet.</td></tr>';

        return;
    }

    for (var i = payments.length - 1; i >= 0; i--) {

        var payment = payments[i];

        var row = document.createElement("tr");

        row.innerHTML =
            "<td>" + payment.receiptNumber + "</td>" +
            "<td>" + payment.studentName + "</td>" +
            "<td>" + payment.date + "</td>" +
            "<td>" + payment.term + "</td>" +
            "<td>" + formatMoney(payment.amount) + "</td>" +
            "<td>" + payment.method + "</td>" +
            '<td><button class="fee-action" data-receipt="' +
            payment.receiptNumber +
            '">Print Receipt</button></td>';

        paymentHistory.appendChild(row);
    }
}

// =========================================
// 11. SEARCH STUDENT FEE RECORDS
// =========================================

feeSearch.addEventListener("input", function() {
    displayFeeRecords();
});

// =========================================
// 12. PRINT PAYMENT RECEIPT
// =========================================

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(character) {
        var replacements = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return replacements[character];
    });
}

paymentHistory.addEventListener("click", function(event) {

    if (event.target.className !== "fee-action") {
        return;
    }

    var receiptNumber =
        event.target.getAttribute("data-receipt");

    var selectedPayment = null;

    for (var i = 0; i < payments.length; i++) {

        if (payments[i].receiptNumber === receiptNumber) {
            selectedPayment = payments[i];
            break;
        }
    }

    if (!selectedPayment) {
        return;
    }

    var receiptWindow = window.open("", "_blank");

    if (!receiptWindow) {
        alert("Please allow pop-ups to print receipts.");
        return;
    }

    var p = selectedPayment;

    receiptWindow.document.write(
        "<html><head><title>Payment Receipt</title>" +
        "<style>" +
        "body{font-family:Arial,sans-serif;padding:30px;color:#263445;}" +
        ".receipt{max-width:550px;margin:auto;border:1px solid #ddd;padding:25px;}" +
        "h1{color:#10233d;text-align:center;}" +
        "h1 span{color:#10a36b;}" +
        "h2{text-align:center;margin:25px 0;}" +
        "p{padding:10px 0;border-bottom:1px solid #eee;}" +
        "strong{display:inline-block;width:145px;}" +
        ".amount{font-size:22px;color:#087f52;font-weight:bold;}" +
        ".footer{text-align:center;margin-top:30px;font-size:12px;}" +
        "</style></head><body>" +

        '<div class="receipt">' +

        "<h1>Edu<span>Manage</span></h1>" +
        "<h2>School Payment Receipt</h2>" +

        "<p><strong>Receipt Number:</strong> " +
        escapeHTML(p.receiptNumber) + "</p>" +

        "<p><strong>Student Name:</strong> " +
        escapeHTML(p.studentName) + "</p>" +

        "<p><strong>Admission Number:</strong> " +
        escapeHTML(p.admission) + "</p>" +

        "<p><strong>Class:</strong> " +
        escapeHTML(p.studentClass) + "</p>" +

        "<p><strong>Academic Session:</strong> " +
        escapeHTML(p.session) + "</p>" +

        "<p><strong>Term:</strong> " +
        escapeHTML(p.term) + "</p>" +

        "<p><strong>Payment Date:</strong> " +
        escapeHTML(p.date) + "</p>" +

        "<p><strong>Payment Method:</strong> " +
        escapeHTML(p.method) + "</p>" +

        "<p><strong>Amount Paid:</strong> " +
        '<span class="amount">' +
        formatMoney(p.amount) + "</span></p>" +

        '<div class="footer">' +
        "Thank you for your payment.<br>" +
        "EduManage - Simplifying School Management" +
        "</div>" +

        "</div></body></html>"
    );

    receiptWindow.document.close();
    receiptWindow.focus();

    receiptWindow.print();
});

// =========================================
// 13. LOGOUT
// =========================================

logoutButton.addEventListener("click", function() {

    localStorage.removeItem("edumanageUser");

    window.location.href = "login.html";

});

// =========================================
// 14. FOOTER YEAR
// =========================================

document.getElementById("footer-year").textContent =
    new Date().getFullYear();

// =========================================
// 15. SET DEFAULT PAYMENT DATE
// =========================================

var today = new Date();

var year = today.getFullYear();

var month = String(today.getMonth() + 1).padStart(2, "0");

var day = String(today.getDate()).padStart(2, "0");

document.getElementById("payment-date").value =
    year + "-" + month + "-" + day;

// =========================================
// 16. INITIALIZE PAGE
// =========================================

loadStudents();

updateDashboard();


