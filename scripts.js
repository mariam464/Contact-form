const name = document.getElementById("name");
const email = document.getElementById("email");
let nameError = document.getElementById("name-error");
let emailError = document.getElementById("email-error");
function validateForm() {
    let isValid = true;

    // Validate name
    if (name.value.trim() === "" ||  /\d/.test(name.value))  {
        nameError.textContent = "Name is required and cannot contain numbers.";
        isValid = false;
    } else {
        nameError.textContent = "";
    }

    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value)) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
    } else {
        emailError.textContent = "";
    }

    return isValid;
}
