
/* =================================
   VÉRA RESERVATION SYSTEM
================================= */

const veraReservationForm = document.getElementById("reservationForm");
const veraReservationDate = document.getElementById("reservationDate");
const veraReservationSuccess = document.getElementById("reservationSuccess");
const veraNewReservationBtn = document.getElementById("newReservationBtn");

// Set today's date as the earliest booking date
const today = new Date();

const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");

if (veraReservationDate) {
    veraReservationDate.min = localToday;
}

// Handle reservation submission
if (veraReservationForm) {

    veraReservationForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const customerName = document.getElementById("reservationName").value.trim();
        const customerPhone = document.getElementById("reservationPhone").value.trim();
        const customerEmail = document.getElementById("reservationEmail").value.trim();

        const guests = document.getElementById("reservationGuests").value;
        const reservationDate = veraReservationDate.value;
        const reservationTime = document.getElementById("reservationTime").value;

        const occasion = document.getElementById("reservationOccasion").value;
        const notes = document.getElementById("reservationNotes").value.trim();

        // Check that required information is available
        if (
            !customerName ||
            !customerPhone ||
            !customerEmail ||
            !guests ||
            !reservationDate ||
            !reservationTime
        ) {
            alert("Please complete all required fields.");
            return;
        }

        // Prevent past-date reservations
        if (reservationDate < localToday) {
            alert("Please select today or a future date.");
            return;
        }

        // Generate reservation reference
        const reservationReference =
            "VERA-RES-" + Date.now().toString().slice(-8);

        // Create reservation object
        const veraReservation = {
            reference: reservationReference,

            customer: {
                name: customerName,
                phone: customerPhone,
                email: customerEmail
            },

            booking: {
                guests: guests,
                date: reservationDate,
                time: reservationTime,
                occasion: occasion,
                notes: notes
            },

            status: "Pending",
            createdAt: new Date().toISOString()
        };

        // Retrieve existing reservations
        let savedReservations = [];

        try {
            savedReservations = JSON.parse(
                localStorage.getItem("veraReservations")
            ) || [];

            if (!Array.isArray(savedReservations)) {
                savedReservations = [];
            }

        } catch (error) {
            savedReservations = [];
        }

        // Save the new reservation
        savedReservations.push(veraReservation);

        try {
            localStorage.setItem(
                "veraReservations",
                JSON.stringify(savedReservations)
            );
        } catch (error) {
            alert("Unable to save your reservation in this browser.");
            return;
        }

        // Display success message
        veraReservationForm.hidden = true;
        veraReservationSuccess.hidden = false;

        // Show reference number
        veraReservationSuccess.querySelector("p").textContent =
            "Thank you, " + customerName +
            ". Your demo reservation request " +
            reservationReference +
            " has been recorded in this browser. It is not a confirmed real booking.";

        // Scroll to success message
        veraReservationSuccess.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

}

// Allow another reservation
if (veraNewReservationBtn) {

    veraNewReservationBtn.addEventListener("click", function() {

        veraReservationForm.reset();

        veraReservationForm.hidden = false;
        veraReservationSuccess.hidden = true;

        window.scrollTo({
            top: veraReservationForm.offsetTop - 120,
            behavior: "smooth"
        });

    });

}


