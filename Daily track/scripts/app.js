
const habitInput = document.getElementById("habit-input");
const addHabitButton = document.getElementById("add-habit");
const habitList = document.getElementById("habit-list");
const habitCategory = document.getElementById("habit-category");
const categoryFilter = document.getElementById("category-filter");

const totalHabits = document.getElementById("total-habits");
const completedHabits = document.getElementById("completed-habits");
const dailyProgress = document.getElementById("daily-progress");
const progressBar = document.getElementById("progress-bar");




// DISPLAY TODAY'S DATE

function displayDate() {
    const dateElement = document.getElementById("today-date");

    const today = new Date();

    dateElement.textContent = today.toLocaleDateString(
        "en-US",
        {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        }
    );
}


// SHOW NOTIFICATIONS

function showToast(message) {
    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(function() {
        toast.classList.remove("show");
    }, 2500);
}

// GET TODAY'S DATE

function getToday() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


// GET A DATE BEFORE OR AFTER TODAY

function getDateOffset(offset) {
    const date = new Date();
    date.setDate(date.getDate() + offset);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


// LOAD SAVED HABITS

let habits = [];

try {
    const savedHabits = localStorage.getItem("dailytrack-habits");

    habits = savedHabits ? JSON.parse(savedHabits) : [];

    if (!Array.isArray(habits)) {
        habits = [];
    }

    // Upgrade habits saved by our previous version
    habits = habits.map(function(habit) {
        if (!Array.isArray(habit.completedDates)) {
            habit.completedDates = habit.completedDate
                ? [habit.completedDate]
                : [];
        }

        delete habit.completedDate;

        return habit;
    });

} catch (error) {
    habits = [];
}


// SAVE HABITS

function saveHabits() {
    localStorage.setItem(
        "dailytrack-habits",
        JSON.stringify(habits)
    );
}


// ADD HABIT

function addHabit() {
    const name = habitInput.value.trim();

    if (name === "") {
        showToast("Please enter a habit first.");
        return;
    }

    const newHabit = {
        id: Date.now(),
        name: name,
        category: habitCategory.value,
        completedDates: []
    };

    habits.push(newHabit);

    saveHabits();

    habitInput.value = "";
    showToast("New habit added successfully")

    renderHabits();
}


// COMPLETE OR UNCOMPLETE HABIT

function toggleHabit(id) {
    const habit = habits.find(function(item) {
        return item.id === id;
    });

    if (!habit) return;

    const today = getToday();

    if (habit.completedDates.includes(today)) {
        habit.completedDates =
            habit.completedDates.filter(function(date) {
                return date !== today;
            });
        showToast("Habit Marked as incomplete")
    } else {
        habit.completedDates.push(today);
        
        showToast("Great work!! Habit completed.")
    }

    saveHabits();
    renderHabits();
}


// EDIT HABIT

function editHabit(id) {
    const habit = habits.find(function(item) {
        return item.id === id;
    });

    if (!habit) return;

    const newName = prompt("Edit your habit:", habit.name);

    if (newName === null) return;

    if (newName.trim() === "") {
        alert("Habit name cannot be empty.");
        return;
    }

    habit.name = newName.trim();

    saveHabits();
    showToast("Habit updated successfully!")
    renderHabits();
}


// DELETE HABIT

function deleteHabit(id) {
    const confirmed = confirm(
        "Are you sure you want to delete this habit?"
    );

    if (!confirmed) return;

    habits = habits.filter(function(habit) {
        return habit.id !== id;
    });

    saveHabits();
    showToast("Habit deleted successfully!")
    renderHabits();
}


// CALCULATE CURRENT STREAK

function calculateStreak(habit) {
    let streak = 0;
    let offset = 0;

    // If today is not completed, check from yesterday
    if (!habit.completedDates.includes(getToday())) {
        offset = -1;
    }

    while (
        habit.completedDates.includes(getDateOffset(offset))
    ) {
        streak++;
        offset--;
    }

    return streak;
}


// DISPLAY HABITS

function renderHabits() {
    habitList.innerHTML = "";

    
if (habits.length === 0) {
    const emptyMessage = document.createElement("div");

    emptyMessage.className = "empty-state";

    const icon = document.createElement("span");
    icon.textContent = "🌱";

    const message = document.createElement("p");
    message.textContent =
        "Your journey starts here. Add your first habit!";

    emptyMessage.appendChild(icon);
    emptyMessage.appendChild(message);

    habitList.appendChild(emptyMessage);
}


    habits.forEach(function(habit) {
        const isCompleted =
            habit.completedDates.includes(getToday());

        const streak = calculateStreak(habit);

        const card = document.createElement("div");
        card.className = "habit-card";

        if (isCompleted) {
            card.classList.add("completed");
        }

        const details = document.createElement("div");
        details.className = "habit-details";

        const name = document.createElement("h3");
        name.textContent = habit.name;
        
        const category = document.createElement("span");
        
        category.className = "habit-category-label";
        
        category.textContent = habit.category ||
        "personal";

        const streakText = document.createElement("p");
        streakText.className = "streak";
        streakText.textContent = "🔥 " + streak + " day streak";

        details.appendChild(name);
        details.appendChild(category);
        details.appendChild(streakText);

        const actions = document.createElement("div");
        actions.className = "habit-actions";

        const completeButton = document.createElement("button");

        completeButton.textContent = isCompleted
            ? "Completed ✓"
            : "Complete";

        completeButton.className = "complete-btn";

        completeButton.addEventListener("click", function() {
            toggleHabit(habit.id);
        });

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";

        editButton.addEventListener("click", function() {
            editHabit(habit.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteHabit(habit.id);
        });

        actions.appendChild(completeButton);
        actions.appendChild(editButton);
        actions.appendChild(deleteButton);

        card.appendChild(details);
        card.appendChild(actions);

        habitList.appendChild(card);
    });

    updateStatistics();
    renderWeeklyCalendar();
}


// UPDATE DASHBOARD STATISTICS

function updateStatistics() {
    const total = habits.length;

    const completed = habits.filter(function(habit) {
        return habit.completedDates.includes(getToday());
    }).length;

    const percentage = total > 0
        ? Math.round((completed / total) * 100)
        : 0;

    totalHabits.textContent = total;
    completedHabits.textContent = completed;
    dailyProgress.textContent = percentage + "%";

    progressBar.style.width = percentage + "%";

    // UPDATE MOTIVATIONAL MESSAGE

    const motivationMessage =
        document.getElementById("motivation-message");

    if (total === 0) {
        motivationMessage.textContent =
            "Start by adding your first habit!";

    } else if (percentage === 0) {
        motivationMessage.textContent =
            "Every journey starts with one step.";

    } else if (percentage <= 25) {
        motivationMessage.textContent =
            "Good start! Keep going.";

    } else if (percentage <= 50) {
        motivationMessage.textContent =
            "You're making progress!";

    } else if (percentage <= 75) {
        motivationMessage.textContent =
            "Almost there. Keep pushing!";

    } else if (percentage < 100) {
        motivationMessage.textContent =
            "You're doing great. One more push!";

    } else {
        motivationMessage.textContent =
            "Excellent! You've completed all your habits today!";
    }
}

// RENDER THE LAST SEVEN DAYS

function renderWeeklyCalendar() {
    const calendar = document.getElementById("weekly-calendar");

    const weeklyCompletions =
        document.getElementById("weekly-completions");

    const weeklyRate =
        document.getElementById("weekly-rate");

    calendar.innerHTML = "";

    let totalCompletions = 0;

    const totalPossible = habits.length * 7;

    for (let i = -6; i <= 0; i++) {

        const date = getDateOffset(i);

        const completedCount = habits.filter(function(habit) {
            return habit.completedDates.includes(date);
        }).length;

        totalCompletions += completedCount;

        // Convert the date into a readable day name
        const parts = date.split("-");

        const dateObject = new Date(
            Number(parts[0]),
            Number(parts[1]) - 1,
            Number(parts[2])
        );

        const dayName = dateObject.toLocaleDateString(
            "en-US",
            { weekday: "short" }
        );

        const dayNumber = dateObject.getDate();

        const dayCard = document.createElement("div");

        dayCard.className = "calendar-day";

        if (completedCount > 0) {
            dayCard.classList.add("has-activity");
        } else {
            dayCard.classList.add("no-activity");
        }

        if (i === 0) {
            dayCard.classList.add("today");
        }

        const name = document.createElement("p");
        name.className = "day-name";
        name.textContent = dayName;

        const number = document.createElement("p");
        number.className = "day-number";
        number.textContent = dayNumber;

        const status = document.createElement("p");
        status.className = "day-status";

        status.textContent = completedCount > 0
            ? completedCount + " done"
            : "No activity";

        dayCard.appendChild(name);
        dayCard.appendChild(number);
        dayCard.appendChild(status);

        calendar.appendChild(dayCard);
    }

    const rate = totalPossible > 0
        ? Math.round((totalCompletions / totalPossible) * 100)
        : 0;

    weeklyCompletions.textContent = totalCompletions;

    weeklyRate.textContent = rate + "%";
}


// CONNECT BUTTONS

addHabitButton.addEventListener("click", addHabit);

habitInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addHabit();
    }
});


// INITIAL DISPLAY

displayDate();
renderHabits();
