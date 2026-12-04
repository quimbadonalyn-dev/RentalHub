
document.getElementById("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    var username = document.getElementById("username").value;
    var password = document.getElementById("password").value;

    if (username == "jhanna" && password == "12345") {

        window.location.href = "customer.html";

    } else {

        document.getElementById("loginMessage").innerHTML =
            "❌ Incorrect username or password. Please try again.";

    }

});
