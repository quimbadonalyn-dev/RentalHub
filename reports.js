window.toggleSidebar = function () {
    const sidebar = document.getElementById("sidebar");

    if (!sidebar) {
        console.log("Sidebar not found!");
        return;
    }

    sidebar.classList.toggle("menu-open");

    const isOpen = sidebar.classList.contains("menu-open");

    const menuButton = document.querySelector(".menu-toggle");

    if (menuButton) {
        menuButton.setAttribute("aria-expanded", isOpen);
        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    }
};
function toggleSidebar() {

    const sidebar = document.getElementById("sidebar");
    const menuButton = document.querySelector(".menu-toggle");

    sidebar.classList.toggle("menu-open");

    const isOpen = sidebar.classList.contains("menu-open");

    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

}

const centerTextPlugin = {
    id: "centerText",

    afterDraw: function(chart, args, options) {

        if (!options.text) return;

        const ctx = chart.ctx;

        const centerX = (chart.chartArea.left + chart.chartArea.right) / 2;
        const centerY = (chart.chartArea.top + chart.chartArea.bottom) / 2;

        ctx.save();

        ctx.font = "bold 25px Poppins";
        ctx.fillStyle = "#191b69";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.fillText(options.text, centerX, centerY - 9);

        ctx.font = "11px Poppins";
        ctx.fillStyle = "#888";

        ctx.fillText(options.label || "", centerX, centerY + 15);

        ctx.restore();
    }
};

Chart.register(centerTextPlugin);

new Chart(document.getElementById("bookingChart"), {

    type: "line",

    data: {
        labels: [
            "Sep 14",
            "Sep 15",
            "Sep 16",
            "Sep 17",
            "Sep 18",
            "Sep 19",
            "Sep 20"
        ],

        datasets: [{
            label: "Bookings",
            data: [5, 9, 8, 12, 7, 6, 13],
            borderColor: "#2925ed",
            backgroundColor: "#2925ed",
            borderWidth: 2,
            tension: 0.3,
            pointRadius: 3
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
            legend: {
                display: false
            }
        }
    }

});

new Chart(document.getElementById("equipmentChart"), {

    type: "doughnut",

    data: {
        labels: ["Tables", "Chairs", "Tents", "Others"],

        datasets: [{
            data: [45, 70, 18, 15],

            backgroundColor: [
                "#2925ed",
                "#28a653",
                "#f59a16",
                "#e600e9"
            ],

            borderWidth: 0
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "65%",

        plugins: {
            legend: {
                display: false
            },

            centerText: {
                text: "156",
                label: "Total Rentals"
            }
        }
    }

});

new Chart(document.getElementById("paymentChart"), {

    type: "doughnut",

    data: {
        labels: ["Paid", "Pending", "Refunded"],

        datasets: [{
            data: [82, 15, 3],

            backgroundColor: [
                "#28a653",
                "#ffdc00",
                "#ff414d"
            ],

            borderWidth: 0
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "65%",

        plugins: {
            legend: {
                display: false
            },

            centerText: {
                text: "82%",
                label: "Paid"
            }
        }
    }

});

let recentBookings = [

    {
        date: "Sep 29, 2026",
        reference: "PAY-2026-0098",
        customer: "Juan Dela Cruz",
        equipment: "Round Banquet Table x2",
        period: "Sep 25 - Sep 26, 2026",
        amount: "₱1,300",
        status: "Paid"
    },

    {
        date: "Sep 28, 2026",
        reference: "PAY-2026-0097",
        customer: "Maria Santos",
        equipment: "Plastic Chair x10",
        period: "Sep 20 - Sep 21, 2026",
        amount: "₱750",
        status: "Paid"
    },

    {
        date: "Sep 27, 2026",
        reference: "PAY-2026-0096",
        customer: "Carlos Reyes",
        equipment: "Event Tent x2",
        period: "Sep 18 - Sep 19, 2026",
        amount: "₱600",
        status: "Paid"
    },

    {
        date: "Sep 25, 2026",
        reference: "PAY-2026-0095",
        customer: "Ana Lopez",
        equipment: "Speaker x2",
        period: "Sep 15 - Sep 16, 2026",
        amount: "₱950",
        status: "Pending"
    },

    {
        date: "Sep 24, 2026",
        reference: "PAY-2026-0094",
        customer: "JM Santos",
        equipment: "Public Address System x1",
        period: "Sep 12 - Sep 11, 2026",
        amount: "₱1,200",
        status: "Canceled"
    }

];

function displayRecentBookings() {

    let table = document.getElementById("bookingTable");

    table.innerHTML = "";

    recentBookings.forEach(function(booking) {

        table.innerHTML += `
            <tr>
                <td>${booking.date}</td>
                <td>${booking.reference}</td>
                <td>${booking.customer}</td>
                <td>${booking.equipment}</td>
                <td>${booking.period}</td>
                <td>${booking.amount}</td>

                <td>
                    <span class="status ${booking.status}">
                        ${booking.status}
                    </span>
                </td>

                <td>
                    <button class="view-btn"
                        onclick="viewBooking('${booking.reference}')">
                        ◉ View
                    </button>
                </td>
            </tr>
        `;

    });

}

function viewBooking(reference) {

    let booking = recentBookings.find(function(item) {

        return item.reference === reference;

    });

    if (booking) {

        alert(
            "Booking Reference: " + booking.reference +
            "\nCustomer: " + booking.customer +
            "\nEquipment: " + booking.equipment +
            "\nRental Period: " + booking.period +
            "\nTotal Amount: " + booking.amount +
            "\nStatus: " + booking.status
        );

    }

}


displayRecentBookings();


function openLogout() {

    document.getElementById("logoutModal").style.display = "flex";

}


function closeLogout() {

    document.getElementById("logoutModal").style.display = "none";

}


function confirmLogout() {

    window.location.href = "admin.html";

}
