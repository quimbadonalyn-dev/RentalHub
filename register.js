

document.getElementById("registerForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let fullName = document.getElementById("fullName").value.trim();
    let email = document.getElementById("email").value.trim();
    let contact = document.getElementById("contact").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if (password.length < 6) {
        alert("Password must contain at least 6 characters.");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    let account = {
        fullName: fullName,
        email: email,
        contact: contact,
        password: password
    };

    localStorage.setItem("rentalHubProfile", JSON.stringify({
        fullName: fullName,
        email: email,
        contact: contact,
        address: ""
    }));

    localStorage.setItem("rentalHubAccount", JSON.stringify(account));

    alert("Account created successfully! Welcome to RentalHub.");

    window.location.href = "customer.html";

});
