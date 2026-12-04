
function toggleMenu() {
    var menu = document.getElementById("navMenu");

    menu.classList.toggle("show");
}

function searchEquipment() {

    var search = document.getElementById("searchInput").value.toLowerCase();

    var cards = document.getElementsByClassName("equipment-card");

    for (var i = 0; i < cards.length; i++) {

        var equipmentName = cards[i].getElementsByTagName("h3")[0].innerHTML.toLowerCase();

        if (equipmentName.includes(search)) {
            cards[i].style.display = "block";
        } else {
            cards[i].style.display = "none";
        }

    }
}

function bookEquipment(name) {

    alert("You selected " + name + "! Please proceed to the Equipment page to continue your reservation.");

}
