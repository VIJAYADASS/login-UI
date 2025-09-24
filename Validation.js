// =============================
// Global Variables
// =============================
let users = JSON.parse(localStorage.getItem("users")) || {};
let resetCodes = {};
const adminEmail = "admin@example.com";

// =============================
// Save Users to Local Storage
// =============================
function saveUsers() {
  localStorage.setItem("users", JSON.stringify(users));
}

// =============================
// SIGN UP
// =============================
function signup() {
  const name = document.getElementById("signupName").value;
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;

  if (!name || !email || !password) return alert("All fields are required!");
  users[email] = { name, email, password };
  saveUsers();
  alert("Sign up successful! Please login.");
  window.location.href = "Login.html";
}

// =============================
// LOGIN
// =============================
function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  if (!users[email] || users[email].password !== password) {
    return alert("Invalid email or password!");
  }

  localStorage.setItem("loggedInUser", email);
  window.location.href = "dashboard.html";
}

// =============================
// DASHBOARD (Welcome message)
// =============================
window.addEventListener("DOMContentLoaded", () => {
  const userEmail = localStorage.getItem("loggedInUser");
  if (userEmail && document.getElementById("welcomeText")) {
    const user = users[userEmail];
    document.getElementById("welcomeText").innerText =
      userEmail === adminEmail
        ? `Hello Admin (${userEmail}) 👑`
        : `Hello ${user.name} (${userEmail})`;
  }
});

// =============================
// FORGOT PASSWORD
// =============================
function sendCode() {
  const email = document.getElementById("forgotEmail").value;
  if (!users[email]) return alert("No account with this email!");

  const code = Math.floor(10000 + Math.random() * 90000); // 5-digit
  resetCodes[email] = code;

  alert(`Code sent to ${email}: ${code} (simulated)`);

  document.getElementById("resetCode").classList.remove("hidden");
  document.getElementById("verifyBtn").classList.remove("hidden");
}

function verifyCode() {
  const email = document.getElementById("forgotEmail").value;
  const code = document.getElementById("resetCode").value;

  if (resetCodes[email] && resetCodes[email].toString() === code) {
    alert("Code verified! Please reset your password.");
    users[email].password = prompt("Enter new password:");
    saveUsers();
    alert("Password reset successful!");
    window.location.href = "Login.html";
  } else {
    alert("Invalid code!");
  }
}

// =============================
// LOGOUT
// =============================
function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "Login.html";
}
