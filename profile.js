
let profile = JSON.parse(localStorage.getItem("rentalHubProfile")) || {
    fullName: "",
    email: "",
    contact: "",
    address: ""
};

function displayProfile() {
    document.getElementById("fullName").value = profile.fullName;
    document.getElementById("email").value = profile.email;
    document.getElementById("contact").value = profile.contact;
    document.getElementById("address").value = profile.address;

    document.getElementById("displayName").textContent =
        profile.fullName || "Customer Name";

    document.getElementById("avatar").textContent =
        profile.fullName ? profile.fullName.charAt(0).toUpperCase() : "U";
}

function enableEdit() {
    document.querySelectorAll(".profile-form input, .profile-form textarea")
        .forEach(function(field) {
            field.disabled = false;
        });

    document.getElementById("profileActions").style.display = "flex";
}

function saveProfile() {
    profile = {
        fullName: document.getElementById("fullName").value,
        email: document.getElementById("email").value,
        contact: document.getElementById("contact").value,
        address: document.getElementById("address").value
    };

    localStorage.setItem("rentalHubProfile", JSON.stringify(profile));

    disableEdit();
    displayProfile();

    alert("Your profile has been updated!");
}

function cancelEdit() {
    displayProfile();
    disableEdit();
}

function disableEdit() {
    document.querySelectorAll(".profile-form input, .profile-form textarea")
        .forEach(function(field) {
            field.disabled = true;
        });

    document.getElementById("profileActions").style.display = "none";
}

displayProfile();
