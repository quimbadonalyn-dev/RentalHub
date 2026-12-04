

let allBookings = [];

function getSavedBookings() {

    return JSON.parse(
        localStorage.getItem("rentalHubBookings")
    ) || [];

}

function formatBookingPrice(amount) {

    return "₱" + Number(amount || 0).toLocaleString("en-PH", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

}

function formatBookingDate(dateString) {

    if (!dateString) return "-";

    let date = new Date(dateString + "T00:00:00");

    if (isNaN(date.getTime())) return "-";

    return date.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric"
    });

}

function getBookingDays(booking) {

    if (!booking.rentalDate || !booking.returnDate) {
        return 1;
    }

    let start = new Date(booking.rentalDate + "T00:00:00");
    let end = new Date(booking.returnDate + "T00:00:00");

    let days = Math.round(
        (end - start) / (1000 * 60 * 60 * 24)
    );

    return days > 0 ? days : 1;

}

function calculateBookingTotal(booking) {

    let days = getBookingDays(booking);
    let subtotal = 0;

    booking.items.forEach(function(product) {

        subtotal +=
            Number(product.price) *
            Number(product.quantity) *
            days;

    });

    return subtotal + Number(booking.deliveryFee || 0);

}

function displayBookingStatistics() {

    document.getElementById("totalBookings").textContent =
        allBookings.length;

    document.getElementById("pendingBookings").textContent =
        allBookings.filter(function(booking) {
            return booking.status === "pending";
        }).length;

    document.getElementById("confirmedBookings").textContent =
        allBookings.filter(function(booking) {
            return booking.status === "confirmed";
        }).length;

    document.getElementById("completedBookings").textContent =
        allBookings.filter(function(booking) {
            return booking.status === "completed";
        }).length;

}

function displayBookings() {

    let container = document.getElementById("bookingList");

    let filter = document.getElementById("statusFilter").value;

    let search = document.getElementById("bookingSearch").value.toLowerCase();

    container.innerHTML = "";


    let filteredBookings = allBookings.filter(function(booking) {

        let matchesStatus =
            filter === "all" || booking.status === filter;

        let matchesSearch =
            booking.id.toLowerCase().includes(search) ||
            booking.items.some(function(product) {
                return product.name.toLowerCase().includes(search);
            });

        return matchesStatus && matchesSearch;

    });


    if (filteredBookings.length === 0) {

        container.innerHTML = `
            <div class="empty-bookings">
                <span>▤</span>
                <h3>No Reservations Found</h3>
                <p>Try another search or filter.</p>
                <a href="equipment.html">Browse Equipment</a>
            </div>
        `;

        return;

    }


    filteredBookings.forEach(function(booking) {

        let days = getBookingDays(booking);

        let productsHTML = "";

        booking.items.forEach(function(product) {

            productsHTML += `

                <div class="booking-product">

                    <img src="${product.image}" alt="${product.name}">

                    <div>
                        <h4>${product.name}</h4>
                        <p>${formatBookingPrice(product.price)} / day</p>
                        <small>Quantity: ${product.quantity}</small>
                    </div>

                </div>

            `;

        });


        container.innerHTML += `

            <article class="booking-card">

                <div class="booking-card-header">

                    <div>
                        <small>Reservation ID</small>
                        <h3>${booking.id}</h3>
                    </div>

                    <span class="booking-status ${booking.status}">
                        ${booking.status}
                    </span>

                </div>


                <div class="booking-card-products">

                    ${productsHTML}

                </div>


                <div class="booking-card-information">

                    <div>
                        <small>Rental Date</small>
                        <strong>${formatBookingDate(booking.rentalDate)}</strong>
                    </div>

                    <div>
                        <small>Return Date</small>
                        <strong>${formatBookingDate(booking.returnDate)}</strong>
                    </div>

                    <div>
                        <small>Duration</small>
                        <strong>${days} ${days === 1 ? "day" : "days"}</strong>
                    </div>

                    <div>
                        <small>Total Amount</small>
                        <strong class="booking-card-total">
                            ${formatBookingPrice(calculateBookingTotal(booking))}
                        </strong>
                    </div>

                </div>


                <div class="booking-card-footer">

                    <button
                        class="view-booking-button"
                        onclick="viewBooking('${booking.id}')"
                    >
                        View Details
                    </button>

                    ${
                        booking.status === "pending"
                        ? `<button
                            class="cancel-booking-button"
                            onclick="cancelBooking('${booking.id}')">
                            Cancel Reservation
                           </button>`
                        : ""
                    }

                </div>

            </article>

        `;

    });

}

function viewBooking(id) {

    let booking = allBookings.find(function(item) {
        return item.id === id;
    });

    if (!booking) return;

    let days = getBookingDays(booking);

    let productsHTML = "";

    booking.items.forEach(function(product) {

        let productTotal =
            Number(product.price) *
            Number(product.quantity) *
            days;

        productsHTML += `

            <div class="detail-product">

                <img src="${product.image}" alt="${product.name}">

                <div>
                    <strong>${product.name}</strong>
                    <p>Quantity: ${product.quantity}</p>
                    <p>${formatBookingPrice(product.price)} / day</p>
                    <small>Product total: ${formatBookingPrice(productTotal)}</small>
                </div>

            </div>

        `;

    });


    document.getElementById("bookingDetailsContent").innerHTML = `

        <div class="detail-reservation-id">
            <small>Reservation ID</small>
            <h3>${booking.id}</h3>
            <span class="booking-status ${booking.status}">
                ${booking.status}
            </span>
        </div>

        <h3>Customer Information</h3>

        <p><strong>Name:</strong> ${booking.customerName || "-"}</p>
        <p><strong>Contact:</strong> ${booking.contactNumber || "-"}</p>
        <p><strong>Email:</strong> ${booking.email || "-"}</p>
        <p><strong>Event:</strong> ${booking.eventType || "-"}</p>
        <p><strong>Address:</strong> ${booking.address || "-"}</p>

        <h3>Rental Information</h3>

        <p><strong>Rental Date:</strong> ${formatBookingDate(booking.rentalDate)}</p>
        <p><strong>Return Date:</strong> ${formatBookingDate(booking.returnDate)}</p>
        <p><strong>Duration:</strong> ${days} days</p>

        <h3>Selected Equipment</h3>

        ${productsHTML}

        <div class="detail-total">
            <span>Subtotal and Delivery Fee</span>
            <strong>${formatBookingPrice(calculateBookingTotal(booking))}</strong>
        </div>

        <p><strong>Delivery Method:</strong> ${booking.deliveryMethod || "-"}</p>
        <p><strong>Payment Method:</strong> ${booking.paymentMethod || "-"}</p>

    `;

    document.getElementById("bookingDetailsModal").style.display = "flex";

}

function closeBookingDetails() {

    document.getElementById("bookingDetailsModal").style.display = "none";

}

function cancelBooking(id) {

    let confirmCancel = confirm(
        "Are you sure you want to cancel this reservation?"
    );

    if (!confirmCancel) return;

    allBookings = allBookings.map(function(booking) {

        if (booking.id === id && booking.status === "pending") {
            booking.status = "cancelled";
        }

        return booking;

    });

    localStorage.setItem(
        "rentalHubBookings",
        JSON.stringify(allBookings)
    );

    displayBookingStatistics();
    displayBookings();

    alert("Your reservation has been cancelled.");

}

document.getElementById("statusFilter").addEventListener(
    "change",
    displayBookings
);

document.getElementById("bookingSearch").addEventListener(
    "input",
    displayBookings
);

allBookings = getSavedBookings();

displayBookingStatistics();

displayBookings();
