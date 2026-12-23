const cartList = document.querySelector("#cart");
const totalText = document.querySelector("#total");
const orderForm = document.querySelector("#order-form");
const nameInput = document.querySelector("#customer-name");
const message = document.querySelector("#message");

let cart = JSON.parse(localStorage.getItem("cart")) ?? [];

function showCart() {
  cartList.textContent = "";
  let total = 0;

  for (const item of cart) {
    const line = document.createElement("li");
    line.textContent = `${item.quantity} x ${item.name} `;

    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove x1";
    removeButton.addEventListener("click", () => removeFromCart(item.productId));

    line.append(removeButton);
    cartList.append(line);
    total += item.price * item.quantity;
  }

  totalText.textContent = total.toFixed(2);
}

function removeFromCart(productId) {
    const item = cart.find((entry) => entry.productId === productId);
  item.quantity -= 1;

  if (item.quantity === 0) {
    cart = cart.filter((entry) => entry.productId !== productId);
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  showCart();
}

async function placeOrder(event) {
  event.preventDefault();

  const response = await fetch("/api/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ customerName: nameInput.value, items: cart }),
  });
  const result = await response.json();

  if (!response.ok) {
    message.textContent = result.error;
    return;
  }

  message.textContent = `Thank you! Your order number is ${result.orderId}.`;
  cart = [];
  localStorage.removeItem("cart");
  showCart();
}

orderForm.addEventListener("submit", placeOrder);
showCart();