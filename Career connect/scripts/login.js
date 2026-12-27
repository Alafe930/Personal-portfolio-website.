
const loginForm = document.getElementById("login-form");
const loginMessage = document.getElementById("login-message");

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const email = document.getElementById("login-email").value.trim();
  const password = document.getElementById("login-password").value;

  const result = loginUser(email, password);

  loginMessage.className = "form-message";

  if (!result.success) {
    loginMessage.textContent = result.message;
    loginMessage.classList.add("error");
    return;
  }

  loginMessage.textContent = "Login successful. Redirecting...";
  loginMessage.classList.add("success");

  setTimeout(function () {
    if (result.user.role === "employer") {
      window.location.href = "employer/dashboard.html";
    } else {
      window.location.href = "seeker/dashboard.html";
    }
  }, 800);
});
