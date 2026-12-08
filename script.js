/* MyStore - demo shop (no backend). Cart, orders and sign-in are kept in localStorage. */

const products = [
  { id: 1, c: "Computers & Office", name: "HP Wireless Mouse", price: 499, img: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQ0RVgJq9cN34vPBa7JOEMbjC3jVzWCmrvq83wX_T0uMp_GJOgGp3Wu1WFRhSnAfziOVkz2aLsJH7pHWnQ69g2H3a99f8TM1Nc0GVYq9hzv" },
  { id: 2, c: "Computers & Office", name: "Protonics Keyboard", price: 999, img: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRBpiaLAUth4pTr9WM-BHFT1y7KwDIrC7muZGtC7OmVCrHMyvPTaNTa_VbXO2U1oPBSEY7LfhnuLfRbmCSq7A_OmPD4lJ7iN4O_Mpgvj6HnOUEaqz3xd5MHYA" },
  { id: 3, c: "Computers & Office", name: "Laptop Bag", price: 1299, img: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRv2boiyKfQTXhuP6HSddF5TzM8HBoZAkACwAJb-9GpaOwVO4m5nvHG85WOLLpyEAQRZPgM0cx3rabGW9MwJzhppUzcaSrwf5DJ4SZmY-qIBM8KX7eZXYzNBw" },
  { id: 4, c: "Audio", name: "Boat Headphones", price: 799, img: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSH3kRfufYJ9s07_EOi_37KwktkK35Vyr_MKLbTP9lmXGdhQOOWjbKR5Mixe_hqZketCVj9EKLKViRGWF6d2x8CceieL63giZe5cWjX6AZH" },
  { id: 5, c: "Mobile", name: "Samsung Smart Watch", price: 1999, img: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSOFCXqswJ924uAvBHu39zsspO4eFvu8bU13xdNuPGHongosb9p40moW2D8BVQ-FrpmsFSl3g6IqNwGg9rx2pQOhV4pCxjNyZp_iO-VSwyujjI-yysTzjd3JMI" },
  { id: 6, c: "Mobile", name: "USB Cable", price: 199, img: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSQHObhpK4zmkIgSkgoriLE6YhbHczCWi9cRD5EZprb803yIFxxjS_HQbwQ7OBiIzt4E0mCXpcA29vNF7hPHEfmLUKg93DFVhMzVdF8doQ" },
  { id: 7, c: "Mobile", name: "Xiaomi Power Bank", price: 1499, img: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcS4YhFnBsEHk3XSr4viAZkx2d5fdqtZp0H9_l-bVDtnjl9vav4G4F1LWxf-uTov2PcqcmBB8pxYlrVYZ7G8UGQAgvOllXwJc0snS1UURHo0" },
  { id: 8, c: "Audio", name: "JBL Speaker", price: 999, img: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQnvn-F0UvWk0kJoMC6VDlRvjYuHzOCoh5vIYEMcuTg2Ppu7xo3EZ_BEOA5A4rVM8dh4fKBECH9Bnjfm5Q8HohcURwHgtsh2SOJgcaA8o4LUU4X7XDZfu5h" },
  { id: 9, c: "Mobile", name: "Phone Stand", price: 299, img: "https://m.media-amazon.com/images/I/71xBsn0mX5L.jpg" },
  { id: 10, c: "Computers & Office", name: "LG MyView", price: 5999, img: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTxnvu0C6lCLP8YvWI4DKptVJ94_nvbdTiRlvYeq8TYgUKipmKlIZHz3P7iqiHINO-5EHpzD8neaAeeRCr5C-xUwl3iPzb5Sttvb0KlvkJj" },
  { id: 11, c: "Computers & Office", name: "Printer", price: 3999, img: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRtchNaWp74hREUD3DrkZ4wRDtE1LIGGnQC6OMdQEBb66f0jokzZUWMMDDzywfZDXrb0g9s92ogbKJD4DeS8qQ9asZh2TKk9XqWgwSc5s_qE01kbO1Xajv3Tw" },
  { id: 12, c: "Computers & Office", name: "Desk Lamp", price: 499, img: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSmhrOoFck1lba6J6IFoHbcqpZRbOhCPmYeNprLFxnMTuyV9rhUyfmxr4pDxtcSGxxYJ66Nc3MeCO2AAs9Tkbss6QqHCxfWWNV_53HkZuQh" },
  { id: 13, c: "Computers & Office", name: "Router", price: 1299, img: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSlPFLQ26UcU4X9r3ZXlhHL-fhOlHLcO7c4VaHYSHDKntJ70WayHP_F-2Gm1z1Veqm5zDfUxtLBpKMghTJA-Qp9JtTUzDJovMfKsFmC9inf" },
  { id: 14, c: "Storage", name: "SSD 1TB", price: 5999, img: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRkWxsmQqYXdKxfRr09swuVnK1HsEdaV0Ouv68YophLtt_93U_ualW4_DVEs7Eaz_U5sOWmiozpgcbntXFX10IdiGMvCsTVGeh-7p8GNUcgQ15Ds_HjOT5DY8o" },
  { id: 15, c: "Storage", name: "External HDD", price: 4499, img: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTAa5szYafkMBprCLCPc2QVQmGXPjMvY608XTV31NTWjdxPU78L7jnMKyA3x_vqBdmAcz5jMM4-SGwl9jcnqo6XNbirJLJPq-aSEO2Nre4" },
  { id: 16, c: "Computers & Office", name: "Gaming Chair", price: 8999, img: "https://m.media-amazon.com/images/I/71oCOhrfjHL.jpg" },
  { id: 17, c: "Computers & Office", name: "Webcam", price: 999, img: "https://m.media-amazon.com/images/I/61-K2lXmHQL.jpg" },
  { id: 18, c: "Audio", name: "Microphone", price: 1599, img: "https://m.media-amazon.com/images/I/611y6tVIwYL.jpg" },
  { id: 19, c: "Computers & Office", name: "Laptop Cooling Pad", price: 799, img: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcR5HyegvJ_GVVl3zEJzi0CthOtTAsE8mTz9jfyd4TghTVNNIs-XspPIjeYhhGqbwKl-kxs75TOuyVz_T2ABEh7MG1RNdpiqlaqV76LRu-FBK7dSsBZGV40v" },
  { id: 20, c: "Computers & Office", name: "HDMI Cable", price: 399, img: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSnASnk9ufkhwOtPn9JBFy5lezSJ8J9N5-GmOTESomAcGK335NvyM60FDzavKwbqAyVqWH6hUmFNH13aS3KztNgr3vM1IjmtuWdh6yt_mxdkls6FThnGr67-g" },
  { id: 21, c: "Computers & Office", name: "Stylus Pen", price: 699, img: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSsq7NVNEB-VsXL3rWtaftYamudsVVmM9IBPNtnT1QVyQSog11UFXAlvhZ2fI-0aALhsIJe3ubQmij2I_JwsL26V1C2fmvry6zTMsE1NMHf4e18EKMcCG3E" },
  { id: 22, c: "Computers & Office", name: "Tablet Case", price: 599, img: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTXXEr5dizp27X5OdIWLpcRYtq7D0uCpbgPS4JMyEmGQCBAXs4EdFj9l3CgMMExD2rcqbHOrCBLRDdx3hRusaIx5z7RVQuATHVmfLQsJV0JXKbsdeiX42qk" },
  { id: 23, c: "Mobile", name: "VR Headset", price: 2999, img: "https://images.meesho.com/images/products/433539388/ac53h_512.webp" },
  { id: 24, c: "Photo & Video", name: "Drone", price: 12999, img: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQrEZ34YK2TGrNDxA5JSQ4sKFkrQ8Hc8kX1SQUrs59VZYIgZgehH5p3dVqg0n8dvxyYSerJTa6Rac2g93SJbItRrF4k_FVyjHyMN3zPqqMGzkr63Nx6UvLskA" },
  { id: 25, c: "Photo & Video", name: "Camera Lens", price: 4999, img: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQomSRl-l0t4tu-1HrUgDF4KUHonGt8HDYWvCxbbckWsUPKLbPnfvR6Cxho6RtJqTANMTmbOxTlFxHmggFOedEz3FtkBQgM5Ao_APIEjkv5aGvzDhE72qpicQ" },
  { id: 26, c: "Photo & Video", name: "Tripod", price: 899, img: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcT5WNTAuNrwm14hLJvDzJcwjZnbdtfuKOv1RYwawrzbWkI29aP1RFda89_Rt8fStClta8b5XBvP1rGq1Wt632zA3cyUEP6zt1P4j9dVrjFIpTEk8x1PxHwJFw" },
  { id: 27, c: "Storage", name: "Flash Drive", price: 299, img: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRiOuKc4EsxygZwAiY7vGc0qynWfreYvnyw8YDzs8f_ChEmZ6BiMYku4ZJjRJxEGFjYLRgBSDp2Pl-Royd8C9Rh1A6Ws6rn8e32JjCKCaWFBr1nzWqkqw9qXA" },
  { id: 28, c: "Computers & Office", name: "Graphic Tablet", price: 3499, img: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQbp_Mk4wdJwSG9M9ja4AFE9L4obXLjH5hvkvYmo_wwoSamNwxq8CJz8Hzi_zaLwL6wtmPLoW2BAFGvtlGGIlWl8WKpYFzPgTmoW30gcedw-mTaunWd43b25C0" },
  { id: 29, c: "Photo & Video", name: "Projector", price: 9999, img: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTHD0vJTvgVIaCjZiKQH7oiemzb_4mWekNXCE8dZNy998tZH73EpVyQwWdzJ1vT8e40FrGR7J_yMUIYAEo99FB03LGxyVJiJisuo6hqqZvHu2LWNiLGALTyEw" },
  { id: 30, c: "Audio", name: "Airpods", price: 10999, img: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQjmwg02yrqfEy-icHPdjTHVWeWyfzAr5TULaOJa39mC33eBMYebyafYykWsrnhPxftcf0UeG6D22S8l98UllCMoNXH9hMb083voBpyh6Q" }
];

/* ---------- Helpers ---------- */
const KEYS = { cart: "mystore_cart", orders: "mystore_orders", user: "mystore_user" };
const $ = (id) => document.getElementById(id);
const money = (n) => "₹" + n.toLocaleString("en-IN");

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}
function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    /* storage unavailable: the app still works for this session */
  }
}
function findProduct(id) {
  return products.find((p) => p.id === id);
}
function placeholderFor(name) {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300">' +
    '<rect width="100%" height="100%" fill="#eef0fb"/>' +
    '<text x="50%" y="54%" font-size="110" font-family="Arial" font-weight="700" ' +
    'fill="#a5acd8" text-anchor="middle">' + name.charAt(0).toUpperCase() + "</text></svg>";
  return "data:image/svg+xml," + encodeURIComponent(svg);
}
function makeImg(p) {
  /* Try your own file first (images/<id>.jpg), then the original web link, then a placeholder. */
  const sources = [`images/${p.id}.jpg`, p.img, placeholderFor(p.name)];
  let tries = 0;
  const img = document.createElement("img");
  img.alt = p.name;
  img.loading = "lazy";
  img.referrerPolicy = "no-referrer";
  img.onerror = () => {
    tries += 1;
    if (tries < sources.length) img.src = sources[tries];
    else img.onerror = null;
  };
  img.src = sources[0];
  return img;
}

/* ---------- State ---------- */
let cart = (load(KEYS.cart, []) || [])
  .filter((i) => i && findProduct(i.id) && Number.isInteger(i.qty) && i.qty > 0);
let orders = Array.isArray(load(KEYS.orders, [])) ? load(KEYS.orders, []) : [];
let signedInUser = load(KEYS.user, null);
const filters = { query: "", category: "All", sort: "featured" };

/* ---------- Toast ---------- */
let toastTimer;
function showResponse(msg) {
  const el = $("response-message");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
}

/* ---------- Product list ---------- */
function visibleProducts() {
  const q = filters.query.trim().toLowerCase();
  let list = products.filter(
    (p) =>
      (filters.category === "All" || p.c === filters.category) &&
      (!q || p.name.toLowerCase().includes(q) || p.c.toLowerCase().includes(q))
  );
  if (filters.sort === "low") list = [...list].sort((a, b) => a.price - b.price);
  else if (filters.sort === "high") list = [...list].sort((a, b) => b.price - a.price);
  else if (filters.sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  return list;
}

function renderProducts() {
  const grid = $("product-list");
  const list = visibleProducts();
  grid.innerHTML = "";

  list.forEach((p) => {
    const card = document.createElement("article");
    card.className = "product";

    const wrap = document.createElement("div");
    wrap.className = "img-wrap";
    wrap.appendChild(makeImg(p));

    const info = document.createElement("div");
    info.className = "info";
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = p.c;
    const title = document.createElement("h3");
    title.textContent = p.name;
    const price = document.createElement("p");
    price.className = "price";
    price.textContent = money(p.price);
    const actions = document.createElement("div");
    actions.className = "actions";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn";
    btn.textContent = "Add to Cart";
    btn.addEventListener("click", () => addToCart(p.id));
    const buy = document.createElement("button");
    buy.type = "button";
    buy.className = "btn btn-buy";
    buy.textContent = "Buy Now";
    buy.addEventListener("click", () => openBuyNow(p.id));
    actions.append(btn, buy);

    info.append(tag, title, price, actions);
    card.append(wrap, info);
    grid.appendChild(card);
  });

  if (!list.length) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "No products match your search.";
    grid.appendChild(empty);
  }
  $("result-info").textContent = `Showing ${list.length} of ${products.length} products`;
}

function renderChips() {
  const wrap = $("category-chips");
  const cats = ["All", ...new Set(products.map((p) => p.c))];
  wrap.innerHTML = "";
  cats.forEach((c) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip" + (c === filters.category ? " active" : "");
    b.textContent = c;
    b.addEventListener("click", () => {
      filters.category = c;
      renderChips();
      renderProducts();
    });
    wrap.appendChild(b);
  });
}

/* ---------- Cart ---------- */
function addToCart(id) {
  const p = findProduct(id);
  if (!p) return;
  const line = cart.find((i) => i.id === id);
  if (line) line.qty += 1;
  else cart.push({ id, qty: 1 });
  updateCart();
  showResponse(`${p.name} added to cart`);
}

function changeQty(id, delta) {
  const line = cart.find((i) => i.id === id);
  if (!line) return;
  line.qty += delta;
  if (line.qty <= 0) cart = cart.filter((i) => i.id !== id);
  updateCart();
}

function removeItem(id) {
  const p = findProduct(id);
  cart = cart.filter((i) => i.id !== id);
  updateCart();
  if (p) showResponse(`${p.name} removed`);
}

function cartTotal() {
  return cart.reduce((sum, i) => sum + findProduct(i.id).price * i.qty, 0);
}

function updateCart() {
  const list = $("cart-items");
  list.innerHTML = "";

  if (!cart.length) {
    const li = document.createElement("li");
    li.className = "empty-msg";
    li.textContent = "Your cart is empty.";
    list.appendChild(li);
  }

  cart.forEach((item) => {
    const p = findProduct(item.id);
    const li = document.createElement("li");
    const row = document.createElement("div");
    row.className = "cart-row";

    const meta = document.createElement("div");
    meta.className = "meta";
    const name = document.createElement("strong");
    name.textContent = p.name;
    const price = document.createElement("span");
    price.textContent = `${money(p.price)} each`;

    const qty = document.createElement("div");
    qty.className = "qty";
    const minus = document.createElement("button");
    minus.type = "button";
    minus.textContent = "−";
    minus.setAttribute("aria-label", `Decrease quantity of ${p.name}`);
    minus.addEventListener("click", () => changeQty(p.id, -1));
    const count = document.createElement("span");
    count.textContent = item.qty;
    const plus = document.createElement("button");
    plus.type = "button";
    plus.textContent = "+";
    plus.setAttribute("aria-label", `Increase quantity of ${p.name}`);
    plus.addEventListener("click", () => changeQty(p.id, 1));
    qty.append(minus, count, plus);

    meta.append(name, price, qty);

    const del = document.createElement("button");
    del.type = "button";
    del.className = "remove-btn";
    del.innerHTML = "&times;";
    del.setAttribute("aria-label", `Remove ${p.name}`);
    del.addEventListener("click", () => removeItem(p.id));

    row.append(makeImg(p), meta, del);
    li.appendChild(row);
    list.appendChild(li);
  });

  $("cart-count").textContent = cart.reduce((n, i) => n + i.qty, 0);
  $("cart-total").textContent = cartTotal().toLocaleString("en-IN");
  save(KEYS.cart, cart);
}

function recordOrder(lines) {
  orders.unshift({
    id: Date.now(),
    date: new Date().toLocaleString("en-IN"),
    total: lines.reduce((sum, i) => sum + findProduct(i.id).price * i.qty, 0),
    items: lines.map((i) => {
      const p = findProduct(i.id);
      return { name: p.name, price: p.price, qty: i.qty };
    }),
  });
  save(KEYS.orders, orders);
}

/* ---------- Buy now (skips the cart) ---------- */
let buyNowId = null;
function openBuyNow(id) {
  const p = findProduct(id);
  if (!p) return;
  buyNowId = id;
  $("buy-name").textContent = p.name;
  $("buy-price").textContent = money(p.price);
  const holder = $("buy-img");
  holder.innerHTML = "";
  holder.appendChild(makeImg(p));
  $("buy-modal").classList.add("open");
  $("buy-confirm").focus();
}
function closeBuyNow() {
  buyNowId = null;
  $("buy-modal").classList.remove("open");
}
function confirmBuyNow() {
  const p = findProduct(buyNowId);
  if (!p) return;
  recordOrder([{ id: p.id, qty: 1 }]);
  closeBuyNow();
  showResponse(`Order placed for ${p.name}. Thank you!`);
}

function checkout() {
  if (!cart.length) {
    showResponse("Your cart is empty");
    return;
  }
  recordOrder(cart);
  cart = [];
  updateCart();
  closePanels();
  showResponse("Order placed. Thank you!");
}

/* ---------- Orders ---------- */
function renderOrders() {
  const list = $("order-items");
  list.innerHTML = "";
  if (!orders.length) {
    const li = document.createElement("li");
    li.className = "empty-msg";
    li.textContent = "No orders yet.";
    list.appendChild(li);
    return;
  }
  orders.forEach((o, idx) => {
    const li = document.createElement("li");
    li.className = "order-card";
    const title = document.createElement("strong");
    title.textContent = `Order #${orders.length - idx} - ${money(o.total)}`;
    const date = document.createElement("small");
    date.textContent = o.date;
    const ul = document.createElement("ul");
    o.items.forEach((it) => {
      const row = document.createElement("li");
      row.textContent = `${it.name} x ${it.qty}`;
      ul.appendChild(row);
    });
    li.append(title, date, ul);
    list.appendChild(li);
  });
}

/* ---------- Panels ---------- */
function closePanels() {
  $("cart-panel").classList.remove("active");
  $("orders-panel").classList.remove("active");
  $("overlay").classList.remove("active");
}
function openPanel(id) {
  closePanels();
  $(id).classList.add("active");
  $("overlay").classList.add("active");
}

/* ---------- Sign in ---------- */
function renderUser() {
  const signedIn = !!signedInUser;
  $("signin-link").hidden = signedIn;
  $("user-display").hidden = !signedIn;
  $("signout-link").hidden = !signedIn;
  $("user-display").textContent = signedIn ? `Hello, ${signedInUser}` : "";
}
function openSignin() {
  $("signin-modal").classList.add("open");
  $("username").focus();
}
function closeSignin() {
  $("signin-modal").classList.remove("open");
  $("signin-form").reset();
}

/* ---------- Events ---------- */
$("search-form").addEventListener("submit", (e) => {
  e.preventDefault();
  filters.query = $("searchInput").value;
  renderProducts();
});
$("searchInput").addEventListener("input", (e) => {
  filters.query = e.target.value;
  renderProducts();
});
$("sort-select").addEventListener("change", (e) => {
  filters.sort = e.target.value;
  renderProducts();
});

$("cart-link").addEventListener("click", () => openPanel("cart-panel"));
$("orders-link").addEventListener("click", () => {
  renderOrders();
  openPanel("orders-panel");
});
$("overlay").addEventListener("click", closePanels);
document.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", closePanels));
$("checkout-btn").addEventListener("click", checkout);
$("clear-cart").addEventListener("click", () => {
  if (!cart.length) return;
  cart = [];
  updateCart();
  showResponse("Cart cleared");
});

$("buy-cancel").addEventListener("click", closeBuyNow);
$("buy-confirm").addEventListener("click", confirmBuyNow);
$("buy-modal").addEventListener("click", (e) => {
  if (e.target === $("buy-modal")) closeBuyNow();
});

$("signin-link").addEventListener("click", openSignin);
$("signin-cancel").addEventListener("click", closeSignin);
$("signin-modal").addEventListener("click", (e) => {
  if (e.target === $("signin-modal")) closeSignin();
});
$("signin-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const u = $("username").value.trim();
  const p = $("password").value.trim();
  if (!u || !p) {
    showResponse("Enter username and password");
    return;
  }
  signedInUser = u;
  save(KEYS.user, u);
  closeSignin();
  renderUser();
  showResponse(`Signed in as ${u}`);
});
$("signout-link").addEventListener("click", () => {
  signedInUser = null;
  try {
    localStorage.removeItem(KEYS.user);
  } catch (e) {}
  renderUser();
  showResponse("Signed out");
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closePanels();
    closeSignin();
    closeBuyNow();
  }
});

/* ---------- Init ---------- */
renderChips();
renderProducts();
updateCart();
renderUser();
