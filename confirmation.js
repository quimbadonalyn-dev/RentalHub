
let reservation = JSON.parse(
    localStorage.getItem("rentalHubReservation")
);

let checkout = JSON.parse(
    localStorage.getItem("rentalHubCheckout")
);

let payment = JSON.parse(
    localStorage.getItem("rentalHubPayment")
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

if (
    !reservation ||
    !reservation.items ||
    reservation.items.length === 0 ||
    !checkout ||
    !payment
) {

    alert("Booking information not found. Please complete your reservation.");

    window.location.href = "equipment.html";

}

function formatPrice(amount) {

    return "₱" + Number(amount).toLocaleString("en-PH", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

}

function formatDate(dateString) {

    if (!dateString) return "-";

    let date = new Date(dateString + "T00:00:00");

    if (isNaN(date.getTime())) return "-";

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

    let start = new Date(reservation.rentalDate + "T00:00:00");
    let end = new Date(reservation.returnDate + "T00:00:00");

    let days = Math.round(
        (end - start) / (1000 * 60 * 60 * 24)
    );

    return days > 0 ? days : 1;

}

function getReservationID() {

    let savedID = localStorage.getItem("rentalHubReservationID");

    if (savedID) {
        return savedID;
    }

    let year = new Date().getFullYear();

    let randomNumber = Math.floor(
        10000 + Math.random() * 90000
    );

    let newID = "RH-" + year + "-" + randomNumber;

    localStorage.setItem("rentalHubReservationID", newID);

    return newID;

}

function saveReservationToHistory() {

    let bookings = JSON.parse(
        localStorage.getItem("rentalHubBookings")
    ) || [];

    let reservationID = getReservationID();

    let alreadySaved = bookings.some(function(booking) {
        return booking.id === reservationID;
    });

    if (alreadySaved) {
        return;
    }

    let newBooking = {

        id: reservationID,

        customerName:
            checkout.fullName ||
            checkout.customerName ||
            "Customer Name",

        contactNumber: checkout.contactNumber || "",
        email: checkout.email || "",
        eventType: checkout.eventType || "",
        address: checkout.address || checkout.eventAddress || "",

        rentalDate: reservation.rentalDate,
        returnDate: reservation.returnDate,

        items: reservation.items,

        deliveryFee: Number(checkout.deliveryFee) || 0,

        deliveryMethod: checkout.deliveryMethod || "",

        paymentMethod: payment.paymentMethod || "Not specified",

        status: "pending",

        submittedAt: new Date().toISOString()

    };

    bookings.unshift(newBooking);

    localStorage.setItem(
        "rentalHubBookings",
        JSON.stringify(bookings)
    );

}

function displayReservationID() {

    document.getElementById("reservationID").textContent =
        getReservationID();

}

function copyReservationID() {

    let id = document.getElementById("reservationID").textContent;

    navigator.clipboard.writeText(id).then(function() {

        alert("Reservation ID copied!");

    }).catch(function() {

        alert("Unable to copy Reservation ID.");

    });

}

function displayCustomerInformation() {

    let customerName =
        checkout.fullName ||
        checkout.customerName ||
        "Customer Name";

    let eventDate =
        checkout.eventDate ||
        reservation.eventDate ||
        reservation.rentalDate;

    document.getElementById("customerName").textContent =
        customerName;

    document.getElementById("eventDate").textContent =
        formatDate(eventDate);

    document.getElementById("returnDate").textContent =
        formatDate(reservation.returnDate);

    let days = getRentalDuration();

    document.getElementById("rentalDuration").textContent =
        days + (days === 1 ? " day" : " days");

}

function displayConfirmationProducts() {

    let container = document.getElementById("confirmationProducts");

    container.innerHTML = "";

    let days = getRentalDuration();

    reservation.items.forEach(function(product) {

        let productTotal =
            Number(product.price) *
            Number(product.quantity) *
            days;

        container.innerHTML += `

            <div class="confirmation-product">

                <div class="confirmation-product-image">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                    >

                </div>

                <div class="confirmation-product-info">

                    <h4>${product.name}</h4>

                    <p>${formatPrice(product.price)} / day</p>

                    <small>Quantity: ${product.quantity}</small>

                </div>

                <strong class="confirmation-product-price">

                    ${formatPrice(productTotal)}

                </strong>

            </div>

        `;

    });

}

function displayConfirmationTotal() {

    let days = getRentalDuration();

    let subtotal = 0;

    reservation.items.forEach(function(product) {

        subtotal +=
            Number(product.price) *
            Number(product.quantity) *
            days;

    });

    let deliveryFee = Number(checkout.deliveryFee) || 0;

    let total = subtotal + deliveryFee;

    document.getElementById("confirmationTotal").textContent =
        formatPrice(total);

}


function displaySubmissionDate() {

    let savedDate = localStorage.getItem(
        "rentalHubSubmissionDate"
    );

    if (!savedDate) {

        savedDate = new Date().toISOString();

        localStorage.setItem(
            "rentalHubSubmissionDate",
            savedDate
        );

    }

    let date = new Date(savedDate);

    document.getElementById("submissionDate").textContent =
        date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric"
        }) + " • " +
        date.toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit"
        });

}

if (
    reservation &&
    reservation.items &&
    reservation.items.length > 0 &&
    checkout &&
    payment
) {

    saveReservationToHistory();

    displayReservationID();

    displayCustomerInformation();

    displayConfirmationProducts();

    displayConfirmationTotal();

    displaySubmissionDate();

}
