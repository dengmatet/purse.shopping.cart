const products = [
  {
    id: 1,
    name: "Sienna Leather Tote",
    category: "Tote",
    price: 89,
    tag: "Bestseller",
    image: "static/product-img/pexels-photo-3763122.jpeg"
  },
  {
    id: 2,
    name: "Noir Mini Bag",
    category: "Clutch",
    price: 64,
    tag: "New",
    image: "static/product-img/dark-product/images (24).jpeg"
  },
  {
    id: 3,
    name: "Daylight Shoulder Bag",
    category: "Crossbody",
    price: 72,
    tag: "Popular",
    image: "static/product-img/white-product/images (3).jpeg"
  },
  {
    id: 4,
    name: "Olive City Backpack",
    category: "Backpack",
    price: 78,
    tag: "New",
    image: "static/product-img/style-product/download (20).jpeg"
  },
  {
    id: 5,
    name: "Rosewood Crossbody",
    category: "Crossbody",
    price: 68,
    tag: "Limited",
    image: "static/product-img/pexels-photo-1374910.jpeg"
  },
  {
    id: 6,
    name: "Classic Structured Tote",
    category: "Tote",
    price: 94,
    tag: "Classic",
    image: "static/product-img/style-product/images (29).jpeg"
  },
  {
    id: 7,
    name: "Marlowe Evening Clutch",
    category: "Clutch",
    price: 58,
    tag: "Evening",
    image: "static/product-img/dark-product/download (14).jpeg"
  },
  {
    id: 8,
    name: "Soft Suede Backpack",
    category: "Backpack",
    price: 82,
    tag: "Best value",
    image: "static/product-img/style-product/download (22).jpeg"
  }
];

let cart = JSON.parse(localStorage.getItem("purseyCart")) || [];
let activeCategory = "All";

const productGrid = document.getElementById("productGrid");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const categoryFilters = document.getElementById("categoryFilters");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartSubtotal = document.getElementById("cartSubtotal");
const checkoutModal = document.getElementById("checkoutModal");
const checkoutSummary = document.getElementById("checkoutSummary");
const toast = document.getElementById("toast");

function formatPrice(price) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(price);
}

function saveCart() {
  localStorage.setItem("purseyCart", JSON.stringify(cart));
}

function renderProducts() {
  const search = searchInput.value.trim().toLowerCase();
  const visibleProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === "All" || product.category === activeCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      product.category.toLowerCase().includes(search);
    return matchesCategory && matchesSearch;
  });

  productGrid.innerHTML = visibleProducts
    .map(
      (product) => `
        <article class="product-card">
          <div class="product-image">
            <img src="${product.image}" alt="${product.name}" loading="lazy" />
            <span class="product-tag">${product.tag}</span>
            <button class="quick-add" type="button" data-add="${product.id}">
              Add to bag
            </button>
          </div>
          <div class="product-info">
            <h3>${product.name}</h3>
            <p>${product.category}</p>
            <span class="product-price">${formatPrice(product.price)}</span>
          </div>
        </article>
      `
    )
    .join("");

  emptyState.hidden = visibleProducts.length !== 0;
}

function renderCart() {
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  cartCount.textContent = itemCount;
  cartSubtotal.textContent = formatPrice(subtotal);

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<div class="cart-empty"><p>Your bag is waiting for something beautiful.</p></div>';
  } else {
    cartItems.innerHTML = cart
      .map(
        (item) => `
          <article class="cart-item">
            <img src="${item.image}" alt="${item.name}" />
            <div>
              <h3>${item.name}</h3>
              <div class="cart-item-price">${formatPrice(item.price)}</div>
              <div class="quantity" aria-label="Quantity for ${item.name}">
                <button type="button" data-decrease="${item.id}" aria-label="Decrease quantity">−</button>
                <span>${item.quantity}</span>
                <button type="button" data-increase="${item.id}" aria-label="Increase quantity">+</button>
              </div>
            </div>
            <button class="remove-item" type="button" data-remove="${item.id}" aria-label="Remove ${item.name}">×</button>
          </article>
        `
      )
      .join("");
  }

  document.getElementById("checkoutButton").disabled = cart.length === 0;
  saveCart();
}

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  overlay.classList.add("visible");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  overlay.classList.remove("visible");
  document.body.style.overflow = "";
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  const existing = cart.find((item) => item.id === productId);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  renderCart();
  showToast(`${product.name} added to your bag`);
}

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (button) {
    addToCart(Number(button.dataset.add));
  }
});

searchInput.addEventListener("input", renderProducts);

categoryFilters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  activeCategory = button.dataset.category;
  categoryFilters.querySelectorAll(".filter").forEach((filter) => {
    filter.classList.toggle("active", filter === button);
  });
  renderProducts();
});

document.getElementById("cartButton").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

cartItems.addEventListener("click", (event) => {
  const increase = event.target.closest("[data-increase]");
  const decrease = event.target.closest("[data-decrease]");
  const remove = event.target.closest("[data-remove]");

  if (increase) {
    const item = cart.find((entry) => entry.id === Number(increase.dataset.increase));
    item.quantity += 1;
  } else if (decrease) {
    const item = cart.find((entry) => entry.id === Number(decrease.dataset.decrease));
    item.quantity -= 1;
    if (item.quantity === 0) {
      cart = cart.filter((entry) => entry.id !== item.id);
    }
  } else if (remove) {
    cart = cart.filter((entry) => entry.id !== Number(remove.dataset.remove));
  } else {
    return;
  }

  renderCart();
});

document.getElementById("checkoutButton").addEventListener("click", () => {
  if (cart.length === 0) return;

  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  checkoutSummary.innerHTML =
    `${itemCount} ${itemCount === 1 ? "item" : "items"} · ` +
    `<strong>${formatPrice(subtotal)}</strong>`;
  checkoutModal.showModal();
});

document.getElementById("closeCheckout").addEventListener("click", () => {
  checkoutModal.close();
});

checkoutModal.addEventListener("click", (event) => {
  if (event.target === checkoutModal) {
    checkoutModal.close();
  }
});

document.getElementById("checkoutForm").addEventListener("submit", (event) => {
  event.preventDefault();
  checkoutModal.close();
  cart = [];
  renderCart();
  closeCart();
  showToast("Thank you. Your order has been placed.");
  event.target.reset();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && cartDrawer.classList.contains("open")) {
    closeCart();
  }
});

renderProducts();
renderCart();
