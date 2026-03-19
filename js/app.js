/* ============================================
   LamiPak Compact – Shared Application JS
   ============================================ */

// ---- Product Data ----
const productsData = [
  {
    id: 1,
    name: "OAT Milk Gable Top 200ml",
    image: "images/customer_designs/OAT/FLOAT-1.jpg",
    gallery: ["images/customer_designs/OAT/FLOAT-1.jpg", "images/customer_designs/OAT/FLOAT-2.jpg", "images/customer_designs/OAT/FLOAT-3.jpg"],
    format: "200S",
    machine: "SIG Combibloc",
    filling: "Oat Milk",
    material: "Paperboard Laminate",
    price: 0.12,
    moq: 50000,
    certifications: ["FSC", "ISO 22000"],
    description: "Premium gable top packaging for oat milk, 200ml slim format. Suitable for chilled distribution.",
  },
  {
    id: 2,
    name: "OAT Barista Blend 1000ml",
    image: "images/customer_designs/OAT/FLOAT-4.jpg",
    gallery: ["images/customer_designs/OAT/FLOAT-4.jpg", "images/customer_designs/OAT/FLOAT-5.jpg", "images/customer_designs/OAT/FLOAT-6.jpg"],
    format: "LBA1000B",
    machine: "Elopak",
    filling: "Oat Milk",
    material: "Aseptic Carton",
    price: 0.18,
    moq: 30000,
    certifications: ["FSC", "BRCGS"],
    description: "Large format aseptic carton for barista-grade oat milk. Long shelf life, ambient storage.",
  },
  {
    id: 3,
    name: "OAT Chocolate 100ml",
    image: "images/customer_designs/OAT/FLOAT-7.jpg",
    gallery: ["images/customer_designs/OAT/FLOAT-7.jpg", "images/customer_designs/OAT/FLOAT-8.jpg", "images/customer_designs/OAT/FLOAT-9.jpg"],
    format: "LBA100B-H",
    machine: "Tetra Pak",
    filling: "Flavored Oat",
    material: "Slim Aseptic",
    price: 0.09,
    moq: 100000,
    certifications: ["FSC", "ISO 22000", "Halal"],
    description: "Compact 100ml portion pack for flavored oat beverages. Ideal for school and airline catering.",
  },
  {
    id: 4,
    name: "RFG Fresh Juice 200ml",
    image: "images/customer_designs/RFG/RFG-1.jpg",
    gallery: ["images/customer_designs/RFG/RFG-1.jpg", "images/customer_designs/RFG/RFG-2.jpg", "images/customer_designs/RFG/RFG-3.jpg"],
    format: "200S",
    machine: "SIG Combibloc",
    filling: "Fresh Juice",
    material: "Paperboard Laminate",
    price: 0.11,
    moq: 50000,
    certifications: ["FSC", "BRCGS"],
    description: "Vibrant 200ml gable top for fresh juice range. Excellent print quality and barrier properties.",
  },
  {
    id: 5,
    name: "RFG Dairy Milk 1000ml",
    image: "images/customer_designs/RFG/RFG-4.jpg",
    gallery: ["images/customer_designs/RFG/RFG-4.jpg", "images/customer_designs/RFG/RFG-5.jpg", "images/customer_designs/RFG/RFG-6.jpg"],
    format: "1000B",
    machine: "Elopak",
    filling: "Fresh Milk",
    material: "Chilled Carton",
    price: 0.16,
    moq: 40000,
    certifications: ["FSC", "ISO 22000"],
    description: "Standard 1-litre carton for chilled dairy milk. High barrier, excellent shelf appeal.",
  },
  {
    id: 6,
    name: "RFG Flavored Milk 100ml",
    image: "images/customer_designs/RFG/RFG-7.jpg",
    gallery: ["images/customer_designs/RFG/RFG-7.jpg", "images/customer_designs/RFG/RFG-8.jpg", "images/customer_designs/RFG/RFG-9.jpg"],
    format: "LBA100B-H",
    machine: "Tetra Pak",
    filling: "Flavored Milk",
    material: "Slim Aseptic",
    price: 0.08,
    moq: 100000,
    certifications: ["Halal", "ISO 22000"],
    description: "Slim 100ml aseptic pack for flavored milk products. Perfect for on-the-go consumption.",
  },
  {
    id: 7,
    name: "Unikai Laban 200ml",
    image: "images/customer_designs/Unikai/UNIKAI-1.jpg",
    gallery: ["images/customer_designs/Unikai/UNIKAI-1.jpg", "images/customer_designs/Unikai/UNIKAI-2.jpg", "images/customer_designs/Unikai/UNIKAI-3.jpg"],
    format: "200S",
    machine: "SIG Combibloc",
    filling: "Laban",
    material: "Paperboard Laminate",
    price: 0.1,
    moq: 60000,
    certifications: ["Halal", "BRCGS", "FSC"],
    description: "Traditional laban packaging in 200ml format. Designed for Middle East market with halal compliance.",
  },
  {
    id: 8,
    name: "Unikai UHT Milk 1000ml",
    image: "images/customer_designs/Unikai/UNIKAI-4.jpg",
    gallery: ["images/customer_designs/Unikai/UNIKAI-4.jpg", "images/customer_designs/Unikai/UNIKAI-5.jpg", "images/customer_designs/Unikai/UNIKAI-6.jpg"],
    format: "LBA1000B",
    machine: "Tetra Pak",
    filling: "UHT Milk",
    material: "Aseptic Carton",
    price: 0.17,
    moq: 35000,
    certifications: ["Halal", "FSC", "ISO 22000"],
    description: "Full-size 1-litre aseptic carton for UHT milk. 6-month ambient shelf life.",
  },
  {
    id: 9,
    name: "Unikai Juice Box 100ml",
    image: "images/customer_designs/Unikai/UNIKAI-7.jpg",
    gallery: ["images/customer_designs/Unikai/UNIKAI-7.jpg", "images/customer_designs/Unikai/UNIKAI-8.jpg", "images/customer_designs/Unikai/UNIKAI-9.jpg"],
    format: "LBA100B-H",
    machine: "SIG Combibloc",
    filling: "Mixed Juice",
    material: "Slim Aseptic",
    price: 0.07,
    moq: 120000,
    certifications: ["FSC", "Halal"],
    description: "Fun-size 100ml juice box for kids. Eye-catching graphics with straw-hole design.",
  },
];

// ---- Sample Orders ----
const sampleOrders = [
  {
    id: "ORD-20250201",
    date: "2025-02-01",
    items: [
      { productId: 1, quantity: 50000, price: 0.12 },
      { productId: 4, quantity: 50000, price: 0.11 },
    ],
    status: "completed",
    delivery: { address: "12 Industrial Zone, Dubai, UAE", date: "2025-02-15", notes: "Deliver to warehouse gate B" },
    total: 11500,
  },
  {
    id: "ORD-20250210",
    date: "2025-02-10",
    items: [{ productId: 2, quantity: 30000, price: 0.18 }],
    status: "confirmed",
    delivery: { address: "45 Packaging Lane, Abu Dhabi, UAE", date: "2025-03-01", notes: "" },
    total: 5400,
  },
  {
    id: "ORD-20250218",
    date: "2025-02-18",
    items: [
      { productId: 7, quantity: 60000, price: 0.1 },
      { productId: 8, quantity: 35000, price: 0.17 },
    ],
    status: "processing",
    delivery: { address: "88 Factory Road, Sharjah, UAE", date: "2025-03-10", notes: "Contact Mr. Ahmed on arrival" },
    total: 11950,
  },
  {
    id: "ORD-20250225",
    date: "2025-02-25",
    items: [
      { productId: 3, quantity: 100000, price: 0.09 },
      { productId: 6, quantity: 100000, price: 0.08 },
      { productId: 9, quantity: 120000, price: 0.07 },
    ],
    status: "pending",
    delivery: { address: "5 Commerce Park, Ajman, UAE", date: "2025-03-20", notes: "Palletized delivery required" },
    total: 25400,
  },
  {
    id: "ORD-20250228",
    date: "2025-02-28",
    items: [{ productId: 5, quantity: 40000, price: 0.16 }],
    status: "pending",
    delivery: { address: "23 Dairy Street, Ras Al Khaimah, UAE", date: "2025-03-15", notes: "" },
    total: 6400,
  },
];

// ---- Sample Artworks ----
const sampleArtworks = [
  { id: 1, name: "OAT Milk Brand Design v3", image: "images/customer_designs/OAT/FLOAT-1.jpg", status: "approved", uploadDate: "2026-01-10", productType: "Beverage", format: "200S", notes: "Final approved version" },
  { id: 2, name: "OAT Premium Label", image: "images/customer_designs/OAT/FLOAT-2.jpg", status: "approved", uploadDate: "2026-01-12", productType: "Beverage", format: "200S", notes: "" },
  { id: 3, name: "RFG Dairy Fresh Pack", image: "images/customer_designs/RFG/RFG-1.jpg", status: "approved", uploadDate: "2026-01-15", productType: "Dairy", format: "LBA1000B", notes: "Color calibrated" },
  { id: 4, name: "RFG Milk Carton Design", image: "images/customer_designs/RFG/RFG-2.jpg", status: "pending", uploadDate: "2026-01-20", productType: "Dairy", format: "LBA1000B", notes: "Awaiting color proof" },
  { id: 5, name: "Unikai Juice Line Art", image: "images/customer_designs/Unikai/UNIKAI-1.jpg", status: "approved", uploadDate: "2026-01-08", productType: "Fruit Juice", format: "1000B", notes: "" },
  { id: 6, name: "Unikai Premium v2", image: "images/customer_designs/Unikai/UNIKAI-2.jpg", status: "rejected", uploadDate: "2026-01-22", productType: "Fruit Juice", format: "1000B", notes: "Resolution too low - resubmit at 300dpi" },
  { id: 7, name: "OAT Organic Series", image: "images/customer_designs/OAT/FLOAT-4.jpg", status: "approved", uploadDate: "2025-12-20", productType: "Beverage", format: "200S", notes: "Organic badge added" },
  { id: 8, name: "RFG Spring Limited Edition", image: "images/customer_designs/RFG/RFG-5.jpg", status: "pending", uploadDate: "2026-02-01", productType: "Dairy", format: "LBA100B-H", notes: "New spring design" },
  { id: 9, name: "Unikai Water Pack Design", image: "images/customer_designs/Unikai/UNIKAI-5.jpg", status: "approved", uploadDate: "2025-12-15", productType: "Water", format: "200S", notes: "" },
  { id: 10, name: "OAT Export Market Design", image: "images/customer_designs/OAT/FLOAT-7.jpg", status: "approved", uploadDate: "2026-01-28", productType: "Beverage", format: "LBA1000B", notes: "Export market version" },
];

// ============================================
// AUTH
// ============================================
function login(username, password) {
  if (username === "admin" && password === "admin") {
    const user = { username: "admin", name: "Ahmed Al Rashid", company: "LamiPak Industries", email: "ahmed@lamipak.com" };
    localStorage.setItem("LamiPak_user", JSON.stringify(user));
    return true;
  }
  return false;
}

function logout() {
  localStorage.removeItem("LamiPak_user");
  window.location.href = "index.html";
}

function isLoggedIn() {
  return localStorage.getItem("LamiPak_user") !== null;
}

function getUser() {
  const u = localStorage.getItem("LamiPak_user");
  return u ? JSON.parse(u) : null;
}

function requireAuth() {
  if (!isLoggedIn()) {
    window.location.href = "index.html";
    return false;
  }
  return true;
}

// ============================================
// CART
// ============================================
function getCart() {
  const c = localStorage.getItem("LamiPak_cart");
  return c ? JSON.parse(c) : [];
}

function saveCart(cart) {
  localStorage.setItem("LamiPak_cart", JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(productId, quantity, artworkId) {
  quantity = parseInt(quantity) || 1;
  const cart = getCart();
  const existing = cart.find((i) => i.productId === productId);
  if (existing) {
    existing.quantity += quantity;
    if (artworkId) existing.artworkId = artworkId;
  } else {
    const item = { productId, quantity };
    if (artworkId) item.artworkId = artworkId;
    cart.push(item);
  }
  saveCart(cart);
  showToast("Added to Cart", getProductById(productId).name);
}

function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter((i) => i.productId !== productId);
  saveCart(cart);
}

function updateCartQuantity(productId, quantity) {
  const cart = getCart();
  const item = cart.find((i) => i.productId === productId);
  if (item) {
    item.quantity = Math.max(1, parseInt(quantity) || 1);
    saveCart(cart);
  }
}

function getCartTotal() {
  const cart = getCart();
  return cart.reduce((sum, item) => {
    const p = getProductById(item.productId);
    return sum + (p ? p.price * item.quantity : 0);
  }, 0);
}

function getCartCount() {
  return getCart().length;
}

function clearCart() {
  localStorage.removeItem("LamiPak_cart");
  updateCartBadge();
}

function updateCartBadge() {
  const badges = document.querySelectorAll(".cart-badge-sm");
  const count = getCartCount();
  badges.forEach((b) => {
    b.textContent = count > 0 ? count : "";
    b.setAttribute("data-count", count);
  });
}

function getProductById(id) {
  return productsData.find((p) => p.id === id);
}

// ============================================
// ORDERS
// ============================================
function getOrders() {
  const o = localStorage.getItem("LamiPak_orders");
  if (!o) {
    localStorage.setItem("LamiPak_orders", JSON.stringify(sampleOrders));
    return [...sampleOrders];
  }
  return JSON.parse(o);
}

function saveOrders(orders) {
  localStorage.setItem("LamiPak_orders", JSON.stringify(orders));
}

function placeOrder(deliveryInfo) {
  const cart = getCart();
  if (cart.length === 0) return null;
  const orders = getOrders();
  const now = new Date();
  const orderId = "ORD-" + now.getFullYear() + String(now.getMonth() + 1).padStart(2, "0") + String(now.getDate()).padStart(2, "0") + String(orders.length + 1).padStart(2, "0");
  const items = cart.map((ci) => {
    const p = getProductById(ci.productId);
    return { productId: ci.productId, quantity: ci.quantity, price: p.price };
  });
  const total = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const order = {
    id: orderId,
    date: now.toISOString().split("T")[0],
    items,
    status: "pending",
    delivery: deliveryInfo,
    total,
  };
  orders.unshift(order);
  saveOrders(orders);
  clearCart();
  return order;
}

function getOrderById(id) {
  return getOrders().find((o) => o.id === id);
}

// ============================================
// ARTWORKS
// ============================================
function getArtworks() {
  try {
    const s = JSON.parse(localStorage.getItem("LamiPak_artworks"));
    if (s && s.length) return s;
  } catch {}
  localStorage.setItem("LamiPak_artworks", JSON.stringify(sampleArtworks));
  return sampleArtworks;
}
function saveArtworks(artworks) {
  localStorage.setItem("LamiPak_artworks", JSON.stringify(artworks));
}
function addArtwork(artwork) {
  const artworks = getArtworks();
  artwork.id = artworks.length ? Math.max(...artworks.map((a) => a.id)) + 1 : 1;
  artwork.uploadDate = new Date().toISOString().slice(0, 10);
  artwork.status = "pending";
  artworks.unshift(artwork);
  saveArtworks(artworks);
  return artwork;
}
function deleteArtwork(id) {
  let artworks = getArtworks();
  artworks = artworks.filter((a) => a.id !== id);
  saveArtworks(artworks);
}
function getApprovedArtworks() {
  return getArtworks().filter((a) => a.status === "approved");
}

// ============================================
// TOAST
// ============================================
function showToast(title, msg) {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `
    <div>
      <div class="toast-title">${title}</div>
      <div class="toast-msg">${msg || ""}</div>
    </div>
    <button class="toast-close" onclick="this.parentElement.classList.add('toast-out');setTimeout(()=>this.parentElement.remove(),200)">&times;</button>
  `;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add("toast-out");
    setTimeout(() => toast.remove(), 200);
  }, 3000);
}

// ============================================
// RENDER HEADER
// ============================================
function renderHeader(activePage) {
  const user = getUser();
  const initials = user
    ? user.name
        .split(" ")
        .map((w) => w[0])
        .join("")
    : "U";
  const cartCount = getCartCount();
  const header = document.getElementById("app-header");
  if (!header) return;
  header.innerHTML = `
    <div class="top-bar">
      <div class="top-bar-brand">
        <div class="logo">LP</div>
        <span>LamiPak</span>
      </div>
      <nav class="top-bar-nav">
        <a href="home.html" class="${activePage === "home" ? "active" : ""}">Dashboard</a>
        <a href="products.html" class="${activePage === "products" ? "active" : ""}">Products</a>
        <a href="artworks.html" class="${activePage === "artworks" ? "active" : ""}">My Artworks</a>
        <a href="orders.html" class="${activePage === "orders" ? "active" : ""}">Orders</a>
        <a href="contact.html" class="${activePage === "contact" ? "active" : ""}">Contact</a>
      </nav>
      <div class="top-bar-actions">
        <a href="cart.html" class="cart-link">
          <span>&#128722;</span> Cart
          <span class="cart-badge-sm" data-count="${cartCount}">${cartCount > 0 ? cartCount : ""}</span>
        </a>
        <div class="user-btn" onclick="toggleUserDropdown(event)">
          <div class="avatar">${initials}</div>
          <span>${user ? user.name.split(" ")[0] : "User"}</span>
          <span style="font-size:10px;margin-left:2px">&#9660;</span>
          <div class="user-dropdown" id="user-dropdown">
            <a href="home.html">My Dashboard</a>
            <a href="orders.html">My Orders</a>
            <div class="divider"></div>
            <a href="#" onclick="logout();return false;">Sign Out</a>
          </div>
        </div>
      </div>
    </div>
  `;
}

function toggleUserDropdown(e) {
  e.stopPropagation();
  const dd = document.getElementById("user-dropdown");
  if (dd) dd.classList.toggle("show");
}

document.addEventListener("click", function () {
  const dd = document.getElementById("user-dropdown");
  if (dd) dd.classList.remove("show");
});

// ============================================
// RENDER FOOTER
// ============================================
function renderFooter() {
  const footer = document.getElementById("app-footer");
  if (!footer) return;
  footer.innerHTML = `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-inner">
          <span>&copy; ${new Date().getFullYear()} LamiPak Industries LLC. All rights reserved.</span>
          <div class="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="contact.html">Contact Us</a>
          </div>
        </div>
      </div>
    </footer>
  `;
}

// ============================================
// UTILITIES
// ============================================
function formatPrice(amount) {
  return "$" + Number(amount).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function formatDate(dateStr) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

function capitalizeFirst(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// ============================================
// INIT COMMON
// ============================================
function initCommon(activePage) {
  if (!requireAuth()) return false;
  renderHeader(activePage);
  renderFooter();
  updateCartBadge();
  return true;
}
