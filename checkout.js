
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


const DELIVERY_FEE = 100;

if (!reservation || !reservation.items || reservation.items.length === 0) {

    alert("No reservation found. Please select equipment first.");

    window.location.href = "equipment.html";

}

function formatPrice(amount) {

    return "₱" + Number(amount).toLocaleString("en-PH");

}

function formatDate(dateString) {

    if (!dateString) {
        return "-";
    }

    const date = new Date(dateString + "T00:00:00");

    return date.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric"
    });

}

function getRentalDuration() {

    if (!reservation.rentalDate || !reservation.returnDate) {
        return 1;
    }

    const start = new Date(reservation.rentalDate + "T00:00:00");
    const end = new Date(reservation.returnDate + "T00:00:00");

    const days = Math.round(
        (end - start) / (1000 * 60 * 60 * 24)
    );

    return days > 0 ? days : 1;

}

function displayCheckoutProducts() {

    const container = document.getElementById("checkoutProducts");

    container.innerHTML = "";

    reservation.items.forEach(function(product) {

        container.innerHTML += `

            <div class="checkout-product">

                <img src="${product.image}" alt="${product.name}">

                <div class="checkout-product-details">

                    <h4>${product.name}</h4>

                    <strong>
                        ${formatPrice(product.price)} / day
                    </strong>

                    <small>
                        Quantity: ${product.quantity}
                    </small>

                </div>

            </div>

        `;

    });

}

function calculateCheckoutTotal() {

    const duration = getRentalDuration();

    let subtotal = 0;

    reservation.items.forEach(function(product) {

        subtotal += product.price * product.quantity * duration;

    });

    const selectedMethod = document.querySelector(
        'input[name="deliveryMethod"]:checked'
    ).value;

    const deliveryFee = selectedMethod === "delivery"
        ? DELIVERY_FEE
        : 0;

    const grandTotal = subtotal + deliveryFee;

    document.getElementById("checkoutSubtotal").textContent =
        formatPrice(subtotal);

    document.getElementById("checkoutDeliveryFee").textContent =
        formatPrice(deliveryFee);

    document.getElementById("checkoutGrandTotal").textContent =
        formatPrice(grandTotal);

    document.getElementById("summaryRentalDate").textContent =
        formatDate(reservation.rentalDate);

    document.getElementById("summaryReturnDate").textContent =
        formatDate(reservation.returnDate);

    document.getElementById("summaryDuration").textContent =
        duration + (duration === 1 ? " day" : " days");

}

document.querySelectorAll('input[name="deliveryMethod"]').forEach(
    function(option) {

        option.addEventListener("change", calculateCheckoutTotal);

    }
);

document.getElementById("checkoutForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        if (!reservation || reservation.items.length === 0) {
            alert("Your reservation is empty.");
            return;
        }

        const fullName = document.getElementById("fullName").value.trim();
        const contactNumber = document.getElementById("contactNumber").value.trim();
        const emailAddress = document.getElementById("emailAddress").value.trim();
        const eventType = document.getElementById("eventType").value;
        const eventDate = document.getElementById("eventDate").value;
        const eventAddress = document.getElementById("eventAddress").value.trim();

        if (
            !fullName ||
            !contactNumber ||
            !emailAddress ||
            !eventType ||
            !eventDate ||
            !eventAddress
        ) {
            alert("Please complete all required information.");
            return;
        }

        const deliveryMethod = document.querySelector(
            'input[name="deliveryMethod"]:checked'
        ).value;

        const deliveryFee = deliveryMethod === "delivery"
            ? DELIVERY_FEE
            : 0;

        let subtotal = 0;

        const duration = getRentalDuration();

        reservation.items.forEach(function(product) {

            subtotal += product.price * product.quantity * duration;

        });

        const checkoutDetails = {

            customer: {
                fullName: fullName,
                contactNumber: contactNumber,
                emailAddress: emailAddress
            },

            event: {
                eventType: eventType,
                eventDate: eventDate,
                eventAddress: eventAddress
            },

            deliveryMethod: deliveryMethod,
            deliveryFee: deliveryFee,

            subtotal: subtotal,
            total: subtotal + deliveryFee

        };

        localStorage.setItem(
            "rentalHubCheckout",
            JSON.stringify(checkoutDetails)
        );

        window.location.href = "payment.html";

    }
);


const eventDateInput = document.getElementById("eventDate");

const today = new Date();

const todayString =
    today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0") + "-" +
    String(today.getDate()).padStart(2, "0");

eventDateInput.min = todayString;


if (reservation && reservation.items && reservation.items.length > 0) {

    displayCheckoutProducts();

    calculateCheckoutTotal();

}
