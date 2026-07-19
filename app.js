import { icons, featureBg, categories, products, testimonials } from "./data.js";

/* ---------------- STATE ---------------- */
let cart = []; // {id, qty}
let account = {loggedIn:false, name:""};

/* ---------------- NAV / ROUTING ---------------- */
function goPage(page){
  document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
  document.getElementById("page-"+page).classList.add("active");
  document.querySelectorAll(".nav-links button[data-page]").forEach(b=>{
    b.classList.toggle("active", b.dataset.page===page);
  });
  document.getElementById("navLinks").classList.remove("open");
  window.scrollTo({top:0, behavior:"smooth"});
}
document.querySelectorAll("[data-page]").forEach(el=>{
  el.addEventListener("click", ()=>goPage(el.dataset.page));
});
document.getElementById("navToggle").addEventListener("click", ()=>{
  document.getElementById("navLinks").classList.toggle("open");
});

/* ---------------- RENDER: featured products on home ---------------- */
const featuredIds = ["placard","yard","banner","stake"];
const featureGrid = document.getElementById("featureGrid");
featuredIds.forEach(id=>{
  const c = categories.find(c=>c.id===id);
  const block = document.createElement("button");
  block.className = "feature-block";
  block.innerHTML = `
    <div class="bg" style="background-image:${featureBg[id]};"></div>
    <div class="tint"></div>
    <div class="label-text">${c.name}</div>
  `;
  block.addEventListener("click", ()=>{ goPage("products"); selectCategory(id); });
  featureGrid.appendChild(block);
});

/* ---------------- RENDER PRODUCTS PAGE ---------------- */
const prodTabs = document.getElementById("prodTabs");
const prodPanels = document.getElementById("prodPanels");

categories.forEach((c,i)=>{
  const tab = document.createElement("button");
  tab.className = "tab-btn" + (i===0?" active":"");
  tab.textContent = c.name;
  tab.dataset.cat = c.id;
  tab.addEventListener("click", ()=>selectCategory(c.id));
  prodTabs.appendChild(tab);

  const panel = document.createElement("div");
  panel.className = "cat-panel" + (i===0?" active":"");
  panel.id = "panel-"+c.id;
  const list = products.filter(p=>p.cat===c.id);
  panel.innerHTML = `
    <div class="cat-intro">
      ${icons[c.id]}
      <p>${c.desc}</p>
    </div>
    <div class="product-grid">
      ${list.map(p=>`
        <div class="product-card">
          <div class="product-thumb">
            ${p.image ? `<img src="${p.image}" alt="${p.name}" loading="lazy">` : icons[c.id]}
          </div>
          <div class="product-body">
            <h4>${p.name}</h4>
            <div class="product-meta">${p.meta}</div>
            <div class="product-price">$${p.price.toFixed(2)}</div>
            <button class="add-btn" data-id="${p.id}">Add to Cart</button>
          </div>
        </div>
      `).join("")}
    </div>
  `;
  prodPanels.appendChild(panel);
});

function selectCategory(id){
  document.querySelectorAll(".tab-btn").forEach(t=>t.classList.toggle("active", t.dataset.cat===id));
  document.querySelectorAll(".cat-panel").forEach(p=>p.classList.toggle("active", p.id==="panel-"+id));
}

prodPanels.addEventListener("click", e=>{
  if(e.target.classList.contains("add-btn")){
    addToCart(e.target.dataset.id);
    e.target.textContent = "Added ✓";
    e.target.classList.add("added");
    setTimeout(()=>{ e.target.textContent="Add to Cart"; e.target.classList.remove("added"); }, 1200);
  }
});

/* ---------------- TESTIMONIALS (full page + home preview) ---------------- */
const testiGrid = document.getElementById("testiGrid");
testimonials.forEach(t=>{
  testiGrid.appendChild(makeTestiCard(t));
});
const testiHomeGrid = document.getElementById("testiHomeGrid");
testimonials.slice(0,3).forEach(t=>{
  testiHomeGrid.appendChild(makeTestiCard(t));
});
function makeTestiCard(t){
  const el = document.createElement("div");
  el.className = "testi-card";
  el.innerHTML = `
    <div class="stars">${"★".repeat(t.stars)}${"☆".repeat(5-t.stars)}</div>
    <p class="quote">"${t.quote}"</p>
    <div class="testi-who">${t.name} — ${t.role}</div>
  `;
  return el;
}

/* ---------------- CART LOGIC ---------------- */
function addToCart(id){
  const existing = cart.find(i=>i.id===id);
  if(existing){ existing.qty += 1; } else { cart.push({id, qty:1}); }
  renderCart();
}
function changeQty(id, delta){
  const item = cart.find(i=>i.id===id);
  if(!item) return;
  item.qty += delta;
  if(item.qty <= 0){ cart = cart.filter(i=>i.id!==id); }
  renderCart();
}
function removeFromCart(id){
  cart = cart.filter(i=>i.id!==id);
  renderCart();
}
function cartTotals(){
  let count=0, subtotal=0;
  cart.forEach(i=>{
    const p = products.find(p=>p.id===i.id);
    count += i.qty;
    subtotal += p.price * i.qty;
  });
  return {count, subtotal};
}
function cartItemMarkup(i){
  const p = products.find(p=>p.id===i.id);
  return `
    <div class="cart-item" data-id="${p.id}">
      <div class="cart-item-thumb">
        ${p.image ? `<img src="${p.image}" alt="${p.name}" loading="lazy">` : icons[p.cat]}
      </div>
      <div class="cart-item-info">
        <h5>${p.name}</h5>
        <span>$${p.price.toFixed(2)} each</span>
      </div>
      <div class="qty-ctrl">
        <button data-act="dec" data-id="${p.id}">−</button>
        <span>${i.qty}</span>
        <button data-act="inc" data-id="${p.id}">+</button>
      </div>
      <button class="remove-link" data-act="rm" data-id="${p.id}">Remove</button>
    </div>
  `;
}
function renderCart(){
  const {count, subtotal} = cartTotals();
  document.getElementById("cartBadge").textContent = count;

  const emptyMarkup = `<div class="cart-empty">// Your cart is empty. Add something from Products.</div>`;
  const itemsMarkup = cart.length ? cart.map(cartItemMarkup).join("") : emptyMarkup;
  const summaryMarkup = cart.length ? `
    <div class="cart-summary-row"><span>Subtotal</span><span>$${subtotal.toFixed(2)}</span></div>
    <div class="cart-summary-row"><span>Installation / shipping</span><span>Calculated at checkout</span></div>
    <div class="cart-summary-row total"><span>Estimated total</span><span>$${subtotal.toFixed(2)}</span></div>
  ` : "";

  document.getElementById("cartListDrawer").innerHTML = itemsMarkup;
  document.getElementById("cartSummaryDrawer").innerHTML = summaryMarkup;
  document.getElementById("cartListInline").innerHTML = itemsMarkup;
  document.getElementById("cartSummaryInline").innerHTML = summaryMarkup;
}
renderCart();

document.addEventListener("click", e=>{
  const act = e.target.dataset.act;
  if(!act) return;
  const id = e.target.dataset.id;
  if(act==="inc") changeQty(id, 1);
  if(act==="dec") changeQty(id, -1);
  if(act==="rm") removeFromCart(id);
});

/* ---------------- CART DRAWER ---------------- */
const overlay = document.getElementById("overlay");
const drawer = document.getElementById("cartDrawer");
function openDrawer(){ overlay.classList.add("show"); drawer.classList.add("show"); }
function closeDrawer(){ overlay.classList.remove("show"); drawer.classList.remove("show"); }
document.getElementById("cartBtn").addEventListener("click", openDrawer);
document.getElementById("drawerClose").addEventListener("click", closeDrawer);
overlay.addEventListener("click", closeDrawer);
document.getElementById("checkoutBtn").addEventListener("click", ()=>{
  document.getElementById("checkoutNote").classList.add("show");
});

/* ---------------- ACCOUNT ---------------- */
document.querySelectorAll(".tab-btn[data-acct]").forEach(t=>{
  t.addEventListener("click", ()=>{
    document.querySelectorAll(".tab-btn[data-acct]").forEach(x=>x.classList.remove("active"));
    t.classList.add("active");
    document.querySelectorAll(".acct-view").forEach(v=>v.classList.remove("active"));
    document.getElementById(t.dataset.acct==="login" ? "acctLogin" : "acctSignup").classList.add("active");
  });
});
function showDashboard(name){
  account.loggedIn = true; account.name = name || "Customer";
  document.querySelectorAll(".acct-view").forEach(v=>v.classList.remove("active"));
  document.getElementById("acctDashboard").classList.add("active");
  document.getElementById("dashGreeting").textContent = "Welcome, " + account.name;
}
document.getElementById("loginForm").addEventListener("submit", e=>{
  e.preventDefault();
  const email = document.getElementById("lEmail").value;
  showDashboard(email.split("@")[0] || "Customer");
});
document.getElementById("signupForm").addEventListener("submit", e=>{
  e.preventDefault();
  const name = document.getElementById("sName").value;
  showDashboard(name);
});
document.getElementById("logoutBtn").addEventListener("click", ()=>{
  account = {loggedIn:false, name:""};
  document.querySelectorAll(".acct-view").forEach(v=>v.classList.remove("active"));
  document.getElementById("acctLogin").classList.add("active");
  document.querySelectorAll(".tab-btn[data-acct]").forEach(x=>x.classList.toggle("active", x.dataset.acct==="login"));
  document.getElementById("loginForm").reset();
});

/* ---------------- CONTACT FORM ---------------- */
document.getElementById("contactForm").addEventListener("submit", e=>{
  e.preventDefault();
  document.getElementById("formSuccess").classList.add("show");
  e.target.reset();
});

/* ---------------- SUBSCRIBE FORM ---------------- */
document.getElementById("subscribeForm").addEventListener("submit", e=>{
  e.preventDefault();
  document.getElementById("subSuccess").classList.add("show");
  e.target.reset();
});
