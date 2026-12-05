
function searchEquipment() {

    let equipment = document.getElementById("equipmentSearch").value;
    let date = document.getElementById("eventDate").value;
    let location = document.getElementById("eventLocation").value;

    if (equipment === "" || date === "" || location === "") {

        alert("Please complete all fields.");

    } else {

        window.location.href = "equipment.html";

    }
}

function filterProducts(category, button) {

    let products = document.querySelectorAll(".product-card");
    let categories = document.querySelectorAll(".category");

    categories.forEach(function(item) {
        item.classList.remove("active");
    });


    button.classList.add("active");

    products.forEach(function(product) {

        if (category === "all" ||
            product.dataset.category === category) {

            product.style.display = "block";

        } else {

            product.style.display = "none";

        }

    });

}

function toggleMenu() {

    let nav = document.getElementById("navMenu");

    nav.classList.toggle("active");

}
