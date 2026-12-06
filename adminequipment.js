
let equipmentImage = "images/table.jpg";

const equipmentForm = document.getElementById("equipmentForm");
const imageInput = document.getElementById("imageInput");

const nameInput = document.getElementById("equipmentName");
const categoryInput = document.getElementById("equipmentCategory");
const descriptionInput = document.getElementById("equipmentDescription");
const priceInput = document.getElementById("equipmentPrice");
const stockInput = document.getElementById("equipmentStock");

const availabilityToggle = document.getElementById("availabilityToggle");
const featuredToggle = document.getElementById("featuredToggle");

function toggleSidebar() {
    const sidebar = document.querySelector(".sidebar");
    const menuButton = document.querySelector(".menu-toggle");

    if (!sidebar || !menuButton) return;

    const isOpen = sidebar.classList.toggle("menu-open");

    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
}

document.querySelectorAll(".side-menu a").forEach(link => {
    link.addEventListener("click", function() {
        const sidebar = document.querySelector(".sidebar");
        const menuButton = document.querySelector(".menu-toggle");

        sidebar.classList.remove("menu-open");

        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation menu");
    });
});

function updatePreview() {

    document.getElementById("reviewName").textContent =
        nameInput.value || "Equipment Name";

    document.getElementById("reviewPrice").textContent =
        Number(priceInput.value || 0).toFixed(2);

    document.getElementById("reviewPriceSmall").textContent =
        "₱" + Number(priceInput.value || 0).toFixed(2) + " / day";

    document.getElementById("reviewStock").textContent =
        stockInput.value + " available";

    document.getElementById("reviewDescription").textContent =
        descriptionInput.value || "No description provided.";

    let statusText = document.getElementById("reviewStatus");

    if (availabilityToggle.checked && Number(stockInput.value) > 0) {
        statusText.textContent = "Available";
        statusText.className = "status-available";
    } else {
        statusText.textContent = "Unavailable";
        statusText.className = "status-unavailable";
    }

    document.getElementById("availabilityText").textContent =
        availabilityToggle.checked ? "Available" : "Unavailable";

    document.getElementById("featuredText").textContent =
        featuredToggle.checked ? "Featured" : "Mark as featured";
}

nameInput.addEventListener("input", updatePreview);
descriptionInput.addEventListener("input", updatePreview);
priceInput.addEventListener("input", updatePreview);
stockInput.addEventListener("input", updatePreview);
availabilityToggle.addEventListener("change", updatePreview);
featuredToggle.addEventListener("change", updatePreview);

imageInput.addEventListener("change", function() {

    let file = imageInput.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please upload a valid image.");
        imageInput.value = "";
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        alert("Image must not exceed 5MB.");
        imageInput.value = "";
        return;
    }

    let reader = new FileReader();

    reader.onload = function(event) {

        equipmentImage = event.target.result;

        document.getElementById("reviewImage").src = equipmentImage;
        document.getElementById("thumbnailPreview").src = equipmentImage;
    };

    reader.readAsDataURL(file);
});


// SAVE EQUIPMENT
equipmentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (Number(priceInput.value) < 0 ||
        Number(stockInput.value) < 0) {
        alert("Price and stock cannot be negative.");
        return;
    }

    let equipment = {
        id: Date.now(),
        name: nameInput.value,
        category: categoryInput.value,
        description: descriptionInput.value,
        price: Number(priceInput.value),
        stock: Number(stockInput.value),
        available: availabilityToggle.checked,
        featured: featuredToggle.checked,
        image: equipmentImage
    };

    let savedEquipment =
        JSON.parse(localStorage.getItem("rentalHubEquipment")) || [];

    savedEquipment.push(equipment);

    localStorage.setItem(
        "rentalHubEquipment",
        JSON.stringify(savedEquipment)
    );

    alert("Equipment successfully saved!");

    equipmentForm.reset();

    equipmentImage = "images/table.jpg";

    document.getElementById("reviewImage").src = equipmentImage;
    document.getElementById("thumbnailPreview").src = equipmentImage;

    updatePreview();
});


// CANCEL EDITING
function cancelEditing() {

    let confirmCancel = confirm(
        "Are you sure you want to cancel your changes?"
    );

    if (confirmCancel) {
        equipmentForm.reset();

        equipmentImage = "images/table.jpg";

        document.getElementById("reviewImage").src = equipmentImage;
        document.getElementById("thumbnailPreview").src = equipmentImage;

        updatePreview();
    }
}

function openLogout() {
    document.getElementById("logoutModal").style.display = "flex";
}

function closeLogout() {
    document.getElementById("logoutModal").style.display = "none";
}

function confirmLogout() {
    window.location.href = "admin.html";
}


// INITIAL PREVIEW
updatePreview();
