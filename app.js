/* ============================================
   NUVORA — E-COMMERCE APP LOGIC
   ============================================ */

// ─── DATA ──────────────────────────────────────────────────────────────────

const PRODUCTS = [
  { id: 1,  name: "Wireless Noise-Cancelling Headphones", category: "electronics", emoji: "🎧", price: 4999,  originalPrice: 7999,  rating: 4.8, reviews: 2341, badge: "Best Seller", stock: 15, description: "Premium over-ear headphones with 30-hour battery life, active noise cancellation, and crystal-clear sound. Perfect for work, travel, and music.", specs: { Brand: "SoundPro", Battery: "30 hours", Connectivity: "Bluetooth 5.3", Weight: "250g" } },
  { id: 2,  name: "Smart Watch Series X",                category: "electronics", emoji: "⌚", price: 12999, originalPrice: 18999, rating: 4.6, reviews: 987,  badge: "New",        stock: 8,  description: "Track fitness, receive notifications, and monitor your health round the clock. AMOLED display with always-on mode.", specs: { Display: "AMOLED 1.9\"", Battery: "7 days", Water: "IP68", Sensors: "Heart rate, SpO2" } },
  { id: 3,  name: "Mechanical Keyboard RGB",             category: "electronics", emoji: "⌨️", price: 3499,  originalPrice: 4999,  rating: 4.5, reviews: 1204, badge: "Sale",       stock: 20, description: "Full RGB backlit mechanical keyboard with tactile switches. Durable, responsive, and built for gamers and typists alike.", specs: { Switch: "Blue Tactile", Layout: "TKL", Backlighting: "Per-key RGB", Interface: "USB-C" } },
  { id: 4,  name: "4K Webcam Pro",                      category: "electronics", emoji: "📷", price: 5999,  originalPrice: 8499,  rating: 4.4, reviews: 543,  badge: null,         stock: 12, description: "Ultra-sharp 4K webcam with autofocus, built-in ring light, and dual noise-cancelling microphones. Elevate your video calls.", specs: { Resolution: "4K 30fps", FOV: "90°", Mic: "Dual stereo", Interface: "USB-C" } },
  { id: 5,  name: "Running Shoes AirFlex",               category: "clothing",    emoji: "👟", price: 2999,  originalPrice: 4499,  rating: 4.7, reviews: 3201, badge: "Best Seller", stock: 30, description: "Lightweight running shoes with responsive cushioning and breathable mesh upper. Engineered for both speed and comfort.", specs: { Upper: "Mesh", Sole: "Rubber", Sizes: "6–12 UK", Weight: "220g per shoe" } },
  { id: 6,  name: "Classic Denim Jacket",                category: "clothing",    emoji: "🧥", price: 1999,  originalPrice: 2999,  rating: 4.3, reviews: 765,  badge: "Sale",       stock: 25, description: "Timeless denim jacket made from 100% cotton. Features two chest pockets, adjustable button cuffs, and a relaxed fit.", specs: { Material: "100% Cotton", Fit: "Relaxed", Care: "Machine wash", Sizes: "XS–XXL" } },
  { id: 7,  name: "Oversized Hoodie",                    category: "clothing",    emoji: "👕", price: 1499,  originalPrice: 1999,  rating: 4.6, reviews: 2109, badge: null,         stock: 40, description: "Cosy oversized hoodie in heavyweight fleece. Deep kangaroo pocket, ribbed cuffs, and a relaxed silhouette for everyday wear.", specs: { Material: "320gsm Fleece", Fit: "Oversized", Sizes: "XS–3XL", Pockets: "Kangaroo" } },
  { id: 8,  name: "Leather Minimalist Wallet",           category: "clothing",    emoji: "👜", price: 899,   originalPrice: 1299,  rating: 4.5, reviews: 441,  badge: null,         stock: 50, description: "Slim full-grain leather wallet. Holds up to 8 cards and cash. RFID-blocking lining included.", specs: { Material: "Full-grain leather", Capacity: "8 cards", RFID: "Yes", Dimensions: "10 × 7.5 cm" } },
  { id: 9,  name: "Ceramic Pour-Over Set",               category: "home",        emoji: "☕", price: 1799,  originalPrice: 2499,  rating: 4.8, reviews: 892,  badge: "New",        stock: 18, description: "Hand-thrown ceramic pour-over dripper with matching carafe. Brews smooth, clean coffee. Each piece is slightly unique.", specs: { Material: "Stoneware ceramic", Capacity: "600ml", Filter: "Reusable", Dishwasher: "Yes" } },
  { id: 10, name: "Linen Duvet Cover Set",               category: "home",        emoji: "🛏️", price: 3299,  originalPrice: 4999,  rating: 4.6, reviews: 634,  badge: null,         stock: 10, description: "Stonewashed 100% linen duvet cover and two pillowcases. Gets softer with every wash. Available in natural tones.", specs: { Material: "100% Linen", Sizes: "Queen, King", Wash: "Machine wash", Includes: "Cover + 2 pillowcases" } },
  { id: 11, name: "Bamboo Cutting Board Set",            category: "home",        emoji: "🔪", price: 1199,  originalPrice: 1799,  rating: 4.4, reviews: 312,  badge: null,         stock: 35, description: "Set of 3 bamboo cutting boards in graduated sizes. Naturally antimicrobial, eco-friendly, and gentle on knife blades.", specs: { Material: "Organic bamboo", Pieces: "3-piece set", Care: "Hand wash", Sizes: "S, M, L" } },
  { id: 12, name: "Scented Soy Candle Set",              category: "home",        emoji: "🕯️", price: 999,   originalPrice: 1499,  rating: 4.7, reviews: 1560, badge: "Best Seller", stock: 60, description: "Set of 4 hand-poured soy candles in calming scents: Cedarwood, Vanilla Latte, Sea Breeze, and Jasmine. 40+ hours each.", specs: { Material: "100% Soy wax", Scents: "4 varieties", Burn time: "40+ hours", Wicks: "Cotton" } },
  { id: 13, name: "Vitamin C Serum",                     category: "beauty",      emoji: "✨", price: 1299,  originalPrice: 1899,  rating: 4.6, reviews: 2780, badge: "Best Seller", stock: 45, description: "20% Vitamin C + Hyaluronic Acid + Vitamin E. Brightens skin, reduces dark spots, and boosts collagen. Dermatologist-tested.", specs: { "Key Ingredients": "Vitamin C, HA, Vit E", "Skin Type": "All", "Volume": "30ml", "SPF": "None — use SPF over" } },
  { id: 14, name: "Face Roller & Gua Sha Set",           category: "beauty",      emoji: "💆", price: 799,   originalPrice: 1299,  rating: 4.5, reviews: 1023, badge: "Sale",       stock: 30, description: "Rose quartz face roller and gua sha stone. Promotes lymphatic drainage, reduces puffiness, and enhances product absorption.", specs: { Material: "Rose quartz", Includes: "Roller + Gua sha", Storage: "Velvet pouch", Use: "Morning & evening" } },
  { id: 15, name: "Yoga Mat Premium",                    category: "sports",      emoji: "🧘", price: 2199,  originalPrice: 3499,  rating: 4.7, reviews: 1788, badge: "New",        stock: 22, description: "6mm thick non-slip yoga mat with alignment lines. Natural rubber base, sweat-resistant surface, and carrying strap included.", specs: { Thickness: "6mm", Material: "Natural rubber + PU", Size: "183 × 61 cm", Includes: "Carry strap" } },
  { id: 16, name: "Resistance Bands Set",                category: "sports",      emoji: "💪", price: 699,   originalPrice: 999,   rating: 4.5, reviews: 934,  badge: null,         stock: 75, description: "Set of 5 fabric resistance bands in increasing resistance levels. Perfect for glutes, legs, and full-body workouts.", specs: { "Pieces": "5 bands", "Levels": "XS–XL", "Material": "Fabric + latex", "Includes": "Storage bag" } },
];

const PROMO_CODES = {
  SAVE10: { discount: 0.10, label: "10% off applied!" },
  FLAT200: { discount: 200, flat: true, label: "₹200 off applied!" },
  NUVORA: { discount: 0.15, label: "15% off applied!" },
};

// ─── STATE ─────────────────────────────────────────────────────────────────

let state = {
  cart: JSON.parse(localStorage.getItem("nuvora_cart") || "[]"),
  wishlist: JSON.parse(localStorage.getItem("nuvora_wishlist") || "[]"),
  orders: JSON.parse(localStorage.getItem("nuvora_orders") || "[]"),
  user: JSON.parse(localStorage.getItem("nuvora_user") || "null"),
  filter: { category: "all", search: "" },
  sort: "default",
  view: "grid",
  promo: null,
  detailQty: 1,
  paymentMethod: "card",
};

// ─── PERSIST ───────────────────────────────────────────────────────────────

function save() {
  localStorage.setItem("nuvora_cart", JSON.stringify(state.cart));
  localStorage.setItem("nuvora_wishlist", JSON.stringify(state.wishlist));
  localStorage.setItem("nuvora_orders", JSON.stringify(state.orders));
  if (state.user) localStorage.setItem("nuvora_user", JSON.stringify(state.user));
}

// ─── PAGE NAVIGATION ───────────────────────────────────────────────────────

function showPage(page) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById("page-" + page).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (page === "cart") renderCart();
  if (page === "wishlist") renderWishlist();
  if (page === "checkout") renderCheckout();
  if (page === "account") renderAccount();
}

// ─── TOAST ─────────────────────────────────────────────────────────────────

let toastTimer = null;
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2800);
}

// ─── PRODUCT RENDERING ─────────────────────────────────────────────────────

function getFilteredProducts() {
  let products = [...PRODUCTS];
  if (state.filter.category !== "all") {
    products = products.filter(p => p.category === state.filter.category);
  }
  if (state.filter.search) {
    const q = state.filter.search.toLowerCase();
    products = products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }
  switch (state.sort) {
    case "price-asc":  products.sort((a, b) => a.price - b.price); break;
    case "price-desc": products.sort((a, b) => b.price - a.price); break;
    case "rating":     products.sort((a, b) => b.rating - a.rating); break;
    case "name":       products.sort((a, b) => a.name.localeCompare(b.name)); break;
  }
  return products;
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const empty = document.getElementById("emptyState");
  const countEl = document.getElementById("productCount");
  const products = getFilteredProducts();

  grid.className = "product-grid" + (state.view === "list" ? " list-view" : "");

  if (!products.length) {
    grid.innerHTML = "";
    empty.classList.remove("hidden");
    countEl.textContent = "";
    return;
  }
  empty.classList.add("hidden");
  countEl.textContent = `${products.length} product${products.length !== 1 ? "s" : ""}`;

  grid.innerHTML = products.map(p => {
    const inWish = state.wishlist.includes(p.id);
    const discount = p.originalPrice ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;
    return `
      <div class="product-card" onclick="openProduct(${p.id})">
        <div class="product-image-wrap">
          <span>${p.emoji}</span>
          ${p.badge ? `<span class="product-badge${p.badge === "Sale" ? " sale" : ""}">${p.badge}</span>` : ""}
          <button class="wishlist-toggle ${inWish ? "active" : ""}"
            onclick="event.stopPropagation(); toggleWishlist(${p.id})"
            title="${inWish ? "Remove from wishlist" : "Add to wishlist"}">
            ${inWish ? "♥" : "♡"}
          </button>
        </div>
        <div class="product-info">
          <span class="product-category">${p.category}</span>
          <div class="product-name">${p.name}</div>
          <div class="product-rating">
            <span class="stars">${starsHTML(p.rating)}</span>
            <span class="rating-count">${p.rating} (${p.reviews.toLocaleString()})</span>
          </div>
          <div class="product-price-row">
            <span class="product-price">₹${p.price.toLocaleString()}</span>
            ${p.originalPrice ? `<span class="product-price-orig">₹${p.originalPrice.toLocaleString()}</span>` : ""}
            ${discount ? `<span class="discount-pct">${discount}% off</span>` : ""}
          </div>
          <div class="add-to-cart-btn">
            <button class="${p.stock === 0 ? "out-of-stock" : ""}"
              onclick="event.stopPropagation(); ${p.stock > 0 ? `addToCart(${p.id})` : ""}">
              ${p.stock > 0 ? "Add to Cart" : "Out of Stock"}
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function starsHTML(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let s = "★".repeat(full);
  if (half) s += "⯨";
  s += "☆".repeat(5 - full - (half ? 1 : 0));
  return s;
}

// ─── FILTERS & SORT ────────────────────────────────────────────────────────

function filterCategory(cat) {
  state.filter.category = cat;
  document.querySelectorAll(".pill").forEach(p => {
    p.classList.toggle("active", p.textContent.trim().toLowerCase().replace(" & living", "") === (cat === "home" ? "home" : cat === "all" ? "all" : cat));
  });
  // Match pill by onclick attribute for robustness
  document.querySelectorAll(".pill").forEach(p => {
    const match = p.getAttribute("onclick") && p.getAttribute("onclick").includes(`'${cat}'`);
    p.classList.toggle("active", match);
  });
  renderProducts();
  scrollToProducts();
}

function handleSearch() {
  state.filter.search = document.getElementById("searchInput").value;
  renderProducts();
}

function sortProducts() {
  state.sort = document.getElementById("sortSelect").value;
  renderProducts();
}

function setView(v) {
  state.view = v;
  document.getElementById("gridViewBtn").classList.toggle("active", v === "grid");
  document.getElementById("listViewBtn").classList.toggle("active", v === "list");
  renderProducts();
}

function scrollToProducts() {
  document.getElementById("products-section").scrollIntoView({ behavior: "smooth", block: "start" });
}

// ─── PRODUCT DETAIL ────────────────────────────────────────────────────────

function openProduct(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  state.detailQty = 1;
  const inWish = state.wishlist.includes(p.id);
  const discount = p.originalPrice ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;

  document.getElementById("productDetail").innerHTML = `
    <div class="detail-image">${p.emoji}</div>
    <div class="detail-info">
      <span class="detail-category">${p.category}</span>
      <h1 class="detail-name">${p.name}</h1>
      <div class="detail-rating">
        <span class="stars">${starsHTML(p.rating)}</span>
        <span class="rating-count">${p.rating} · ${p.reviews.toLocaleString()} reviews</span>
      </div>
      <div class="detail-price-row">
        <span class="detail-price">₹${p.price.toLocaleString()}</span>
        ${p.originalPrice ? `<span class="detail-orig">₹${p.originalPrice.toLocaleString()}</span>` : ""}
        ${discount ? `<span class="detail-discount">${discount}% off</span>` : ""}
      </div>
      <p class="detail-desc">${p.description}</p>
      <div class="quantity-row">
        <label>Quantity</label>
        <div class="qty-ctrl">
          <button onclick="changeDetailQty(-1)">−</button>
          <span id="detailQty">${state.detailQty}</span>
          <button onclick="changeDetailQty(1)">+</button>
        </div>
        ${p.stock > 0 ? `<span style="font-size:13px;color:var(--success);">✓ In stock (${p.stock} left)</span>` : `<span style="font-size:13px;color:var(--danger);">Out of stock</span>`}
      </div>
      <div class="detail-actions">
        ${p.stock > 0
          ? `<button class="btn-primary" onclick="addToCartQty(${p.id})">🛒 Add to Cart</button>`
          : `<button class="btn-primary" disabled style="opacity:0.5;cursor:not-allowed;">Out of Stock</button>`}
        <button class="btn-outline" onclick="toggleWishlist(${p.id}); this.textContent=state.wishlist.includes(${p.id})?'♥ Saved':'♡ Wishlist'">
          ${inWish ? "♥ Saved" : "♡ Wishlist"}
        </button>
      </div>
      <div class="detail-specs">
        <h4>Specifications</h4>
        <div class="spec-table">
          ${Object.entries(p.specs).map(([k, v]) => `
            <div class="spec-item">
              <span>${k}</span>
              <span>${v}</span>
            </div>
          `).join("")}
        </div>
      </div>
    </div>
  `;
  showPage("product");
}

function changeDetailQty(delta) {
  state.detailQty = Math.max(1, state.detailQty + delta);
  document.getElementById("detailQty").textContent = state.detailQty;
}

function addToCartQty(id) {
  for (let i = 0; i < state.detailQty; i++) addToCart(id, false);
  showToast(`Added ${state.detailQty} item${state.detailQty > 1 ? "s" : ""} to cart 🛒`);
  updateBadges();
  save();
}

// ─── CART ──────────────────────────────────────────────────────────────────

function addToCart(id, toast = true) {
  const existing = state.cart.find(i => i.id === id);
  const product = PRODUCTS.find(p => p.id === id);
  if (!product || product.stock === 0) return;
  if (existing) {
    existing.qty++;
  } else {
    state.cart.push({ id, qty: 1 });
  }
  save();
  updateBadges();
  if (toast) showToast(`${product.name.substring(0, 30)}… added to cart!`);
}

function removeFromCart(id) {
  state.cart = state.cart.filter(i => i.id !== id);
  save();
  updateBadges();
  renderCart();
}

function updateCartQty(id, delta) {
  const item = state.cart.find(i => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  save();
  renderCart();
}

function getCartTotal() {
  return state.cart.reduce((sum, i) => {
    const p = PRODUCTS.find(x => x.id === i.id);
    return sum + (p ? p.price * i.qty : 0);
  }, 0);
}

function renderCart() {
  const el = document.getElementById("cartContent");
  if (!state.cart.length) {
    el.innerHTML = `
      <div class="empty-cart">
        <p>🛒</p>
        <h3>Your cart is empty</h3>
        <p>Looks like you haven't added anything yet.</p>
        <button class="btn-primary" onclick="showPage('home')">Start Shopping</button>
      </div>`;
    return;
  }

  const total = getCartTotal();
  const shipping = total >= 499 ? 0 : 79;
  const grand = total + shipping;

  el.innerHTML = `
    <div class="cart-layout">
      <div class="cart-items">
        ${state.cart.map(item => {
          const p = PRODUCTS.find(x => x.id === item.id);
          if (!p) return "";
          return `
            <div class="cart-item">
              <div class="cart-item-img">${p.emoji}</div>
              <div>
                <div class="cart-item-name">${p.name}</div>
                <div class="cart-item-cat">${p.category}</div>
                <div class="cart-item-qty">
                  <div class="qty-ctrl">
                    <button onclick="updateCartQty(${p.id}, -1)">−</button>
                    <span>${item.qty}</span>
                    <button onclick="updateCartQty(${p.id}, 1)">+</button>
                  </div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${p.id})">Remove</button>
              </div>
              <div>
                <div class="cart-item-price">₹${(p.price * item.qty).toLocaleString()}</div>
                <div style="font-size:12px;color:var(--ink-3);margin-top:4px;">₹${p.price.toLocaleString()} each</div>
              </div>
            </div>`;
        }).join("")}
      </div>
      <div class="order-summary">
        <h3>Order Summary</h3>
        <div class="summary-row"><span>Subtotal (${state.cart.reduce((s,i)=>s+i.qty,0)} items)</span><span>₹${total.toLocaleString()}</span></div>
        <div class="summary-row"><span>Shipping</span><span class="${shipping === 0 ? "free" : ""}">${shipping === 0 ? "FREE" : "₹" + shipping}</span></div>
        ${shipping > 0 ? `<div style="font-size:12px;color:var(--ink-3);margin-top:-8px;margin-bottom:4px;">Add ₹${(499 - total).toLocaleString()} more for free shipping</div>` : ""}
        <div class="summary-row total"><span>Total</span><span>₹${(grand).toLocaleString()}</span></div>
        <button class="btn-primary checkout-btn" onclick="showPage('checkout')">Proceed to Checkout</button>
        <button class="btn-outline" style="width:100%;justify-content:center;margin-top:10px;" onclick="showPage('home')">Continue Shopping</button>
      </div>
    </div>`;
}

// ─── WISHLIST ──────────────────────────────────────────────────────────────

function toggleWishlist(id) {
  const idx = state.wishlist.indexOf(id);
  if (idx === -1) {
    state.wishlist.push(id);
    showToast("Added to wishlist ♥");
  } else {
    state.wishlist.splice(idx, 1);
    showToast("Removed from wishlist");
  }
  save();
  updateBadges();
  renderProducts();
}

function renderWishlist() {
  const el = document.getElementById("wishlistContent");
  if (!state.wishlist.length) {
    el.innerHTML = `
      <div class="empty-cart">
        <p>♡</p>
        <h3>Your wishlist is empty</h3>
        <p>Save items you love for later.</p>
        <button class="btn-primary" onclick="showPage('home')">Browse Products</button>
      </div>`;
    return;
  }
  el.innerHTML = `<div class="wishlist-grid">${state.wishlist.map(id => {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return "";
    return `
      <div class="wishlist-item">
        <div class="wishlist-img">${p.emoji}</div>
        <div class="wishlist-name">${p.name}</div>
        <div class="wishlist-price">₹${p.price.toLocaleString()}</div>
        <div class="wishlist-actions">
          <button class="btn-primary" onclick="addToCart(${p.id}); renderWishlist()">Add to Cart</button>
          <button class="btn-danger" onclick="toggleWishlist(${p.id}); renderWishlist()">✕</button>
        </div>
      </div>`;
  }).join("")}</div>`;
}

// ─── CHECKOUT ──────────────────────────────────────────────────────────────

function renderCheckout() {
  const total = getCartTotal();
  const shipping = total >= 499 ? 0 : 79;
  let discount = 0;
  if (state.promo) {
    discount = state.promo.flat ? state.promo.discount : Math.round(total * state.promo.discount);
  }
  const grand = Math.max(0, total + shipping - discount);
  const el = document.getElementById("checkoutSummary");
  el.innerHTML = `
    <h3>Order Summary</h3>
    ${state.cart.map(item => {
      const p = PRODUCTS.find(x => x.id === item.id);
      if (!p) return "";
      return `<div class="summary-row"><span>${p.emoji} ${p.name.substring(0,22)}… ×${item.qty}</span><span>₹${(p.price*item.qty).toLocaleString()}</span></div>`;
    }).join("")}
    <div class="summary-row"><span>Subtotal</span><span>₹${total.toLocaleString()}</span></div>
    <div class="summary-row"><span>Shipping</span><span class="${shipping===0?"free":""}">${shipping===0?"FREE":"₹"+shipping}</span></div>
    ${discount ? `<div class="summary-row" style="color:var(--success)"><span>Promo discount</span><span>−₹${discount.toLocaleString()}</span></div>` : ""}
    <div class="summary-row total"><span>Total</span><span>₹${grand.toLocaleString()}</span></div>
  `;
}

function togglePayment(method) {
  state.paymentMethod = method;
  document.getElementById("cardFields").classList.toggle("hidden", method !== "card");
  document.getElementById("upiField").classList.toggle("hidden", method !== "upi");
  document.getElementById("codInfo").classList.toggle("hidden", method !== "cod");
}

function applyPromo() {
  const code = document.getElementById("promoInput").value.trim().toUpperCase();
  const msg = document.getElementById("promoMsg");
  if (PROMO_CODES[code]) {
    state.promo = PROMO_CODES[code];
    msg.textContent = "✓ " + PROMO_CODES[code].label;
    msg.className = "promo-msg success";
    renderCheckout();
  } else {
    msg.textContent = "✗ Invalid promo code.";
    msg.className = "promo-msg error";
    state.promo = null;
  }
}

function formatCard(input) {
  let v = input.value.replace(/\D/g, "").substring(0, 16);
  input.value = v.match(/.{1,4}/g)?.join(" ") || v;
}

function formatExpiry(input) {
  let v = input.value.replace(/\D/g, "").substring(0, 4);
  if (v.length >= 3) v = v.substring(0, 2) + " / " + v.substring(2);
  input.value = v;
}

function placeOrder() {
  // Simple validation
  const required = ["firstName", "lastName", "email", "address", "city"];
  for (const field of required) {
    const el = document.getElementById(field);
    if (!el || !el.value.trim()) {
      showToast("Please fill in all required fields.");
      el?.focus();
      return;
    }
  }
  if (!state.cart.length) { showToast("Your cart is empty!"); return; }

  const total = getCartTotal();
  const shipping = total >= 499 ? 0 : 79;
  let discount = 0;
  if (state.promo) {
    discount = state.promo.flat ? state.promo.discount : Math.round(total * state.promo.discount);
  }
  const grand = Math.max(0, total + shipping - discount);

  const order = {
    id: "NVR" + Date.now().toString().slice(-8),
    date: new Date().toLocaleDateString("en-IN"),
    items: [...state.cart],
    total: grand,
    status: "processing",
    address: document.getElementById("address").value + ", " + document.getElementById("city").value,
  };

  state.orders.unshift(order);
  if (state.user) {
    state.user.orders = (state.user.orders || 0) + 1;
    localStorage.setItem("nuvora_user", JSON.stringify(state.user));
  }
  state.cart = [];
  state.promo = null;
  save();
  updateBadges();

  document.getElementById("orderIdDisplay").textContent = "Order ID: " + order.id;
  showPage("success");
}

// ─── ACCOUNT ───────────────────────────────────────────────────────────────

function renderAccount() {
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");
  const profileView = document.getElementById("profileView");

  if (state.user) {
    loginForm.classList.add("hidden");
    signupForm.classList.add("hidden");
    profileView.classList.remove("hidden");

    document.getElementById("avatarInitial").textContent = state.user.name[0].toUpperCase();
    document.getElementById("profileName").textContent = state.user.name;
    document.getElementById("profileEmail").textContent = state.user.email;
    document.getElementById("statOrders").textContent = state.orders.length;
    document.getElementById("statWishlist").textContent = state.wishlist.length;

    const oh = document.getElementById("orderHistory");
    if (state.orders.length) {
      oh.innerHTML = `<h4>Recent Orders</h4>` + state.orders.slice(0, 5).map(o => `
        <div class="order-row">
          <span>${o.id}</span>
          <span>₹${o.total.toLocaleString()}</span>
          <span>${o.date}</span>
          <span class="order-status ${o.status}">${o.status}</span>
        </div>`).join("");
    } else {
      oh.innerHTML = `<p style="font-size:13px;color:var(--ink-3)">No orders yet.</p>`;
    }
  } else {
    loginForm.classList.remove("hidden");
    signupForm.classList.add("hidden");
    profileView.classList.add("hidden");
  }
}

function showSignup() {
  document.getElementById("loginForm").classList.add("hidden");
  document.getElementById("signupForm").classList.remove("hidden");
}

function showLogin() {
  document.getElementById("loginForm").classList.remove("hidden");
  document.getElementById("signupForm").classList.add("hidden");
}

function login() {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;
  if (!email || !password) { showToast("Please enter email and password."); return; }

  // Check saved users
  const users = JSON.parse(localStorage.getItem("nuvora_users") || "[]");
  const found = users.find(u => u.email === email && u.password === password);
  if (found) {
    state.user = found;
    localStorage.setItem("nuvora_user", JSON.stringify(state.user));
    renderAccount();
    showToast("Welcome back, " + found.name.split(" ")[0] + "! 👋");
  } else {
    showToast("Invalid email or password.");
  }
}

function signup() {
  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value;
  if (!name || !email || !password) { showToast("Please fill in all fields."); return; }
  if (password.length < 6) { showToast("Password must be at least 6 characters."); return; }

  const users = JSON.parse(localStorage.getItem("nuvora_users") || "[]");
  if (users.find(u => u.email === email)) { showToast("Account already exists. Sign in instead."); return; }

  const user = { name, email, password, joined: new Date().toLocaleDateString("en-IN") };
  users.push(user);
  localStorage.setItem("nuvora_users", JSON.stringify(users));
  state.user = user;
  localStorage.setItem("nuvora_user", JSON.stringify(user));
  renderAccount();
  showToast("Account created! Welcome, " + name.split(" ")[0] + "! 🎉");
}

function logout() {
  state.user = null;
  localStorage.removeItem("nuvora_user");
  renderAccount();
  showToast("Signed out successfully.");
}

// ─── BADGES ────────────────────────────────────────────────────────────────

function updateBadges() {
  const cartQty = state.cart.reduce((s, i) => s + i.qty, 0);
  const wishQty = state.wishlist.length;

  const cb = document.getElementById("cartCount");
  cb.textContent = cartQty;
  cb.classList.toggle("hidden", cartQty === 0);

  const wb = document.getElementById("wishlistCount");
  wb.textContent = wishQty;
  wb.classList.toggle("hidden", wishQty === 0);
}

// ─── INIT ──────────────────────────────────────────────────────────────────

function init() {
  renderProducts();
  updateBadges();

  // Animate hero cards
  document.querySelectorAll(".hero-card").forEach((card, i) => {
    card.style.animationDelay = `${i * 0.1}s`;
  });
}

document.addEventListener("DOMContentLoaded", init);
