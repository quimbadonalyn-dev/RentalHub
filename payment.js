
let reservation = JSON.parse(
    localStorage.getItem("rentalHubReservation")
);

let checkout = JSON.parse(
    localStorage.getItem("rentalHubCheckout")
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
    !checkout
) {

    alert("Your booking information is incomplete. Please complete checkout first.");

    window.location.href = "checkout.html";

}

function formatPaymentPrice(amount) {

    return "₱" + Number(amount).toLocaleString("en-PH");

}

function formatPaymentDate(dateString) {

    if (!dateString) {
        return "-";
    }

    let date = new Date(dateString + "T00:00:00");

    return date.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric"
    });

}

function displayPaymentProducts() {

    let container = document.getElementById("paymentProducts");

    container.innerHTML = "";

    reservation.items.forEach(function(product) {

        container.innerHTML += `

            <div class="payment-product">

                <img src="${product.image}" alt="${product.name}">

                <div class="payment-product-details">

                    <h4>${product.name}</h4>

                    <strong>
                        ${formatPaymentPrice(product.price)} / day
                    </strong>

                    <small>
                        Quantity: ${product.quantity}
                    </small>

                </div>

            </div>

        `;

    });

}

function displayPaymentSummary() {

    let duration = 1;

    if (reservation.rentalDate && reservation.returnDate) {

        let start = new Date(reservation.rentalDate + "T00:00:00");
        let end = new Date(reservation.returnDate + "T00:00:00");

        let days = Math.round(
            (end - start) / (1000 * 60 * 60 * 24)
        );

        duration = days > 0 ? days : 1;

    }


    let subtotal = 0;

    reservation.items.forEach(function(product) {

        subtotal += product.price * product.quantity * duration;

    });


    let deliveryFee = Number(checkout.deliveryFee) || 0;

    let total = subtotal + deliveryFee;


    document.getElementById("paymentRentalDate").textContent =
        formatPaymentDate(reservation.rentalDate);

    document.getElementById("paymentReturnDate").textContent =
        formatPaymentDate(reservation.returnDate);

    document.getElementById("paymentDuration").textContent =
        duration + (duration === 1 ? " day" : " days");


    document.getElementById("paymentSubtotal").textContent =
        formatPaymentPrice(subtotal);

    document.getElementById("paymentDeliveryFee").textContent =
        formatPaymentPrice(deliveryFee);

    document.getElementById("paymentGrandTotal").textContent =
        formatPaymentPrice(total);

}

const paymentOptions = document.querySelectorAll(
    'input[name="paymentMethod"]'
);

paymentOptions.forEach(function(option) {

    option.addEventListener("change", function() {

        document.querySelectorAll(".payment-option").forEach(function(item) {

            item.classList.remove("selected");

        });

        this.closest(".payment-option").classList.add("selected");

        showPaymentDetails(this.value);

    });

});

function showPaymentDetails(method) {

    document.getElementById("cardDetails").classList.add("hidden");
    document.getElementById("gcashDetails").classList.add("hidden");
    document.getElementById("bankDetails").classList.add("hidden");
    document.getElementById("codDetails").classList.add("hidden");


    if (method === "card") {

        document.getElementById("cardDetails").classList.remove("hidden");

    } else if (method === "gcash") {

        document.getElementById("gcashDetails").classList.remove("hidden");

    } else if (method === "bank") {

        document.getElementById("bankDetails").classList.remove("hidden");

    } else if (method === "cod") {

        document.getElementById("codDetails").classList.remove("hidden");

    }

}


document.getElementById("paymentForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        let selectedMethod = document.querySelector(
            'input[name="paymentMethod"]:checked'
        ).value;

        if (selectedMethod === "card") {

            let cardNumber = document.getElementById("cardNumber").value.trim();
            let cardName = document.getElementById("cardName").value.trim();
            let expiryDate = document.getElementById("expiryDate").value.trim();
            let cvv = document.getElementById("cvv").value.trim();

            if (
                cardNumber.replace(/\s/g, "").length < 13 ||
                !cardName ||
                !/^(0[1-9]|1[0-2])\/\d{4}$/.test(expiryDate) ||
                !/^\d{3,4}$/.test(cvv)
            ) {

                alert("Please enter valid demo card details.");
                return;

            }

        }
        if (selectedMethod === "gcash") {

            let gcashNumber = document.getElementById("gcashNumber").value.trim();

            if (!/^09\d{9}$/.test(gcashNumber)) {

                alert("Please enter a valid 11-digit GCash mobile number.");
                return;

            }

        }

        if (selectedMethod === "bank") {

            let bankName = document.getElementById("bankName").value;

            if (bankName === "") {

                alert("Please select your bank.");
                return;

            }

        }

        let paymentDetails = {

            paymentMethod: selectedMethod,
            paymentStatus: "Pending",
            paymentDate: new Date().toISOString()

        };


        localStorage.setItem(
            "rentalHubPayment",
            JSON.stringify(paymentDetails)
        );


        alert("Payment details submitted successfully! This is a demo transaction.");

        window.location.href = "confirmation.html";

    }
);

if (reservation && reservation.items && reservation.items.length > 0 && checkout) {

    displayPaymentProducts();

    displayPaymentSummary();

}
