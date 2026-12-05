
/* =================================
   RENTALHUB JAVASCRIPT
================================= */


// =================================
// SEARCH EQUIPMENT
// =================================

function searchEquipment() {

    let equipment = document.getElementById("equipmentSearch").value;
    let date = document.getElementById("eventDate").value;
    let location = document.getElementById("eventLocation").value;

    if (equipment === "" || date === "" || location === "") {

        alert("Please complete all fields.");

    } else {

        window.location.href = "equipment.html";

    }
}


// =================================
// FILTER PRODUCTS
// =================================

function filterProducts(category, button) {

    let products = document.querySelectorAll(".product-card");
    let categories = document.querySelectorAll(".category");

    categories.forEach(function(item) {
        item.classList.remove("active");
    });

    button.classList.add("active");

    products.forEach(function(product) {

        if (category === "all" ||
            product.dataset.category === category) {

            product.style.display = "block";

        } else {

            product.style.display = "none";

        }

    });

}


// =================================
// EQUIPMENT LIST
// =================================

const equipmentList = {

    table: {
        name: "Round Banquet Table",
        category: "Tables",
        price: 150,
        image: "table.png"
    },

    chair: {
        name: "Plastic Chair",
        category: "Chairs",
        price: 10,
        image: "chair.png"
    },

    tent: {
        name: "Event Tent",
        category: "Tents",
        price: 350,
        image: "tent.png"
    },

    speaker: {
        name: "Public Address System",
        category: "Speakers",
        price: 1500,
        image: "speaker.png"
    },

    light: {
        name: "LED Light",
        category: "LED Lights",
        price: 3500,
        image: "led.png"
    },

    decoration: {
        name: "Blue Tulle Background",
        category: "Decorations",
        price: 2500,
        image: "decoration.png"
    }

};


// =================================
// SELECTED PRODUCT
// =================================

let selectedProduct = "";


// =================================
// OPEN BOOKING MODAL
// =================================

function openBooking(productId) {

    selectedProduct = productId;

    let product = equipmentList[productId];

    if (!product) {

        alert("Product not found.");
        return;

    }

    document.getElementById("bookingModal").style.display = "flex";

    document.getElementById("bookingItems").innerHTML = `

        <div class="booking-item">

            <div>
                <h4>${product.name}</h4>
                <p>₱${product.price.toLocaleString("en-PH")} / day</p>
            </div>

            <input
                type="number"
                id="bookingQuantity"
                value="1"
                min="1"
                oninput="calculateBookingTotal()"
            >

        </div>

    `;

    calculateBookingTotal();

}


// =================================
// CALCULATE BOOKING TOTAL
// =================================

function calculateBookingTotal() {

    let product = equipmentList[selectedProduct];

    if (!product) return;

    let quantity = Math.max(
        1,
        Number(document.getElementById("bookingQuantity").value) || 1
    );

    let total = product.price * quantity;

    document.getElementById("bookingTotal").textContent =
        "Total: ₱" + total.toLocaleString("en-PH");

}


// =================================
// CLOSE BOOKING MODAL
// =================================

function closeBooking() {

    document.getElementById("bookingModal").style.display = "none";

}


// =================================
// PROCEED TO RESERVATION
// =================================

function proceedToReservation() {

    if (!selectedProduct) {

        alert("Please select a product.");
        return;

    }

    let quantity = Math.max(
        1,
        Number(document.getElementById("bookingQuantity").value) || 1
    );

    let address = document.getElementById("deliveryAddress").value.trim();

    if (address === "") {

        alert("Please enter your delivery address.");
        return;

    }

    let product = equipmentList[selectedProduct];

    let reservation = JSON.parse(
        localStorage.getItem("rentalHubReservation")
    ) || {

        items: [],
        deliveryAddress: "",
        rentalDate: "",
        returnDate: ""

    };


    let existingProduct = reservation.items.find(function(item) {

        return item.id === selectedProduct;

    });

    if (existingProduct) {

        existingProduct.quantity += quantity;
        existingProduct.image = product.image;

    } else {

        reservation.items.push({

            id: selectedProduct,
            name: product.name,
            category: product.category,
            price: product.price,
            image: product.image,
            quantity: quantity

        });

    }


    reservation.deliveryAddress = address;

    localStorage.setItem(
        "rentalHubReservation",
        JSON.stringify(reservation)
    );

    window.location.href = "reservation.html";

}


function toggleMenu() {

    let menu = document.getElementById("navMenu");

    if (menu) {

        menu.classList.toggle("active");

    }

}
