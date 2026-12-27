
const registerForm = document.getElementById("register-form");
const roleSelect = document.getElementById("register-role");
const companyField = document.getElementById("company-field");
const registerMessage = document.getElementById("register-message");

roleSelect.addEventListener("change", function () {
  if (roleSelect.value === "employer") {
    companyField.classList.remove("hidden");
    document.getElementById("company-name").required = true;
  } else {
    companyField.classList.add("hidden");
    document.getElementById("company-name").required = false;
  }
});

registerForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const role = roleSelect.value;
  const name = document.getElementById("register-name").value.trim();
  const email = document.getElementById("register-email").value.trim();
  const phone = document.getElementById("register-phone").value.trim();
  const password = document.getElementById("register-password").value;
  const confirmPassword = document.getElementById("confirm-password").value;
  const company = document.getElementById("company-name").value.trim();

  registerMessage.className = "form-message";

  if (password.length < 6) {
    registerMessage.textContent = "Password must contain at least 6 characters.";
    registerMessage.classList.add("error");
    return;
  }

  if (password !== confirmPassword) {
    registerMessage.textContent = "Your passwords do not match.";
    registerMessage.classList.add("error");
    return;
  }

  if (role === "employer" && !company) {
    registerMessage.textContent = "Please enter your company name.";
    registerMessage.classList.add("error");
    return;
  }

  const result = registerUser({
    role,
    name,
    email,
    phone,
    company,
    password
  });

  registerMessage.textContent = result.message;
  registerMessage.classList.add(result.success ? "success" : "error");

  if (result.success) {
    registerForm.reset();
    companyField.classList.add("hidden");

    setTimeout(function () {
      window.location.href = "login.html";
    }, 1200);
  }
});
