const form = document.getElementById("form");
const password = document.getElementById("password");
const strengthBar = document.getElementById("strengthBar");
const togglePassword = document.getElementById("togglePassword");
const toggleTheme = document.getElementById("toggleTheme");
const successMessage = document.getElementById("successMessage");

// Real-time validation
form.addEventListener("input", validateForm);

// Submit
form.addEventListener("submit", function (e) {
  e.preventDefault();
  if (validateForm()) {
    saveToLocalStorage();
    successMessage.innerText = "🎉 Registration Successful!";
    form.reset();
    strengthBar.style.width = "0%";
  }
});

// Password strength
password.addEventListener("input", function () {
  const value = password.value;
  let strength = 0;

  if (value.length > 5) strength += 25;
  if (/[A-Z]/.test(value)) strength += 25;
  if (/[0-9]/.test(value)) strength += 25;
  if (/[@$!%*?&]/.test(value)) strength += 25;

  strengthBar.style.width = strength + "%";

  if (strength <= 50) {
    strengthBar.style.background = "red";
  } else if (strength <= 75) {
    strengthBar.style.background = "orange";
  } else {
    strengthBar.style.background = "green";
  }
});

// Show/Hide password
togglePassword.addEventListener("click", function () {
  const type = password.type === "password" ? "text" : "password";
  password.type = type;
});

// Theme toggle
toggleTheme.addEventListener("click", function () {
  document.body.classList.toggle("dark");
});

// Validation function
function validateForm() {
  let isValid = true;
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const mobile = document.getElementById("mobile");
  const confirmPassword = document.getElementById("confirmPassword");

  clearErrors();

  if (name.value.trim() === "") {
    showError(name, "Name is required");
    isValid = false;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.value.match(emailPattern)) {
    showError(email, "Invalid email");
    isValid = false;
  }

  if (!/^[0-9]{10}$/.test(mobile.value)) {
    showError(mobile, "Enter valid 10-digit mobile");
    isValid = false;
  }

  if (password.value.length < 6) {
    showError(password, "Minimum 6 characters");
    isValid = false;
  }

  if (password.value !== confirmPassword.value) {
    showError(confirmPassword, "Passwords do not match");
    isValid = false;
  }

  return isValid;
}

function showError(input, message) {
  const small = input.parentElement.querySelector("small");
  small.innerText = message;
}

function clearErrors() {
  document.querySelectorAll("small").forEach((el) => (el.innerText = ""));
}

// LocalStorage
function saveToLocalStorage() {
  const userData = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    mobile: document.getElementById("mobile").value,
  };

  localStorage.setItem("user", JSON.stringify(userData));
}
