const productList = document.querySelector("#products");
const cartCount = document.querySelector("#cart-count");

const cart = JSON.parse(localStorage.getItem("cart")) ?? [];

async function loadProducts() {
  const response = await fetch("/api/products");
  const products = await response.json();

  for (const product of products) {
    showProduct(product);
  }
}

function showProduct(product) {
  const card = document.createElement("div");
  card.className = "product";

  const title = document.createElement("h3");
  title.textContent = product.name;

  const price = document.createElement("p");
  price.textContent = `${product.price.toFixed(2)} €`;

  const button = document.createElement("button");
  button.textContent = "Add to cart";
  button.addEventListener("click", () => addToCart(product));

  if (product.stock === 0) {
    button.textContent = "Sold out";
    button.disabled = true;
  }

  card.append(title, price, button);
  productList.append(card);
}

function addToCart(product) {
  const item = cart.find((entry) => entry.productId === product.id);

  if (item) {
    item.quantity += 1;
  } else {
    cart.push({ productId: product.id, name: product.name, price: product.price, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  showCartCount();
}

function showCartCount() {
  let count = 0;

  for (const item of cart) {
    count += item.quantity;
  }

  cartCount.textContent = count;
}

showCartCount();
loadProducts();