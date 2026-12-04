
let bookings = [
    {
        id: "RH-2026-00125",
        customer: "Juan Dela Cruz",
        eventDate: "Sep 25, 2026",
        returnDate: "Sep 26, 2026",
        amount: 1300,
        status: "Pending Confirmation"
    },
    {
        id: "RH-2026-00124",
        customer: "Maria Santos",
        eventDate: "Sep 20, 2026",
        returnDate: "Sep 21, 2026",
        amount: 750,
        status: "Confirmed"
    },
    {
        id: "RH-2026-00123",
        customer: "Carlos Reyes",
        eventDate: "Sep 18, 2026",
        returnDate: "Sep 19, 2026",
        amount: 600,
        status: "Equipment Rented"
    },
    {
        id: "RH-2026-00122",
        customer: "Ana Lopez",
        eventDate: "Sep 15, 2026",
        returnDate: "Sep 16, 2026",
        amount: 950,
        status: "Completed"
    },
    {
        id: "RH-2026-00121",
        customer: "JM Santos",
        eventDate: "Sep 12, 2026",
        returnDate: "Sep 11, 2026",
        amount: 1200,
        status: "Completed"
    }
];

function displayBookings() {

    let table = document.getElementById("bookingTable");

    table.innerHTML = "";

    bookings.forEach(function(booking) {

        table.innerHTML += `
            <tr>
                <td>${booking.id}</td>
                <td>${booking.customer}</td>
                <td>${booking.eventDate}</td>
                <td>${booking.returnDate}</td>
                <td>₱${booking.amount.toLocaleString("en-PH")}</td>
                <td>${booking.status}</td>
            </tr>
        `;

    });
}

const bookingCanvas = document.getElementById("bookingChart");

new Chart(bookingCanvas, {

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
            data: [5, 10, 9, 12, 8, 7, 14],

            borderColor: "#2925e8",
            backgroundColor: "#2925e8",

            borderWidth: 2,
            tension: 0.3,
            fill: false,

            pointRadius: 3,
            pointHoverRadius: 6
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
            legend: {
                display: false
            }
        },

        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    stepSize: 5,
                    font: {
                        size: 9
                    }
                },
                grid: {
                    color: "#eeeeee"
                }
            },

            x: {
                ticks: {
                    font: {
                        size: 9
                    }
                },
                grid: {
                    display: false
                }
            }
        }
    }

});


const equipmentCanvas = document.getElementById("equipmentChart");

const categoryNames = [
    "Tables",
    "Chairs",
    "Tents",
    "Others"
];

const categoryValues = [50, 55, 30, 21];

const categoryColors = [
    "#2925e8",
    "#27a34b",
    "#ff9f1c",
    "#e51bdc"
];

new Chart(equipmentCanvas, {

    type: "doughnut",

    data: {
        labels: categoryNames,

        datasets: [{
            data: categoryValues,
            backgroundColor: categoryColors,
            borderWidth: 0,
            hoverOffset: 6
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "65%",

        plugins: {
            legend: {
                display: false
            }
        }
    }

});

let totalRentals = categoryValues.reduce(function(total, value) {
    return total + value;
}, 0);

document.getElementById("totalRentals").textContent = totalRentals;

let legend = document.getElementById("equipmentLegend");

categoryNames.forEach(function(name, index) {

    legend.innerHTML += `
        <div class="legend-item">
            <span class="legend-color"
                style="background:${categoryColors[index]}">
            </span>
            ${name}
        </div>
    `;

});

function confirmLogout() {
    return confirm("Are you sure you want to log out?");
}

displayBookings();


function openLogout() {
    document.getElementById("logoutModal").style.display = "flex";
}

function closeLogout() {
    document.getElementById("logoutModal").style.display = "none";
}

function confirmLogout() {
    window.location.href = "admin.html";
}
