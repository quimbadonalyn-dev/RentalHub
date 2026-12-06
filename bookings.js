
let bookings = [
    {
        id: "BK-2026-0124",
        customer: "Juan Dela Cruz",
        email: "juan@gmail.com",
        equipment: "Chairs",
        quantity: 16,
        date: "2026-09-30",
        time: "08:00 AM - 05:00 PM",
        amount: 160,
        status: "Confirmed",
        payment: "GCash"
    },
    {
        id: "BK-2026-0123",
        customer: "Maria Santos",
        email: "maria@gmail.com",
        equipment: "Event Tent",
        quantity: 2,
        date: "2026-09-28",
        time: "09:00 AM - 06:00 PM",
        amount: 700,
        status: "Pending",
        payment: "Bank Transfer"
    },
    {
        id: "BK-2026-0122",
        customer: "Carlos Reyes",
        email: "carlos@gmail.com",
        equipment: "Round Banquet Table",
        quantity: 5,
        date: "2026-09-25",
        time: "10:00 AM - 08:00 PM",
        amount: 750,
        status: "Confirmed",
        payment: "Cash"
    },
    {
        id: "BK-2026-0121",
        customer: "Ana Reyes",
        email: "ana@gmail.com",
        equipment: "Public Address System",
        quantity: 1,
        date: "2026-09-24",
        time: "12:00 PM - 11:00 PM",
        amount: 1500,
        status: "Processing",
        payment: "GCash"
    },
    {
        id: "BK-2026-0120",
        customer: "JM Santos",
        email: "jm@gmail.com",
        equipment: "Plastic Chairs",
        quantity: 15,
        date: "2026-09-24",
        time: "12:00 AM - 11:00 PM",
        amount: 150,
        status: "Pending",
        payment: "Bank Transfer"
    },
    {
        id: "BK-2026-0119",
        customer: "Thea Evangelista",
        email: "thea@gmail.com",
        equipment: "Speaker Set",
        quantity: 2,
        date: "2026-09-20",
        time: "08:00 AM - 05:00 PM",
        amount: 1000,
        status: "Processing",
        payment: "Cash"
    },
    {
        id: "BK-2026-0118",
        customer: "Jhanna Beraye",
        email: "jhanna@gmail.com",
        equipment: "Event Tent",
        quantity: 4,
        date: "2026-09-18",
        time: "07:00 AM - 04:00 PM",
        amount: 600,
        status: "Confirmed",
        payment: "GCash"
    },
    {
        id: "BK-2026-0117",
        customer: "Donalyn Quimba",
        email: "donalyn@gmail.com",
        equipment: "Table",
        quantity: 5,
        date: "2026-09-16",
        time: "10:00 AM - 08:00 PM",
        amount: 750,
        status: "Cancelled",
        payment: "Bank Transfer"
    }
];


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


function displayBookings() {

    let table = document.getElementById("bookingsTable");

    let search = document.getElementById("searchInput").value.toLowerCase();

    let status = document.getElementById("statusFilter").value;

    let payment = document.getElementById("paymentFilter").value;

    let startDate = document.getElementById("startDate").value;

    let endDate = document.getElementById("endDate").value;

    table.innerHTML = "";

    let filteredBookings = bookings.filter(function(booking) {

        let matchesSearch =
            booking.id.toLowerCase().includes(search) ||
            booking.customer.toLowerCase().includes(search) ||
            booking.equipment.toLowerCase().includes(search);

        let matchesStatus =
            status === "all" || booking.status === status;

        let matchesPayment =
            payment === "all" || booking.payment === payment;

        let matchesStart =
            startDate === "" || booking.date >= startDate;

        let matchesEnd =
            endDate === "" || booking.date <= endDate;

        return matchesSearch &&
               matchesStatus &&
               matchesPayment &&
               matchesStart &&
               matchesEnd;
    });

    filteredBookings.forEach(function(booking) {

        let initials = booking.customer
            .split(" ")
            .map(function(word) {
                return word.charAt(0);
            })
            .slice(0, 2)
            .join("")
            .toUpperCase();

        let formattedDate = new Date(
            booking.date + "T12:00:00"
        ).toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric"
        });

        table.innerHTML += `
            <tr>
                <td>
                    <input type="checkbox" class="booking-check"
                        value="${booking.id}">
                </td>

                <td>
                    <span class="booking-number">${booking.id}</span>
                    <span class="sub-text">
                        ${new Date(booking.date + "T12:00:00").toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric"
                        })}
                    </span>
                </td>

                <td>
                    <div class="customer-info">
                        <div class="customer-avatar">${initials}</div>
                        <div>
                            ${booking.customer}
                            <span class="sub-text">${booking.email}</span>
                        </div>
                    </div>
                </td>

                <td>
                    <span class="equipment-name">${booking.equipment}</span>
                    <span class="sub-text">x${booking.quantity}</span>
                </td>

                <td>
                    ${formattedDate}
                    <span class="sub-text">${booking.time}</span>
                </td>

                <td class="amount">
                    ₱${booking.amount.toLocaleString("en-PH", {
                        minimumFractionDigits: 2
                    })}
                </td>

                <td>
                    <span class="status ${booking.status}">
                        ${booking.status}
                    </span>
                </td>

                <td class="payment-method">
                    ${booking.payment}
                </td>

                <td>
                    <div class="action-buttons">
                        <button title="View"
                            onclick="viewBooking('${booking.id}')">◉</button>

                        <button title="Edit status"
                            onclick="editBooking('${booking.id}')">✎</button>

                        <button title="More actions"
                            onclick="moreActions('${booking.id}')">•••</button>
                    </div>
                </td>
            </tr>
        `;
    });

    document.getElementById("resultCount").textContent =
        "Showing " + filteredBookings.length + " of " +
        bookings.length + " bookings";

    // RESET SELECT ALL WHEN TABLE CHANGES
    document.getElementById("selectAll").checked = false;

    updateStatistics();
}

function updateStatistics() {

    document.getElementById("totalBookings").textContent =
        bookings.length;

    document.getElementById("completedBookings").textContent =
        bookings.filter(b => b.status === "Completed").length;

    document.getElementById("pendingBookings").textContent =
        bookings.filter(b => b.status === "Pending").length;

    document.getElementById("cancelledBookings").textContent =
        bookings.filter(b => b.status === "Cancelled").length;
}


document.getElementById("searchInput")
    .addEventListener("input", displayBookings);

document.getElementById("statusFilter")
    .addEventListener("change", displayBookings);

document.getElementById("paymentFilter")
    .addEventListener("change", displayBookings);

document.getElementById("startDate")
    .addEventListener("change", displayBookings);

document.getElementById("endDate")
    .addEventListener("change", displayBookings);


function resetFilters() {

    document.getElementById("searchInput").value = "";

    document.getElementById("startDate").value = "";

    document.getElementById("endDate").value = "";

    document.getElementById("statusFilter").value = "all";

    document.getElementById("paymentFilter").value = "all";

    displayBookings();
}


document.getElementById("selectAll")
    .addEventListener("change", function() {

        let checkboxes = document.querySelectorAll(".booking-check");

        checkboxes.forEach(function(box) {
            box.checked = this.checked;
        }, this);
    });


function viewBooking(id) {

    let booking = bookings.find(b => b.id === id);

    if (!booking) return;

    document.getElementById("bookingDetails").innerHTML = `

        <div class="detail-row">
            <span>Booking Number</span>
            <span>${booking.id}</span>
        </div>

        <div class="detail-row">
            <span>Customer</span>
            <span>${booking.customer}</span>
        </div>

        <div class="detail-row">
            <span>Email</span>
            <span>${booking.email}</span>
        </div>

        <div class="detail-row">
            <span>Equipment</span>
            <span>${booking.equipment} (x${booking.quantity})</span>
        </div>

        <div class="detail-row">
            <span>Event Date</span>
            <span>${booking.date}</span>
        </div>

        <div class="detail-row">
            <span>Time</span>
            <span>${booking.time}</span>
        </div>

        <div class="detail-row">
            <span>Total Amount</span>
            <span>₱${booking.amount.toLocaleString("en-PH", {
                minimumFractionDigits: 2
            })}</span>
        </div>

        <div class="detail-row">
            <span>Status</span>
            <span>${booking.status}</span>
        </div>

        <div class="detail-row">
            <span>Payment Method</span>
            <span>${booking.payment}</span>
        </div>
    `;

    document.getElementById("bookingModal").style.display = "flex";
}


function closeModal() {

    document.getElementById("bookingModal").style.display = "none";
}


function editBooking(id) {

    let booking = bookings.find(b => b.id === id);

    if (!booking) return;

    let newStatus = prompt(
        "Enter new status:\nConfirmed\nPending\nProcessing\nCompleted\nCancelled",
        booking.status
    );

    if (newStatus === null) return;

    let allowedStatuses = [
        "Confirmed",
        "Pending",
        "Processing",
        "Completed",
        "Cancelled"
    ];

    if (allowedStatuses.includes(newStatus.trim())) {

        booking.status = newStatus.trim();

        displayBookings();

    } else {

        alert("Invalid status. Please try again.");
    }
}


function moreActions(id) {

    let booking = bookings.find(b => b.id === id);

    if (!booking) return;

    let action = confirm(
        "Cancel booking " + id +
        "?\n\nClick OK to cancel this booking."
    );

    if (action) {

        booking.status = "Cancelled";

        displayBookings();

        alert("Booking has been cancelled.");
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


displayBookings();
