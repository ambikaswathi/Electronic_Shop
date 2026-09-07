/* =========================================
   PRODUCT DATA
========================================= */

const products = {

    laptop: {
        name: "Laptop",
        price: 55000,
        image: "images/laptop.jpg",
        description:
        "High performance laptop for work, study and entertainment."
    },

    mobile: {
        name: "Smartphone",
        price: 25000,
        image: "images/mobile.jpg",
        description:
        "Latest smartphone with powerful performance and modern design."
    },

    headphone: {
        name: "Headphones",
        price: 2500,
        image: "images/headphone.jpg",
        description:
        "High quality headphones with clear sound and comfortable design."
    },

    smartwatch: {
        name: "Smart Watch",
        price: 4500,
        image: "images/smartwatch.jpg",
        description:
        "Smart fitness watch with modern features and stylish design."
    },

    tablet: {
        name: "Tablet",
        price: 18000,
        image: "images/tablet.jpg",
        description:
        "Portable tablet suitable for study, work and entertainment."
    },

    camera: {
        name: "Digital Camera",
        price: 35000,
        image: "images/camera.jpg",
        description:
        "Capture beautiful moments with high-quality digital camera."
    }

};


/* =========================================
   PRODUCT DETAILS
========================================= */

let quantity = 1;


function loadProductDetails() {

    const params =
        new URLSearchParams(window.location.search);

    const id = params.get("id");

    if (!id || !products[id]) {
        return;
    }

    const product = products[id];

    document.getElementById("productImage").src =
        product.image;

    document.getElementById("productName").textContent =
        product.name;

    document.getElementById("productPrice").textContent =
        "₹" + product.price.toLocaleString("en-IN");

    document.getElementById("productDescription").textContent =
        product.description;

}


/* =========================================
   QUANTITY
========================================= */

function increaseQuantity() {

    quantity++;

    document.getElementById("quantity").textContent =
        quantity;
}


function decreaseQuantity() {

    if (quantity > 1) {

        quantity--;

        document.getElementById("quantity").textContent =
            quantity;

    }

}


/* =========================================
   ADD TO CART
========================================= */

function addToCart() {

    const params =
        new URLSearchParams(window.location.search);

    const id = params.get("id");

    if (!id || !products[id]) {
        return;
    }

    const product = products[id];

    let cart =
        JSON.parse(localStorage.getItem("cart")) || [];


    const existingProduct =
        cart.find(item => item.id === id);


    if (existingProduct) {

        existingProduct.quantity += quantity;

    } else {

        cart.push({

            id: id,

            name: product.name,

            price: product.price,

            image: product.image,

            quantity: quantity

        });

    }


    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );


    alert("Product added to cart successfully! 🛒");

    window.location.href = "cart.html";

}


/* =========================================
   DISPLAY CART
========================================= */

function displayCart() {

    const cartItems =
        document.getElementById("cartItems");

    if (!cartItems) {
        return;
    }


    let cart =
        JSON.parse(localStorage.getItem("cart")) || [];


    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">
                <h2>Your cart is empty 🛒</h2>

                <a href="products.html"
                   class="btn">
                   SHOP PRODUCTS
                </a>
            </div>
        `;

        document.getElementById("cartTotal")
            .textContent = "0";

        return;
    }


    let total = 0;

    cartItems.innerHTML = "";


    cart.forEach((item, index) => {

        const itemTotal =
            item.price * item.quantity;

        total += itemTotal;


        cartItems.innerHTML += `

            <div class="cart-item">

                <img src="${item.image}"
                     alt="${item.name}">

                <div class="cart-details">

                    <h2>${item.name}</h2>

                    <p>
                        Price:
                        ₹${item.price.toLocaleString("en-IN")}
                    </p>

                    <p>
                        Quantity:
                        ${item.quantity}
                    </p>

                    <h3>
                        ₹${itemTotal.toLocaleString("en-IN")}
                    </h3>

                    <button
                        class="remove-btn"
                        onclick="removeFromCart(${index})">

                        REMOVE

                    </button>

                </div>

            </div>
        `;

    });


    document.getElementById("cartTotal")
        .textContent =
        total.toLocaleString("en-IN");

}


/* =========================================
   REMOVE FROM CART
========================================= */

function removeFromCart(index) {

    let cart =
        JSON.parse(localStorage.getItem("cart")) || [];


    cart.splice(index, 1);


    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );


    displayCart();

}


/* =========================================
   GO TO CUSTOMER DETAILS
========================================= */

function goToCustomerDetails() {

    let cart =
        JSON.parse(localStorage.getItem("cart")) || [];


    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;
    }


    window.location.href =
        "customer-details.html";

}


/* =========================================
   PLACE ORDER
========================================= */

function placeOrder(event) {

    event.preventDefault();


    const name =
        document.getElementById("customerName").value;

    const email =
        document.getElementById("customerEmail").value;

    const phone =
        document.getElementById("customerPhone").value;

    const address =
        document.getElementById("customerAddress").value;

    const payment =
        document.getElementById("paymentMethod").value;


    let cart =
        JSON.parse(localStorage.getItem("cart")) || [];


    let total = 0;


    cart.forEach(item => {

        total +=
            item.price * item.quantity;

    });


    const orderId =
        "EM" +
        Math.floor(
            100000 +
            Math.random() * 900000
        );


    const order = {

        orderId: orderId,

        name: name,

        email: email,

        phone: phone,

        address: address,

        payment: payment,

        total: total,

        date: new Date().toLocaleString()

    };


    localStorage.setItem(
        "order",
        JSON.stringify(order)
    );


    localStorage.removeItem("cart");


    window.location.href =
        "order-confirmation.html";

}


/* =========================================
   ORDER CONFIRMATION
========================================= */

function displayOrderConfirmation() {

    const orderId =
        document.getElementById("orderId");

    if (!orderId) {
        return;
    }


    const order =
        JSON.parse(
            localStorage.getItem("order")
        );


    if (!order) {
        return;
    }


    document.getElementById("orderId")
        .textContent =
        "#" + order.orderId;


    document.getElementById("confirmName")
        .textContent =
        order.name;


    document.getElementById("confirmTotal")
        .textContent =
        order.total.toLocaleString("en-IN");


    document.getElementById("confirmPayment")
        .textContent =
        order.payment;

}


/* =========================================
   PAGE LOAD
========================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        loadProductDetails();

        displayCart();

        displayOrderConfirmation();

    }
);