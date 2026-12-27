// COURSE DATA
const courses = [
    {
        id: 1,
        title: "Introduction to Web Development",
        category: "Technology",
        instructor: "John Smith",
        duration: "8 Weeks",
        price: 15000,
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600",
        description: "Learn HTML, CSS and JavaScript from the beginning."
    },
    {
        id: 2,
        title: "Python Programming",
        category: "Technology",
        instructor: "David James",
        duration: "10 Weeks",
        price: 20000,
        image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600",
        description: "Learn Python programming and build practical projects."
    },
    {
        id: 3,
        title: "Digital Marketing",
        category: "Business",
        instructor: "Sarah Williams",
        duration: "6 Weeks",
        price: 12000,
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600",
        description: "Understand social media marketing and online advertising."
    },
    {
        id: 4,
        title: "UI/UX Design Fundamentals",
        category: "Design",
        instructor: "Michael Brown",
        duration: "7 Weeks",
        price: 18000,
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600",
        description: "Learn how to design attractive and user-friendly interfaces."
    },
    {
        id: 5,
        title: "Cybersecurity Fundamentals",
        category: "Technology",
        instructor: "Peter Adams",
        duration: "9 Weeks",
        price: 25000,
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600",
        description: "Understand networks, threats and basic security practices."
    },
    {
        id: 6,
        title: "Business Management",
        category: "Business",
        instructor: "Mary Johnson",
        duration: "5 Weeks",
        price: 14000,
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600",
        description: "Learn business planning and management skills."
    }
];

// STUDENT ENROLLMENT

let enrolledCourses = [];

try {
    enrolledCourses = JSON.parse(
        localStorage.getItem("learnspace-enrollments")
    ) || [];
} catch (error) {
    enrolledCourses = [];
}

// COURSE PROGRESS STORAGE
let courseProgress = {};

try {
    courseProgress = JSON.parse(
        localStorage.getItem("learnspace-progress")
    ) || {};
} catch (error) {
    courseProgress = {};
}

function saveCourseProgress() {
    localStorage.setItem(
        "learnspace-progress",
        JSON.stringify(courseProgress)
    );
}
// SAVE ENROLLMENTS
function saveEnrollments() {
    localStorage.setItem(
        "learnspace-enrollments",
        JSON.stringify(enrolledCourses)
    );
}


// ENROLL IN A COURSE
function enrollCourse(courseId) {

    const alreadyEnrolled = enrolledCourses.some(function(id) {
        return id === courseId;
    });

    if (alreadyEnrolled) {
        alert("You are already enrolled in this course.");
        return;
    }

    enrolledCourses.push(courseId);

    saveEnrollments();

    displayEnrolledCourses();
    updateStudentProfile();

    alert("Congratulations! You have enrolled successfully.");

    document.getElementById("dashboard").scrollIntoView({
        behavior: "smooth"
    });
}


// DISPLAY ENROLLED COURSES
/*function displayEnrolledCourses() {

    const enrolledContainer =
        document.getElementById("enrolled-courses");

    if (enrolledCourses.length === 0) {
        enrolledContainer.innerHTML =
            "<p>You haven't enrolled in any courses yet.</p>";
        return;
    }

    enrolledContainer.innerHTML = "";

    enrolledCourses.forEach(function(courseId) {

        const course = courses.find(function(item) {
            return item.id === courseId;
        });

        if (!course) return;

        enrolledContainer.innerHTML += `
            <div class="enrolled-card">

                <img src="${course.image}" alt="${course.title}">

                <div class="enrolled-info">
                    <h3>${course.title}</h3>

                    <p>Instructor: ${course.instructor}</p>

                    <p>Duration: ${course.duration}</p>

                    <div class="progress-bar">
                        <div class="progress-fill"></div>
                    </div>

                    <p class="progress-text">
                        0% Completed
                    </p>
                </div>

            </div>
        `;
    });
} */

function displayEnrolledCourses() {
    const enrolledContainer = document.getElementById("enrolled-courses");

    if (enrolledCourses.length === 0) {
        enrolledContainer.innerHTML =
            "<p>You haven't enrolled in any courses yet.</p>";
        return;
    }

    enrolledContainer.innerHTML = "";

    enrolledCourses.forEach(function(courseId) {
        const course = courses.find(function(item) {
            return item.id === courseId;
        });

        if (!course) return;

        const completed = courseProgress[courseId] || 0;
        const totalLessons = 5;
        const percentage = (completed / totalLessons) * 100;

        enrolledContainer.innerHTML += `
            <div class="enrolled-card">
                <img src="${course.image}" alt="${course.title}">

                <div class="enrolled-info">
                    <h3>${course.title}</h3>

                    <p>Instructor: ${course.instructor}</p>
                    <p>Duration: ${course.duration}</p>

                    <div class="progress-bar">
                        <div class="progress-fill"
                            style="width: ${percentage}%;">
                        </div>
                    </div>

                    <p class="progress-text">
                        ${percentage}% Completed
                        (${completed}/${totalLessons} lessons)
                    </p>
        
                    <p class="course-status ${completed >= totalLessons ? "completed" : ""}">
    ${completed >= totalLessons
        ? "✓ Course Completed"
        : "● In Progress"}
</p>

                    <button onclick="openLessonViewer(${courseId})">
    Start Learning
</button>
        
                    <button
                        onclick="markLessonComplete(${courseId})"
                        ${completed >= totalLessons ? "disabled" : ""}>
                        ${completed >= totalLessons
                            ? "Course Completed"
                            : "Mark Lesson Complete"}
                    </button>
                </div>
            </div>
        `;
    });
}


// GET HTML ELEMENTS
const courseList = document.getElementById("course-list");
const searchInput = document.getElementById("course-search");
const filterButtons = document.querySelectorAll(".filter-btn");

let selectedCategory = "All";


// DISPLAY COURSES
function displayCourses() {

    const searchText = searchInput.value.toLowerCase();

    const filteredCourses = courses.filter(function(course) {

        const matchesSearch =
            course.title.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            course.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    courseList.innerHTML = "";

    if (filteredCourses.length === 0) {
        courseList.innerHTML = "<p>No courses found.</p>";
        return;
    }

    filteredCourses.forEach(function(course) {

        courseList.innerHTML += `
            <div class="course-card">

                <img src="${course.image}" alt="${course.title}">

                <div class="course-info">

                    <span class="course-category">
                        ${course.category}
                    </span>

                    <h3>${course.title}</h3>

                    <p>Instructor: ${course.instructor}</p>

                    <p>Duration: ${course.duration}</p>

                    <p class="course-price">
                        ₦${course.price.toLocaleString("en-NG")}
                    </p>
        
                    <button onclick="showCourseDetails(${course.id})">
                        View Details
                    </button>

                    <button onclick="enrollCourse(${course.id})">
                        Enroll Now
                    </button>

                </div>

            </div>
        `;
    });
}


// SEARCH COURSES
searchInput.addEventListener("input", displayCourses);


// FILTER COURSES
filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        selectedCategory = button.dataset.category;

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        displayCourses();
    });
});


// INITIAL DISPLAY
displayCourses();
displayEnrolledCourses();


// COURSE DETAILS MODAL

const courseModal = document.getElementById("course-modal");

let selectedCourseId = null;


// OPEN COURSE DETAILS
function showCourseDetails(courseId) {

    const course = courses.find(function(item) {
        return item.id === courseId;
    });

    if (!course) return;

    selectedCourseId = courseId;

    document.getElementById("modal-image").src = course.image;

    document.getElementById("modal-category").textContent =
        course.category;

    document.getElementById("modal-title").textContent =
        course.title;

    document.getElementById("modal-instructor").textContent =
        "Instructor: " + course.instructor;

    document.getElementById("modal-duration").textContent =
        "Duration: " + course.duration;

    document.getElementById("modal-description").textContent =
        course.description;

    document.getElementById("modal-price").textContent =
        "₦" + course.price.toLocaleString("en-NG");

    courseModal.hidden = false;
}


// CLOSE MODAL
document.getElementById("close-modal").addEventListener("click", function() {
    courseModal.hidden = true;
});


// CLOSE WHEN BACKGROUND IS CLICKED
courseModal.addEventListener("click", function(event) {

    if (event.target === courseModal) {
        courseModal.hidden = true;
    }

});


// ENROLL FROM MODAL
document.getElementById("modal-enroll").addEventListener("click", function() {

    if (selectedCourseId !== null) {
        enrollCourse(selectedCourseId);
        courseModal.hidden = true;
    }

});


// MARK LESSON AS COMPLETED
function markLessonComplete(courseId) {
    const completed = courseProgress[courseId] || 0;

    if (completed >= 5) {
        alert("You have completed this course!");
        return;
    }

    courseProgress[courseId] = completed + 1;

    saveCourseProgress();
    displayEnrolledCourses();
    updateStudentProfile();

    if (courseProgress[courseId] === 5) {
        alert("Congratulations! You have completed this course!");
    }
}



// AUTHENTICATION SYSTEM

const authModal = document.getElementById("auth-modal");
const signupForm = document.getElementById("signup-form");
const loginForm = document.getElementById("login-form");

const authHeading = document.getElementById("auth-heading");
const authDescription = document.getElementById("auth-description");
const authMessage = document.getElementById("auth-message");

const loginButton = document.getElementById("login-btn");
const signupButton = document.getElementById("signup-btn");

let currentUser = JSON.parse(
    localStorage.getItem("learnspace-user")
) || null;

function openAuth(mode) {
    authModal.hidden = false;
    authMessage.textContent = "";

    if (mode === "signup") {
        signupForm.hidden = false;
        loginForm.hidden = true;

        authHeading.textContent = "Create Your Account";
        authDescription.textContent =
            "Join LearnSpace and start learning.";

        document.getElementById("auth-switch").innerHTML =
            'Already have an account? <span id="show-login">Login</span>';
    } else {
        signupForm.hidden = true;
        loginForm.hidden = false;

        authHeading.textContent = "Welcome Back";
        authDescription.textContent =
            "Login to continue your learning journey.";

        document.getElementById("auth-switch").innerHTML =
            'New to LearnSpace? <span id="show-signup">Sign Up</span>';
    }
}

loginButton.addEventListener("click", function() {
    openAuth("login");
});

signupButton.addEventListener("click", function() {
    openAuth("signup");
});

document.getElementById("close-auth").addEventListener("click", function() {
    authModal.hidden = true;
});

authModal.addEventListener("click", function(event) {
    if (event.target === authModal) {
        authModal.hidden = true;
    }
});

// SWITCH BETWEEN FORMS

document.getElementById("auth-switch").addEventListener("click", function(event) {
    if (event.target.id === "show-login") {
        openAuth("login");
    }

    if (event.target.id === "show-signup") {
        openAuth("signup");
    }
});

// REGISTER ACCOUNT

// REGISTER ACCOUNT

signupForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("signup-name").value.trim();
    const email = document.getElementById("signup-email").value.trim().toLowerCase();
    const password = document.getElementById("signup-password").value;

    if (password.length < 6) {
        authMessage.textContent =
            "Password must contain at least 6 characters.";
        return;
    }

    let users = JSON.parse(localStorage.getItem("learnspace-users")) || [];

    const existingUser = users.find(function(user) {
        return user.email === email;
    });

    if (existingUser) {
        authMessage.textContent = "This email is already registered.";
        return;
    }

    users.push({
        name: name,
        email: email,
        password: password
    });

    localStorage.setItem("learnspace-users", JSON.stringify(users));

    currentUser = { name: name, email: email };

    localStorage.setItem(
        "learnspace-user",
        JSON.stringify(currentUser)
    );

    signupForm.reset();
    updateUserInterface();
    authModal.hidden = true;

    alert("Account created successfully!");
});

// LOGIN

// LOGIN

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("login-email").value.trim().toLowerCase();
    const password = document.getElementById("login-password").value;

    let users = JSON.parse(localStorage.getItem("learnspace-users")) || [];

    const user = users.find(function(item) {
        return item.email === email && item.password === password;
    });

    if (!user) {
        authMessage.textContent =
            "Incorrect email or password. Please try again.";
        return;
    }

    currentUser = {
        name: user.name,
        email: user.email
    };

    localStorage.setItem(
        "learnspace-user",
        JSON.stringify(currentUser)
    );

    loginForm.reset();
    updateUserInterface();
    authModal.hidden = true;

    alert("Welcome back, " + currentUser.name + "!");
});

// LOGOUT AND HEADER UPDATE

function updateUserInterface() {
    if (currentUser) {
        loginButton.textContent = "Logout";
        signupButton.hidden = true;
    } else {
        loginButton.textContent = "Login";
        signupButton.hidden = false;
    }
    updateStudentProfile();
}

loginButton.addEventListener("click", function() {
    if (currentUser) {
        currentUser = null;
        localStorage.removeItem("learnspace-user");
        updateUserInterface();
        alert("You have logged out.");
    }
});

updateUserInterface();




// STUDENT PROFILE DASHBOARD

function updateStudentProfile() {

    const profileName = document.getElementById("profile-name");
    const profileEmail = document.getElementById("profile-email");
    const profileAvatar = document.getElementById("profile-avatar");

    const totalEnrolled = document.getElementById("total-enrolled");
    const completedCourses = document.getElementById("completed-courses");

    if (currentUser) {
        profileName.textContent = "Welcome, " + currentUser.name;
        profileEmail.textContent = currentUser.email;
        profileAvatar.textContent =
            currentUser.name.charAt(0).toUpperCase();
    } else {
        profileName.textContent = "Welcome, Student";
        profileEmail.textContent = "Login to view your profile";
        profileAvatar.textContent = "S";
    }

    totalEnrolled.textContent = enrolledCourses.length;

    const completedCount = enrolledCourses.filter(function(courseId) {
        return (courseProgress[courseId] || 0) >= 5;
    }).length;

    completedCourses.textContent = completedCount;
}




// MOBILE NAVIGATION

const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

menuToggle.addEventListener("click", function() {
    mainNav.classList.toggle("show-menu");
});

// CLOSE MENU AFTER CLICKING A LINK

const navLinks = mainNav.querySelectorAll("a");

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        mainNav.classList.remove("show-menu");
    });
});


// LESSON VIEWER

const lessonModal = document.getElementById("lesson-modal");

let activeCourseId = null;
let activeLesson = 0;

const lessonTitles = [
    "Introduction to the Course",
    "Understanding the Fundamentals",
    "Important Concepts",
    "Practical Application",
    "Course Review"
];

function openLessonViewer(courseId) {

    const course = courses.find(function(item) {
        return item.id === courseId;
    });

    if (!course) return;

    activeCourseId = courseId;

    const completed = courseProgress[courseId] || 0;

    activeLesson = Math.min(completed, 4);

    document.getElementById("lesson-course-title").textContent =
        course.title;

    document.getElementById("lesson-list").innerHTML = "";

    lessonTitles.forEach(function(title, index) {

        const button = document.createElement("button");

        button.className = "lesson-item";

        button.textContent =
            (index < completed ? "✓ " : "") +
            "Lesson " + (index + 1) + ": " + title;

        button.addEventListener("click", function() {
            showLesson(index);
        });

        document.getElementById("lesson-list").appendChild(button);
    });

    showLesson(activeLesson);

    lessonModal.hidden = false;
}

function showLesson(index) {

    activeLesson = index;

    const course = courses.find(function(item) {
        return item.id === activeCourseId;
    });

    document.getElementById("lesson-number").textContent =
        "Lesson " + (index + 1) + " of 5";

    document.getElementById("lesson-title").textContent =
        lessonTitles[index];

    document.getElementById("lesson-body").innerHTML = `
        <p>
            Welcome to <strong>${course.title}</strong>.
            This lesson introduces an important part of your learning journey.
        </p>

        <p>
            <strong>What you will learn:</strong>
        </p>

        <ul>
            <li>Understand the topic and its purpose.</li>
            <li>Identify important terms and concepts.</li>
            <li>Understand how the topic is applied in practice.</li>
        </ul>

        <p>
            <strong>Learning activity:</strong>
            Write down three important things you have learned
            from this lesson and think about how you can apply them.
        </p>
    `;

    const buttons = document.querySelectorAll(".lesson-item");

    buttons.forEach(function(button, buttonIndex) {
        button.classList.toggle("active", buttonIndex === index);
    });

    const completed = courseProgress[activeCourseId] || 0;

    const completeButton = document.getElementById("complete-lesson");

    if (index < completed) {
        completeButton.textContent = "Lesson Completed";
        completeButton.disabled = true;
    } else if (index === completed) {
        completeButton.textContent = "Mark Lesson Complete";
        completeButton.disabled = false;
    } else {
        completeButton.textContent = "Complete Previous Lessons First";
        completeButton.disabled = true;
    }
}

// COMPLETE CURRENT LESSON

document.getElementById("complete-lesson").addEventListener("click", function() {

    const completed = courseProgress[activeCourseId] || 0;

    if (activeLesson !== completed) return;

    courseProgress[activeCourseId] = completed + 1;

    saveCourseProgress();

    displayEnrolledCourses();
    updateStudentProfile();

    if (courseProgress[activeCourseId] === 5) {
        alert("Congratulations! You have completed this course.");
        lessonModal.hidden = true;
        return;
    }

    openLessonViewer(activeCourseId);
});

// CLOSE LESSON VIEWER

document.getElementById("close-lesson").addEventListener("click", function() {
    lessonModal.hidden = true;
});

lessonModal.addEventListener("click", function(event) {
    if (event.target === lessonModal) {
        lessonModal.hidden = true;
    }
});


