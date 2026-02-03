const checkoutItemsEl = document.getElementById("checkout-items");
const checkoutTotalEl = document.getElementById("checkout-total");

// استرجاع السلة من LocalStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderCheckout() {
  checkoutItemsEl.innerHTML = "";
  let total = 0;
  let total_count = 0;

  let items_input = document.getElementById("items");
  let total_price_input = document.getElementById("total_price");
  let count_items_input = document.getElementById("count_items");

  items_input.value = "";
  total_price_input.value = "";
  count_items_input.value = "";

  cart.forEach(item => {
    const itemTotal = item.price * item.qty;
    total += itemTotal;
    total_count += item.qty;

    // كتابة بيانات صحيحة داخل input
    items_input.value += 
      `${item.title} --- price: ${item.price} --- count: ${item.qty} --- total: ${itemTotal}\n`;

    // عرض المنتج في checkout
    const row = document.createElement("div");
    row.className = "checkout-item";
    row.innerHTML = `
      <div class="checkout-row">
        <img src="${item.image}" class="product-img">
        <div>
          <p>${item.title}</p>
          <p>${item.qty} × $${item.price}</p>
          <p><strong>Total: $${itemTotal}</strong></p>
        </div>
      </div>
    `;
    checkoutItemsEl.appendChild(row);
  });

  // إجمالي السلة
  checkoutTotalEl.textContent = total.toFixed(2);

  // تعبئة الحقول
  total_price_input.value = total.toFixed(2);
  count_items_input.value = total_count;
}

// تشغيل عند فتح الصفحة
renderCheckout();

// عند إرسال الطلب
document.getElementById("order-form").addEventListener("submit", e => {
  e.preventDefault();

  alert("Order placed successfully!");

  // حذف السلة من LocalStorage
  localStorage.removeItem("cart");

  // رجوع للصفحة الرئيسية
  window.location.href = "index.html";
});
