// =============================
// Password Validation Rules
// =============================

// Select elements
const passwordInput = document.getElementById("signupPassword");
const ruleLength = document.getElementById("rule-length");
const ruleUpper = document.getElementById("rule-upper");
const ruleLower = document.getElementById("rule-lower");
const ruleSpecial = document.getElementById("rule-special");

// Regex conditions
const upperCase = /[A-Z]/;
const lowerCase = /[a-z]/;
const specialChar = /[!@#$%^&*(),.?":{}|<>]/;

if (passwordInput) {
  passwordInput.addEventListener("input", () => {
    const value = passwordInput.value;

    // Length rule
    if (value.length >= 8) {
      ruleLength.classList.remove("text-gray-600");
      ruleLength.classList.add("text-green-600");
    } else {
      ruleLength.classList.remove("text-green-600");
      ruleLength.classList.add("text-gray-600");
    }

    // Uppercase rule
    if (upperCase.test(value)) {
      ruleUpper.classList.remove("text-gray-600");
      ruleUpper.classList.add("text-green-600");
    } else {
      ruleUpper.classList.remove("text-green-600");
      ruleUpper.classList.add("text-gray-600");
    }

    // Lowercase rule
    if (lowerCase.test(value)) {
      ruleLower.classList.remove("text-gray-600");
      ruleLower.classList.add("text-green-600");
    } else {
      ruleLower.classList.remove("text-green-600");
      ruleLower.classList.add("text-gray-600");
    }

    // Special char rule
    if (specialChar.test(value)) {
      ruleSpecial.classList.remove("text-gray-600");
      ruleSpecial.classList.add("text-green-600");
    } else {
      ruleSpecial.classList.remove("text-green-600");
      ruleSpecial.classList.add("text-gray-600");
    }
  });
}
