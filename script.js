const productNameInput = document.getElementById("product-name");
const productPriceInput = document.getElementById("product-price");
const addProductButton = document.getElementById("add-product");
const cart = document.getElementById("cart");
const totalPriceSpan = document.getElementById("total-price");

let totalPrice = 0;

function updateTotalPrice(amount) {
    totalPrice += amount;
    totalPriceSpan.textContent = totalPrice.toFixed(2);
}

function removeItem(event) {
    const item = event.target.closest("li");
    const price = parseFloat(item.dataset.price);

    updateTotalPrice(-price);
    item.remove();
}

addProductButton.addEventListener("click", () => {
    const name = productNameInput.value.trim();
    const price = parseFloat(productPriceInput.value);

    if (name === "" || isNaN(price) || price <= 0) {
        alert("Please enter a valid product name and price.");
        return;
    }

    const li = document.createElement("li");
    li.className = "cart-item";
    li.dataset.price = price;

    const productSpan = document.createElement("span");
    productSpan.textContent = `${name} - $${price.toFixed(2)}`;

    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.addEventListener("click", removeItem);

    li.appendChild(productSpan);
    li.appendChild(removeButton);

    cart.appendChild(li);

    updateTotalPrice(price);

    productNameInput.value = "";
    productPriceInput.value = "";
});