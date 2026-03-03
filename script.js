document.addEventListener("DOMContentLoaded", function() {

    if (document.getElementById("signupForm")) {
        document.getElementById("signupForm").addEventListener("submit", function(e) {
            e.preventDefault();
            validateSignup();
        });
        document.getElementById("signupPassword").addEventListener("keyup", checkStrength);
    }

    if (document.getElementById("loginForm")) {
        document.getElementById("loginForm").addEventListener("submit", function(e) {
            e.preventDefault();
            validateLogin();
        });
    }
});

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePhone(phone) {
    return /^(\d{10}|\d{3}[-\. ]\d{3}[-\. ]\d{4})$/.test(phone);
}

function validatePassword(password) {
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(password);
}

function checkStrength() {
    const password = document.getElementById("signupPassword").value;
    const strengthMsg = document.getElementById("strengthMsg");

    if (password.length < 6) {
        strengthMsg.textContent = "Poor";
        strengthMsg.style.color = "red";
    } else if (password.match(/^(?=.*[a-z])(?=.*[A-Z]).{6,}$/)) {
        strengthMsg.textContent = "Medium";
        strengthMsg.style.color = "orange";
    }
    if (password.match(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/)) {
        strengthMsg.textContent = "Strong";
        strengthMsg.style.color = "green";
    }
}

function validateSignup() {
    const email = signupEmail.value;
    const phone = signupPhone.value;
    const password = signupPassword.value;
    let valid = true;

    emailError.textContent = "";
    phoneError.textContent = "";
    passwordError.textContent = "";

    if (!validateEmail(email)) {
        emailError.textContent = "Invalid Email Format";
        valid = false;
    }
    if (!validatePhone(phone)) {
        phoneError.textContent = "Invalid Phone Number Format";
        valid = false;
    }
    if (!validatePassword(password)) {
        passwordError.textContent = "Password must be 8+ characters with uppercase, lowercase and number";
        valid = false;
    }
    if (valid) alert("Sign Up Successful!");
}

function validateLogin() {
    const email = loginEmail.value;
    const password = loginPassword.value;
    let valid = true;

    loginEmailError.textContent = "";
    loginPasswordError.textContent = "";

    if (!validateEmail(email)) {
        loginEmailError.textContent = "Invalid Email";
        valid = false;
    }
    if (password === "") {
        loginPasswordError.textContent = "Password cannot be empty";
        valid = false;
    }
    if (valid) alert("Login Successful!");
}