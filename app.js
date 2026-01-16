var errorTrue = false
let firstName = document.getElementById("firstName")
let lastName = document.getElementById("lastName")
let address = document.getElementById("address")
let city = document.getElementById("city")
let phone = document.getElementById("phone")
let input = document.getElementsByTagName("input")



let emailError = document.getElementById("emailError")
let firstNError = document.getElementById("firstNameError");
let lastNameError = document.getElementById("lastNameError");
let addressError = document.getElementById("addressError")
let cityError = document.getElementById("cityError")
let phoneError = document.getElementById("phoneError")



function showError(input, errorEl, message) {
    input.style.outline = "2px solid red";
    errorEl.style.display = "block";
    errorEl.innerText = message;
}

function clearErrors() {
    document.querySelectorAll(".error").forEach(e => e.style.display = "none");
    document.querySelectorAll("input").forEach(i => i.style.outline = "1px solid #d8d8d8");
}

function submitted(e) {
    e.preventDefault();
    clearErrors();

    let hasError = false;

    if (email.value.trim() === "") {
        showError(email, emailError, "Email is required");
        email.focus();
        hasError = true;
        
    }

    if (firstName.value.trim() === "") {
        showError(firstName, firstNError, "First name is required");
        firstName.focus();
        hasError = true;
        
    }

    if (lastName.value.trim() === "") {
        showError(lastName, lastNameError, "Last name is required");
        lastName.focus();
        hasError = true;
        
    }

    if (address.value.trim() === "") {
        showError(address, addressError, "Address is required");
        address.focus();
        hasError = true;
    }

    if (city.value.trim() === "") {
        showError(city, cityError, "City is required");
        city.focus();
        hasError = true;
    }

    if (phone.value.trim() === "") {
        showError(phone, phoneError, "Phone number is required");
        phone.focus();
        hasError = true;
    }

    if (!hasError) {
        alert("Form Submitted Successfully ");
        document.querySelector("form").reset();
    }
}



