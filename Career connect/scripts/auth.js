
function getUsers() {
  return JSON.parse(localStorage.getItem("careerconnect_users")) || [];
}

function saveUsers(users) {
  localStorage.setItem("careerconnect_users", JSON.stringify(users));
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem("careerconnect_current_user"));
}

function registerUser(user) {
  const users = getUsers();

  const existingUser = users.find(
    account => account.email.toLowerCase() === user.email.toLowerCase()
  );

  if (existingUser) {
    return {
      success: false,
      message: "An account with this email already exists."
    };
  }

  user.id = Date.now();
  users.push(user);
  saveUsers(users);

  return {
    success: true,
    message: "Account created successfully."
  };
}

function loginUser(email, password) {
  const users = getUsers();

  const user = users.find(account =>
    account.email.toLowerCase() === email.toLowerCase() &&
    account.password === password
  );

  if (!user) {
    return {
      success: false,
      message: "Incorrect email or password."
    };
  }

  const sessionUser = { ...user };
  delete sessionUser.password;

  localStorage.setItem(
    "careerconnect_current_user",
    JSON.stringify(sessionUser)
  );

  return {
    success: true,
    user: sessionUser
  };
}

function logoutUser() {
  localStorage.removeItem("careerconnect_current_user");
}
