
let reservation = JSON.parse(
    localStorage.getItem("rentalHubReservation")
);

const productImagePaths = {
    table: "table.png",
    chair: "chair.png",
    tent: "tent.png",
    speaker: "speaker.png",
    light: "led.png",
    decoration: "decoration.png"
};

function restoreProductImages() {
    if (!reservation || !Array.isArray(reservation.items)) {
        return;
    }

    reservation.items.forEach(function(product) {
        if (!product.image || product.image.trim() === "") {
            product.image = productImagePaths[product.id] || "";
        }
    });

    localStorage.setItem(
        "rentalHubReservation",
        JSON.stringify(reservation)
    );
}

restoreProductImages();


const deliveryFee = 160;

if (!reservation || !reservation.items || reservation.items.length === 0) {
    alert("No selected equipment. Please choose a product first.");
    window.location.href = "equipment.html";
}


function displayProducts() {

    const container = document.getElementById("reservationProducts");

    container.innerHTML = "";

    reservation.items.forEach(function(product, index) {

        container.innerHTML += `
            <div class="reservation-product">

                <img src="${product.image}" alt="${product.name}">

                <div class="product-details">

                    <h4>${product.name}</h4>
                    <small>♧ ${product.category}</small>

                    <h4 class="product-price">
                        ₱${product.price.toLocaleString("en-PH")} / day
                    </h4>

                    <small class="rental-dates" id="dates-${index}"></small>

                    <div class="quantity-control">

                        <span>Quantity</span>

                        <button onclick="changeQuantity(${index}, -1)">−</button>

                        <strong>${product.quantity}</strong>

                        <button onclick="changeQuantity(${index}, 1)">+</button>

                    </div>

                </div>

                <button class="remove-button" onclick="removeProduct(${index})">
                    ♧ Remove
                </button>

            </div>
        `;

    });

    document.getElementById("savedAddress").textContent =
        "Delivery Address: " + (reservation.deliveryAddress || "Not provided");

    calculateTotal();
}


function changeQuantity(index, amount) {

    reservation.items[index].quantity += amount;

    if (reservation.items[index].quantity < 1) {
        reservation.items[index].quantity = 1;
    }

    saveReservation();
    displayProducts();
}


function removeProduct(index) {

    const confirmRemove = confirm("Remove this product from your reservation?");

    if (confirmRemove) {

        reservation.items.splice(index, 1);

        if (reservation.items.length === 0) {
            localStorage.removeItem("rentalHubReservation");
            alert("Your reservation is empty.");
            window.location.href = "equipment.html";
            return;
        }

        saveReservation();
        displayProducts();
    }
}


function saveReservation() {

    localStorage.setItem(
        "rentalHubReservation",
        JSON.stringify(reservation)
    );

}


function getDuration() {

    const rentalDate = document.getElementById("rentalDate").value;
    const returnDate = document.getElementById("returnDate").value;

    if (!rentalDate || !returnDate) {
        return 1;
    }

    const start = new Date(rentalDate + "T00:00:00");
    const end = new Date(returnDate + "T00:00:00");

    const difference = Math.round(
        (end - start) / (1000 * 60 * 60 * 24)
    );

    return difference >= 1 ? difference : 1;
}


function calculateTotal() {

    const duration = getDuration();

    let subtotal = 0;

    reservation.items.forEach(function(product) {
        subtotal += product.price * product.quantity * duration;
    });

    const total = subtotal + deliveryFee;

    document.getElementById("duration").textContent =
        duration + (duration === 1 ? " day" : " days");

    document.getElementById("subtotal").textContent =
        "₱" + subtotal.toLocaleString("en-PH");

    document.getElementById("deliveryFee").textContent =
        "₱" + deliveryFee.toLocaleString("en-PH");

    document.getElementById("grandTotal").textContent =
        "₱" + total.toLocaleString("en-PH");

    reservation.items.forEach(function(product, index) {

        const dateDisplay = document.getElementById("dates-" + index);

        if (dateDisplay) {
            const rentalDate = document.getElementById("rentalDate").value;
            const returnDate = document.getElementById("returnDate").value;

            dateDisplay.textContent =
                rentalDate && returnDate
                ? `Rental Dates: ${rentalDate} - ${returnDate} (${duration} days)`
                : "Please select your rental dates";
        }

    });

    saveReservation();
}


function setDefaultDates() {

    const today = new Date();
    const tomorrow = new Date();

    tomorrow.setDate(today.getDate() + 1);

    const formatDate = function(date) {
        return date.getFullYear() + "-" +
            String(date.getMonth() + 1).padStart(2, "0") + "-" +
            String(date.getDate()).padStart(2, "0");
    };

    const rentalInput = document.getElementById("rentalDate");
    const returnInput = document.getElementById("returnDate");

    rentalInput.value = reservation.rentalDate || formatDate(today);
    returnInput.value = reservation.returnDate || formatDate(tomorrow);

    rentalInput.min = formatDate(today);
    returnInput.min = rentalInput.value;

}

document.getElementById("rentalDate").addEventListener("change", function() {

    const returnInput = document.getElementById("returnDate");

    returnInput.min = this.value;

    if (returnInput.value <= this.value) {

        const nextDay = new Date(this.value + "T00:00:00");
        nextDay.setDate(nextDay.getDate() + 1);

        returnInput.value =
            nextDay.getFullYear() + "-" +
            String(nextDay.getMonth() + 1).padStart(2, "0") + "-" +
            String(nextDay.getDate()).padStart(2, "0");
    }

    reservation.rentalDate = this.value;
    reservation.returnDate = returnInput.value;

    calculateTotal();

});


document.getElementById("returnDate").addEventListener("change", function() {

    reservation.rentalDate = document.getElementById("rentalDate").value;
    reservation.returnDate = this.value;

    calculateTotal();

});


function proceedToCheckout() {

    const rentalDate = document.getElementById("rentalDate").value;
    const returnDate = document.getElementById("returnDate").value;

    if (!rentalDate || !returnDate || returnDate <= rentalDate) {
        alert("Please select a valid rental date and return date.");
        return;
    }

    reservation.rentalDate = rentalDate;
    reservation.returnDate = returnDate;

    saveReservation();

    window.location.href = "checkout.html";
}


if (reservation && reservation.items && reservation.items.length > 0) {

    setDefaultDates();
    displayProducts();

}
