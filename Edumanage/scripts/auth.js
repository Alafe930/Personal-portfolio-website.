
/* =====================================
   EDUMANAGE
   AUTHENTICATION JAVASCRIPT
===================================== */


/* 1. DEMONSTRATION USER ACCOUNTS */

const demoUsers = [
    {
        name: "School Administrator",
        email: "admin@edumanage.com",
        password: "admin123",
        role: "administrator"
    },

    {
        name: "School Teacher",
        email: "teacher@edumanage.com",
        password: "teacher123",
        role: "teacher"
    },

    {
        name: "Student Account",
        email: "student@edumanage.com",
        password: "student123",
        role: "student"
    },

    {
        name: "Parent Account",
        email: "parent@edumanage.com",
        password: "parent123",
        role: "parent"
    }
];


/* 2. GET REGISTERED USERS */

function getRegisteredUsers() {

    const savedUsers = localStorage.getItem("edumanageUsers");

    if (savedUsers) {

        return JSON.parse(savedUsers);

    }

    return [];

}


/* 3. REGISTRATION FORM */

const registerForm = document.getElementById("register-form");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const fullname = document.getElementById("fullname").value.trim();

        const email = document.getElementById("register-email").value.trim().toLowerCase();

        const role = document.getElementById("role").value;

        const password = document.getElementById("register-password").value;

        const confirmPassword = document.getElementById("confirm-password").value;


        /* CHECK PASSWORD MATCH */

        if (password !== confirmPassword) {

            alert("Your passwords do not match.");

            return;

        }


        /* GET EXISTING ACCOUNTS */

        const registeredUsers = getRegisteredUsers();


        /* CHECK FOR DUPLICATE EMAIL */

        const emailExists = demoUsers.some(function(user) {

            return user.email === email;

        }) || registeredUsers.some(function(user) {

            return user.email === email;

        });


        if (emailExists) {

            alert("This email address is already registered.");

            return;

        }


        /* CREATE NEW ACCOUNT */

        const newUser = {

            name: fullname,
            email: email,
            password: password,
            role: role

        };


        /* SAVE ACCOUNT */

        registeredUsers.push(newUser);

        localStorage.setItem(
            "edumanageUsers",
            JSON.stringify(registeredUsers)
        );


        alert("Registration successful! You can now log in.");

        window.location.href = "login.html";

    });

}


/* 4. LOGIN FORM */

const loginForm = document.getElementById("login-form");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("email").value.trim().toLowerCase();

        const password = document.getElementById("password").value;


        /* COMBINE DEMO AND REGISTERED USERS */

        const allUsers = demoUsers.concat(getRegisteredUsers());


        /* FIND ACCOUNT */

        const matchedUser = allUsers.find(function(user) {

            return user.email === email &&
                   user.password === password;

        });


        if (matchedUser) {

            const currentUser = {

                name: matchedUser.name,
                email: matchedUser.email,
                role: matchedUser.role

            };


            /* SAVE LOGIN SESSION */

            localStorage.setItem(
                "edumanageUser",
                JSON.stringify(currentUser)
            );


            alert("Welcome, " + matchedUser.name + "! Login successful.");


            /* REDIRECT BASED ON USER ROLE */

            if (matchedUser.role === "administrator") {

                window.location.href = "admin-dashboard.html";

            } else if (matchedUser.role === "student") {

                window.location.href = "student-dashboard.html";

            }  else if (matchedUser.role === "teacher") {

                window.location.href = "teacher-dashboard.html";

            } else if (matchedUser.role === "parent") {

                window.location.href = "parent-dashboard.html";

            }

        } else {

            alert("Invalid email address or password. Please try again.");

        }

    });

}


/* 5. AUTOMATIC FOOTER YEAR */

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}
