
window.toggleSidebar = function () {

    const sidebar = document.getElementById("sidebar");
    const menuButton = document.querySelector(".menu-toggle");

    if (!sidebar) {
        console.error("Sidebar not found!");
        return;
    }

    sidebar.classList.toggle("menu-open");

    const isOpen = sidebar.classList.contains("menu-open");

    if (menuButton) {
        menuButton.setAttribute("aria-expanded", isOpen);
        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    }

};

let customers = [
    {
        id: "CUST-001025",
        name: "Juan Dela Cruz",
        email: "juan@gmail.com",
        phone: "+63 912 345 6789",
        date: "2026-11-30",
        time: "08:00 AM - 05:00 PM",
        bookings: 3,
        status: "Active",
        payment: "GCash"
    },
    {
        id: "CUST-001024",
        name: "Maria Santos",
        email: "maria@gmail.com",
        phone: "+63 917 876 5432",
        date: "2026-11-28",
        time: "09:00 AM - 06:00 PM",
        bookings: 5,
        status: "Pending",
        payment: "Bank Transfer"
    },
    {
        id: "CUST-001023",
        name: "Carlos Reyes",
        email: "carlos@gmail.com",
        phone: "+63 905 111 2233",
        date: "2026-11-25",
        time: "10:00 AM - 08:00 PM",
        bookings: 7,
        status: "Active",
        payment: "Cash"
    },
    {
        id: "CUST-001022",
        name: "Ana Reyes",
        email: "ana@gmail.com",
        phone: "+63 906 222 3344",
        date: "2026-11-24",
        time: "12:00 AM - 11:00 PM",
        bookings: 1,
        status: "Pending",
        payment: "GCash"
    },
    {
        id: "CUST-001021",
        name: "JM Santos",
        email: "jm@gmail.com",
        phone: "+63 918 333 4455",
        date: "2026-11-20",
        time: "12:00 AM - 11:00 PM",
        bookings: 2,
        status: "Active",
        payment: "Bank Transfer"
    },
    {
        id: "CUST-001020",
        name: "Thea Evangelista",
        email: "thea@gmail.com",
        phone: "+63 918 333 4455",
        date: "2026-10-20",
        time: "08:00 AM - 05:00 PM",
        bookings: 4,
        status: "Pending",
        payment: "Cash"
    },
    {
        id: "CUST-001019",
        name: "Jhanna Beraye",
        email: "jhanna@gmail.com",
        phone: "+63 920 555 6677",
        date: "2026-10-18",
        time: "07:00 AM - 04:00 PM",
        bookings: 6,
        status: "Active",
        payment: "GCash"
    },
    {
        id: "CUST-001018",
        name: "Donalyn Quimba",
        email: "donalyn@gmail.com",
        phone: "+63 927 666 7788",
        date: "2026-09-16",
        time: "10:00 AM - 08:00 PM",
        bookings: 3,
        status: "Inactive",
        payment: "Bank Transfer"
    }
];


function displayCustomers() {

    let table = document.getElementById("customersTable");

    let search = document.getElementById("searchInput")
        .value.toLowerCase();

    let dateFilter = document.getElementById("dateFilter").value;
    let statusFilter = document.getElementById("statusFilter").value;
    let paymentFilter = document.getElementById("paymentFilter").value;

    table.innerHTML = "";

    let filteredCustomers = customers.filter(function(customer) {

        let matchesSearch =
            customer.name.toLowerCase().includes(search) ||
            customer.email.toLowerCase().includes(search) ||
            customer.phone.toLowerCase().includes(search) ||
            customer.id.toLowerCase().includes(search);

        let matchesStatus =
            statusFilter === "all" ||
            customer.status === statusFilter;

        let matchesPayment =
            paymentFilter === "all" ||
            customer.payment === paymentFilter;

        let registrationDate = new Date(customer.date + "T12:00:00");
        let today = new Date();
        today.setHours(0, 0, 0, 0);

        let matchesDate = true;

        if (dateFilter === "today") {
            matchesDate = customer.date === formatDate(today);
        }

        if (dateFilter === "week") {
            let firstDay = new Date(today);
            firstDay.setDate(today.getDate() - today.getDay());

            let lastDay = new Date(firstDay);
            lastDay.setDate(firstDay.getDate() + 6);

            matchesDate =
                registrationDate >= firstDay &&
                registrationDate <= lastDay;
        }

        if (dateFilter === "month") {
            matchesDate =
                registrationDate.getMonth() === today.getMonth() &&
                registrationDate.getFullYear() === today.getFullYear();
        }

        return matchesSearch &&
               matchesStatus &&
               matchesPayment &&
               matchesDate;
    });


    filteredCustomers.forEach(function(customer) {

        let initials = customer.name
            .split(" ")
            .map(function(word) {
                return word.charAt(0);
            })
            .slice(0, 2)
            .join("")
            .toUpperCase();

        let formattedDate = new Date(
            customer.date + "T12:00:00"
        ).toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric"
        });

        table.innerHTML += `
            <tr>
                <td>
                    <input type="checkbox" class="customer-check"
                           value="${customer.id}">
                </td>

                <td>
                    <div class="customer-info">
                        <div class="customer-avatar">${initials}</div>
                        <div>
                            <span class="customer-name">${customer.name}</span>
                            <span class="customer-id">${customer.id}</span>
                        </div>
                    </div>
                </td>

                <td class="email-text">✉ ${customer.email}</td>

                <td class="phone-text">${customer.phone}</td>

                <td class="date-text">
                    ${formattedDate}
                    <span class="sub-text">${customer.time}</span>
                </td>

                <td class="booking-count">${customer.bookings}</td>

                <td>
                    <span class="status ${customer.status}">
                        ${customer.status}
                    </span>
                </td>

                <td>
                    <div class="action-buttons">
                        <button title="View Customer"
                            onclick="viewCustomer('${customer.id}')">◉</button>

                        <button title="Edit Customer"
                            onclick="editCustomer('${customer.id}')">✎</button>

                        <button title="More Actions"
                            onclick="moreActions('${customer.id}')">•••</button>
                    </div>
                </td>
            </tr>
        `;
    });

    document.getElementById("resultCount").textContent =
        "Showing " + filteredCustomers.length +
        " of " + customers.length + " customers";

    updateCustomerStatistics();
}

function formatDate(date) {

    let year = date.getFullYear();
    let month = String(date.getMonth() + 1).padStart(2, "0");
    let day = String(date.getDate()).padStart(2, "0");

    return year + "-" + month + "-" + day;
}

function updateCustomerStatistics() {

    let active = customers.filter(function(customer) {
        return customer.status === "Active";
    }).length;

    let inactive = customers.filter(function(customer) {
        return customer.status === "Inactive";
    }).length;

    let today = new Date();

    let newThisMonth = customers.filter(function(customer) {

        let date = new Date(customer.date + "T12:00:00");

        return date.getMonth() === today.getMonth() &&
               date.getFullYear() === today.getFullYear();
    }).length;

    document.getElementById("totalCustomers").textContent =
        customers.length;

    document.getElementById("activeCustomers").textContent =
        active;

    document.getElementById("newCustomers").textContent =
        newThisMonth;

    document.getElementById("inactiveCustomers").textContent =
        inactive;
}

document.getElementById("searchInput")
    .addEventListener("input", displayCustomers);

document.getElementById("dateFilter")
    .addEventListener("change", displayCustomers);

document.getElementById("statusFilter")
    .addEventListener("change", displayCustomers);

document.getElementById("paymentFilter")
    .addEventListener("change", displayCustomers);

function resetFilters() {

    document.getElementById("searchInput").value = "";
    document.getElementById("dateFilter").value = "all";
    document.getElementById("statusFilter").value = "all";
    document.getElementById("paymentFilter").value = "all";

    document.getElementById("selectAll").checked = false;

    displayCustomers();
}

document.getElementById("selectAll")
    .addEventListener("change", function() {

        let checkboxes = document.querySelectorAll(".customer-check");

        checkboxes.forEach(function(box) {
            box.checked = this.checked;
        }, this);
    });

function viewCustomer(id) {

    let customer = customers.find(function(item) {
        return item.id === id;
    });

    if (!customer) return;

    document.getElementById("modalTitle").textContent =
        "Customer Details";

    document.getElementById("customerDetails").innerHTML = `
        <div class="detail-row">
            <span>Customer ID</span>
            <span>${customer.id}</span>
        </div>

        <div class="detail-row">
            <span>Full Name</span>
            <span>${customer.name}</span>
        </div>

        <div class="detail-row">
            <span>Email Address</span>
            <span>${customer.email}</span>
        </div>

        <div class="detail-row">
            <span>Phone Number</span>
            <span>${customer.phone}</span>
        </div>

        <div class="detail-row">
            <span>Registration Date</span>
            <span>${customer.date}</span>
        </div>

        <div class="detail-row">
            <span>Total Bookings</span>
            <span>${customer.bookings}</span>
        </div>

        <div class="detail-row">
            <span>Payment Method</span>
            <span>${customer.payment}</span>
        </div>

        <div class="detail-row">
            <span>Customer Status</span>
            <span>${customer.status}</span>
        </div>
    `;

    document.getElementById("customerModal").style.display = "flex";
}

function editCustomer(id) {

    let customer = customers.find(function(item) {
        return item.id === id;
    });

    if (!customer) return;

    document.getElementById("modalTitle").textContent =
        "Edit Customer";

    document.getElementById("customerDetails").innerHTML = `
        <label>Full Name</label>
        <input class="edit-input" id="editName"
               value="${customer.name}">

        <label>Email Address</label>
        <input class="edit-input" id="editEmail"
               type="email" value="${customer.email}">

        <label>Phone Number</label>
        <input class="edit-input" id="editPhone"
               value="${customer.phone}">

        <label>Customer Status</label>
        <select class="edit-input" id="editStatus">
            <option value="Active">Active</option>
            <option value="Pending">Pending</option>
            <option value="Inactive">Inactive</option>
        </select>

        <label>Payment Method</label>
        <select class="edit-input" id="editPayment">
            <option value="GCash">GCash</option>
            <option value="Bank Transfer">Bank Transfer</option>
            <option value="Cash">Cash</option>
        </select>

        <button class="save-edit-btn"
                onclick="saveCustomerEdit('${customer.id}')">
            Save Changes
        </button>
    `;

    document.getElementById("editStatus").value = customer.status;
    document.getElementById("editPayment").value = customer.payment;

    document.getElementById("customerModal").style.display = "flex";
}

function saveCustomerEdit(id) {

    let customer = customers.find(function(item) {
        return item.id === id;
    });

    if (!customer) return;

    let newName = document.getElementById("editName").value.trim();
    let newEmail = document.getElementById("editEmail").value.trim();
    let newPhone = document.getElementById("editPhone").value.trim();

    if (newName === "" || newEmail === "" || newPhone === "") {
        alert("Please complete all customer information.");
        return;
    }

    customer.name = newName;
    customer.email = newEmail;
    customer.phone = newPhone;
    customer.status = document.getElementById("editStatus").value;
    customer.payment = document.getElementById("editPayment").value;

    closeModal();
    displayCustomers();

    alert("Customer information updated successfully!");
}

function moreActions(id) {

    let customer = customers.find(function(item) {
        return item.id === id;
    });

    if (!customer) return;

    let action = confirm(
        "Change the status of " + customer.name +
        " to " + (customer.status === "Inactive" ? "Active" : "Inactive") + "?"
    );

    if (action) {

        if (customer.status === "Inactive") {
            customer.status = "Active";
        } else {
            customer.status = "Inactive";
        }

        displayCustomers();

        alert("Customer status updated successfully!");
    }
}

function closeModal() {
    document.getElementById("customerModal").style.display = "none";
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

displayCustomers();
