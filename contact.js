
function toggleMenu() {
    var menu = document.getElementById("navMenu");

    menu.classList.toggle("show");
}

document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    var name = document.getElementById("fullName").value;
    var email = document.getElementById("email").value;
    var message = document.getElementById("message").value;

    if (name == "" || email == "" || message == "") {
        document.getElementById("formMessage").innerHTML =
            "Please complete all required fields.";
    } else {
        document.getElementById("formMessage").innerHTML =
            "Thank you! Your message has been received.";

        document.getElementById("contactForm").reset();
    }

});
