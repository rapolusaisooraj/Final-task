let productsContainer = document.getElementById("products");
let message = document.getElementById("message");
let searchInput = document.getElementById("searchInput");

let cartCount = document.getElementById("cartCount");
let totalPrice = document.getElementById("total");

let cartBox = document.getElementById("cartBox");
let cartItems = document.getElementById("cartItems");

let allProducts = [];

let cart = [];

async function fetchProducts() {

    try {
        message.innerHTML = "Loading...";
        let response = await fetch("https://fakestoreapi.com/products");
        if (!response.ok) {
            throw new Error("API Failed");
        }
        let data = await response.json();
        allProducts = data;
        message.innerHTML = "";
        displayProducts(data);
    }
    catch (error) {
        message.innerHTML = "Error Fetching Data";
    }
}

function displayProducts(products) {
    productsContainer.innerHTML = "";
    products.forEach((product) => {
        let card = document.createElement("div");
        card.classList.add("card");
        card.innerHTML = `
        <img src="${product.image}" alt="">
        <h3>${product.title.slice(0, 20)}...</h3>
        <p>${product.description.slice(0, 50)}...</p>
        <div class="price">$${product.price}</div>
        <div class="btns">
            <button class="add" onclick="addToCart(${product.id})">
            Add To Cart
            </button>
            <button class="remove" onclick="removeFromCart(${product.id})">
            Remove
            </button>
        </div>
        `;
        productsContainer.appendChild(card);
    });
}
searchInput.addEventListener("keyup", () => {
    let value = searchInput.value.toLowerCase();
    let filtered = allProducts.filter((product) => {
        return product.title.toLowerCase().includes(value);
    });
    displayProducts(filtered);
});

function filterCategory(category) {
    if (category === "all") {
        displayProducts(allProducts);
    }
    else {
        let filtered = allProducts.filter((product) => {
            return product.category === category;
        });
        displayProducts(filtered);
    }
}
function addToCart(id) {
    let existingProduct = cart.find((item) => item.id === id);
    if (existingProduct) {
        existingProduct.quantity += 1;
    }
    else {
        let product = allProducts.find((item) => item.id === id);
        let newProduct = {
            ...product,
            quantity: 1
        };
        cart.push(newProduct);
    }
    updateCart();
}
function removeFromCart(id) {
    let existingProduct = cart.find((item) => item.id === id);
    if (existingProduct) {
        existingProduct.quantity -= 1;
        if (existingProduct.quantity <= 0) {
            cart = cart.filter((item) => item.id !== id);
        }
    }
    updateCart();
}
function updateCart() {
    cartItems.innerHTML = "";
    let total = 0;
    let count = 0;
    cart.forEach((item) => {
        total += item.price * item.quantity;
        count += item.quantity;
        cartItems.innerHTML += `
        <div class="cart-item">
            <img src="${item.image}">
            <div>
            <h4>${item.title.slice(0, 20)}...</h4>
            <p>$${item.price}</p>
            <div class="qty">
                Quantity: ${item.quantity}
            </div>
            </div>
        </div>
        `;
    });
    cartCount.innerHTML = count;
    totalPrice.innerHTML = total.toFixed(2);
}
function toggleCart() {
    cartBox.classList.toggle("active");
}
fetchProducts();