
// Array to store all products
let products = [];

// Array to store products added to the cart
let cart = [];

// Get HTML elements
const productName = document.getElementById("productName");
const addProductButton = document.getElementById("addProduct");

const adminProduct = document.getElementById("adminProduct");
const productPrice = document.getElementById("productPrice");
const addPriceButton = document.getElementById("addPrice");

const checkoutProduct = document.getElementById("checkoutProduct");
const unit = document.getElementById("unit");

const addToCartButton = document.getElementById("addToCart");
const payButton = document.getElementById("payButton");
const newTransactionButton = document.getElementById("newTransaction");

const cartList = document.getElementById("cartList");
const receipt = document.getElementById("receipt");

const productMessage = document.getElementById("productMessage");
const priceMessage = document.getElementById("priceMessage");
const cartMessage = document.getElementById("cartMessage");


// FUNCTION 1: Add a new product

addProductButton.addEventListener("click", function() {

    let name = productName.value.trim();

    if (name === "") {
        productMessage.textContent = "Please enter a product name.";
        return;
    }

    // Check whether the product already exists
    for (let i = 0; i < products.length; i++) {

        if (products[i].name.toLowerCase() === name.toLowerCase()) {
            productMessage.textContent = "Product already exists.";
            return;
        }
    }

    // Add product to array
    products.push({
        name: name,
        price: null
    });

    productMessage.textContent = name + " added successfully!";

    productName.value = "";

    updateDropdowns();

});


// FUNCTION 2: Update product dropdown menus

function updateDropdowns() {

    adminProduct.innerHTML = '<option value="">Select Product</option>';

    checkoutProduct.innerHTML = '<option value="">Select Product</option>';

    for (let i = 0; i < products.length; i++) {

        // Admin dropdown
        let adminOption = document.createElement("option");

        adminOption.value = i;
        adminOption.textContent = products[i].name;

        adminProduct.appendChild(adminOption);


        // Checkout dropdown
        let checkoutOption = document.createElement("option");

        checkoutOption.value = i;

        if (products[i].price === null) {
            checkoutOption.textContent = products[i].name + " - Price not set";
        } else {
            checkoutOption.textContent =
                products[i].name + " - $" + products[i].price.toFixed(2);
        }

        checkoutProduct.appendChild(checkoutOption);

    }

}


// FUNCTION 3: Set price for an existing product

addPriceButton.addEventListener("click", function() {

    let selectedProduct = adminProduct.value;
    let price = Number(productPrice.value);

    if (selectedProduct === "") {
        priceMessage.textContent = "Please select a product.";
        return;
    }

    if (productPrice.value.trim() === "" || !Number.isFinite(price) || price < 0) {
        priceMessage.textContent = "Please enter a valid price.";
        return;
    }

    // Save price in the products array
    products[Number(selectedProduct)].price = price;

    priceMessage.textContent =
        "Price updated for " + products[Number(selectedProduct)].name;

    productPrice.value = "";

    updateDropdowns();

    adminProduct.value = selectedProduct;

});


// FUNCTION 4: Select quantity using number buttons

const numberButtons = document.querySelectorAll(".number");

numberButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Display the selected number
        unit.value = button.dataset.number;

        // Remove previous selected button
        numberButtons.forEach(function(btn) {
            btn.classList.remove("selected");
        });

        // Highlight selected button
        button.classList.add("selected");

    });

});


// FUNCTION 5: Add selected product to cart

addToCartButton.addEventListener("click", function() {

    let selectedProduct = checkoutProduct.value;
    let quantity = Number(unit.value);

    if (selectedProduct === "") {
        cartMessage.textContent = "Please select a product.";
        return;
    }

    let product = products[Number(selectedProduct)];

    if (product.price === null) {
        cartMessage.textContent = "Please set the product price first.";
        return;
    }

    if (quantity < 1 || quantity > 9) {
        cartMessage.textContent = "Please select a quantity from 1 to 9.";
        return;
    }

    // Check whether the product is already in the cart
    let existingItem = null;

    for (let i = 0; i < cart.length; i++) {

        if (cart[i].name === product.name) {
            existingItem = cart[i];
            break;
        }

    }

    // Add quantity if product already exists
    if (existingItem !== null) {

        if (existingItem.quantity + quantity > 9) {
            cartMessage.textContent = "Maximum quantity for one product is 9.";
            return;
        }

        existingItem.quantity += quantity;

    } else {

        // Add new product to cart
        cart.push({
            name: product.name,
            price: product.price,
            quantity: quantity
        });

    }

    cartMessage.textContent = "Product added to cart!";

    updateCart();

});


// FUNCTION 6: Display cart products

function updateCart() {

    cartList.innerHTML = "";

    if (cart.length === 0) {

        cartList.innerHTML = "<li>No products added yet.</li>";

        return;
    }

    for (let i = 0; i < cart.length; i++) {

        let listItem = document.createElement("li");

        let total = cart[i].price * cart[i].quantity;

        listItem.textContent =
            cart[i].name + " x " + cart[i].quantity +
            " = $" + total.toFixed(2);

        cartList.appendChild(listItem);

    }

}


// FUNCTION 7: Calculate and display receipt

payButton.addEventListener("click", function() {

    if (cart.length === 0) {

        cartMessage.textContent = "Your cart is empty.";

        return;
    }

    // Get current date and time
    let currentDate = new Date();

    let date = currentDate.toLocaleDateString("en-CA");

    let time = currentDate.toLocaleTimeString("en-CA", {
        hour: "2-digit",
        minute: "2-digit"
    });

    // Calculate subtotal
    let subtotal = 0;

    let receiptHTML = `
        <div class="receipt-date">
            <strong>Date:</strong> ${date}<br>
            <strong>Time:</strong> ${time}
        </div>

        <table class="receipt-table">

            <thead>
                <tr>
                    <th>Product</th>
                    <th>$/Unit</th>
                    <th>Units</th>
                    <th>Price</th>
                </tr>
            </thead>

            <tbody>
    `;

    // Add each product to receipt
    for (let i = 0; i < cart.length; i++) {

        let itemTotal = cart[i].price * cart[i].quantity;

        subtotal += itemTotal;

        receiptHTML += `
            <tr>
                <td>${cart[i].name}</td>
                <td>$${cart[i].price.toFixed(2)}</td>
                <td>${cart[i].quantity}</td>
                <td>$${itemTotal.toFixed(2)}</td>
            </tr>
        `;

    }

    // Calculate 5% tax
    let tax = subtotal * 0.05;

    // Calculate grand total
    let grandTotal = subtotal + tax;

    // Add totals to receipt
    receiptHTML += `
            </tbody>

        </table>

        <div class="receipt-total">

            <p>Subtotal: $${subtotal.toFixed(2)}</p>

            <p>Tax (5%): $${tax.toFixed(2)}</p>

            <p class="grand-total">
                Grand Total: $${grandTotal.toFixed(2)}
            </p>

        </div>
    `;

    // Display receipt
    receipt.innerHTML = receiptHTML;

    cartMessage.textContent = "Payment successful!";

    payButton.disabled = true;

    payButton.textContent = "Paid";

});


// FUNCTION 8: Start a new transaction

newTransactionButton.addEventListener("click", function() {

    // Clear previous cart
    cart = [];

    // Clear receipt
    receipt.innerHTML = `
        <p class="receipt-message">
            Your receipt will appear here after payment.
        </p>
    `;

    // Reset quantity
    unit.value = "1";

    // Remove selected number button
    numberButtons.forEach(function(button) {
        button.classList.remove("selected");
    });

    // Reset product selection
    checkoutProduct.value = "";

    // Clear messages
    cartMessage.textContent = "";
    productMessage.textContent = "";
    priceMessage.textContent = "";

    // Update cart display
    updateCart();

    // Enable Pay button again
    payButton.disabled = false;

    payButton.textContent = "Pay";

});
