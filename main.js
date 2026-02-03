let products = [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productsGrid = document.getElementById("products-grid");
const cartBtn = document.getElementById("cart-btn");
const cartSidebar = document.getElementById("cart-sidebar");
const closeCartBtn = document.getElementById("close-cart");
const cartItemsEl = document.getElementById("cart-items");
const cartCountEl = document.getElementById("cart-count");
const cartTotalEl = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");

// تحميل المنتجات
fetch("products.json")
  .then(res => res.json())
  .then(data => {
    products = data;
    renderProducts();
    updateCartUI(); // ← مهم جداً
  });

// عرض المنتجات
function renderProducts() {
  const container = document.getElementById("categories-container");
  container.innerHTML = "";

  const categories = [...new Set(products.map(p => p.category))];

  categories.forEach(cat => {
    const section = document.createElement("section");
    section.className = "category-section";

    section.innerHTML = `
      <h2 class="category-title">${cat.toUpperCase()}</h2>
      <div class="products-grid" id="cat-${cat}"></div>
    `;

    container.appendChild(section);

    const grid = section.querySelector(".products-grid");

    products
      .filter(p => p.category === cat)
      .forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
          <img src="${product.image}" class="product-img" />
          <div class="product-title">${product.title}</div>
          <div class="product-prices">
            <span class="product-price">$${product.price}</span>
            <span class="product-old-price">$${product.oldPrice}</span>
            <span class="product-discount">-${product.discount}%</span>
          </div>
          <div class="product-actions">
            <button class="btn-primary" data-id="${product.id}">add to cart</button>
          </div>
        `;

        card.querySelector("button").addEventListener("click", () => {
          addToCart(product.id);
        });

        grid.appendChild(card);
      });
  });
}

// إضافة للسلة
function addToCart(id) {
  const item = cart.find(p => p.id === id);
  if (item) {
    item.qty += 1;
  } else {
    const product = products.find(p => p.id === id);
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
}

// حذف من السلة
function removeFromCart(id) {
  cart = cart.filter(p => p.id !== id);
  updateCartUI();
}

// تحديث واجهة السلة
function updateCartUI() {
  cartItemsEl.innerHTML = "";
  let total = 0;
  let count = 0;

  cart.forEach(item => {
    total += item.price * item.qty;
    count += item.qty;

    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div class="cart-item-info">
        <img src="${item.image}" class="product-img">
        <div class="cart-item-title">${item.title}</div>
        <div class="cart-item-qty">Qty: ${item.qty} × $${item.price}</div>
      </div>
      <button class="remove-btn">✕</button>
    `;

    row.querySelector(".remove-btn").addEventListener("click", () => {
      removeFromCart(item.id);
    });

    cartItemsEl.appendChild(row);
  });

  cartTotalEl.textContent = total.toFixed(2);
  cartCountEl.textContent = count;

  // حفظ السلة في LocalStorage
  localStorage.setItem("cart", JSON.stringify(cart));
}

// فتح/غلق السلة
cartBtn.addEventListener("click", () => {
  cartSidebar.classList.add("open");
});

closeCartBtn.addEventListener("click", () => {
  cartSidebar.classList.remove("open");
});

// الانتقال لصفحة checkout
checkoutBtn.addEventListener("click", () => {
  window.location.href = "checkout.html";
});

