/* ============================================================
   ALGORASY GROUP — store logic (v2: separate pages)
   Change the WhatsApp number below: international format, no + and no spaces.
   ============================================================ */
const WHATSAPP_NUMBER = "201000000000";

const products = [
  {id:1,keywords:"vase flowers home decor lifestyle everyday",name:"The Everyday Edit",category:"Lifestyle",price:1250,tag:"CURATED PICK",
   description:"A considered everyday favourite — soft, warm and made to be used daily. Chosen for how it feels in the hand, not just how it looks on a shelf.",
   specs:["Everyday use","Natural finish","Made in small batches"],
   image:"https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=900&q=85"},
  {id:2,keywords:"bag tote carry essentials",name:"Essential Form",category:"Essentials",price:890,tag:"NEW ARRIVAL",
   description:"Clean lines and thoughtful details, made to fit beautifully into your routine. Light enough to carry, solid enough to keep.",
   specs:["Lightweight","Matte finish","Everyday carry"],
   image:"https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=900&q=85"},
  {id:3,keywords:"watch timepiece wrist accessories classic",name:"Modern Classic",category:"Accessories",price:1450,tag:"BEST SELLER",
   description:"A timeless piece with a modern point of view. Quiet enough for every day, distinctive enough to be noticed.",
   specs:["Classic proportions","Durable build","Gift boxed"],
   image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85"},
  {id:4,keywords:"bottle flask drink lifestyle",name:"Daily Ritual",category:"Lifestyle",price:720,tag:"",
   description:"A little detail that makes the everyday feel more special. Designed to sit out on the counter, not hidden in a cupboard.",
   specs:["Daily use","Easy to clean","Compact"],
   image:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=85"},
  {id:5,keywords:"watch leather timepiece signature accessories",name:"The Signature",category:"Accessories",price:1690,tag:"LIMITED EDITION",
   description:"A standout addition to your collection, finished by hand. Made in a short run, so each piece stays a little rare.",
   specs:["Limited run","Hand finished","Gift boxed"],
   image:"https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=85"},
  {id:6,keywords:"shoes sneakers sport essentials",name:"Simple Pleasures",category:"Essentials",price:540,tag:"",
   description:"Thoughtfully selected essentials for a more considered everyday. The kind of piece you reach for without thinking.",
   specs:["Everyday use","Soft touch","Easy care"],
   image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85"}
];

const money = v => Number(v).toLocaleString("en-US") + " EGP";
const waLink = text => "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
const getProduct = id => products.find(p => p.id === Number(id)) || null;
const productHref = p => "product.html?id=" + p.id;
const qs = name => new URLSearchParams(location.search).get(name);

/* ---------------- page transition ---------------- */
(function () {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const veil = document.getElementById("veil");
  const countEl = document.getElementById("veilCount");
  const barEl = document.getElementById("veilBar");

  function finish() {
    document.body.classList.remove("is-loading");
    if (veil) { veil.classList.add("is-done"); setTimeout(() => { veil.style.display = "none"; }, 900); }
  }

  function open() {
    if (!veil || reduce) return finish();
    setTimeout(() => { if (document.body.classList.contains("is-loading")) finish(); }, 1600);
    const visited = sessionStorage.getItem("ag-seen") === "1";
    const dur = visited ? 280 : 700;
    const t0 = performance.now();
    (function tick(now) {
      const p = Math.min(1, (now - t0) / dur);
      if (countEl) countEl.textContent = String(Math.round(p * 100)).padStart(3, "0");
      if (barEl) barEl.style.transform = "scaleX(" + p + ")";
      if (p < 1) requestAnimationFrame(tick);
      else {
        veil.classList.add("is-out");
        sessionStorage.setItem("ag-seen", "1");
        setTimeout(finish, 760);
      }
    })(t0);
  }

  function leave(href) {
    if (!veil || reduce) { location.href = href; return; }
    veil.style.display = "grid";
    veil.classList.remove("is-done", "is-out", "is-in");
    veil.classList.add("is-prep");
    void veil.offsetHeight;
    veil.classList.remove("is-prep");
    veil.classList.add("is-in");
    if (countEl) countEl.textContent = "000";
    document.body.classList.add("is-loading");
    setTimeout(() => { location.href = href; }, 540);
  }

  document.addEventListener("click", function (e) {
    const a = e.target.closest("a");
    if (!a) return;
    const href = a.getAttribute("href");
    if (!href || a.target === "_blank" || a.hasAttribute("download")) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (/^(https?:|mailto:|tel:|#)/.test(href)) {
      if (href.charAt(0) === "#") {
        const el = document.querySelector(href);
        if (el) { e.preventDefault(); el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); }
      }
      return;
    }
    e.preventDefault();
    leave(href);
  });

  addEventListener("pageshow", function (e) {
    if (e.persisted) {
      document.body.classList.remove("is-loading");
      if (veil) { veil.style.display = "none"; veil.classList.add("is-done"); }
    }
  });

  open();
})();

/* ---------------- shared UI ---------------- */
(function () {
  const head = document.querySelector(".header");
  if (head) {
    const onScroll = () => head.classList.toggle("is-stuck", scrollY > 8);
    onScroll(); addEventListener("scroll", onScroll, { passive: true });
  }

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => nav.classList.toggle("mobile-open"));
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("mobile-open")));
  }

  const io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
  }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }) : null;

  window.AG = {
    reveal(scope) {
      const els = (scope || document).querySelectorAll(".reveal:not(.is-in)");
      els.forEach(el => io ? io.observe(el) : el.classList.add("is-in"));
    },
    card(p) {
      const tag = p.tag ? `<span class="product-tag">${p.tag}</span>` : "";
      return `<a class="product-card reveal" href="${productHref(p)}" aria-label="View ${p.name}">
        <div class="product-photo"><img src="${p.image}" alt="${p.name}" loading="lazy">${tag}</div>
        <div class="product-meta">
          <div>
            <div class="product-name">${p.name}</div>
            <div class="product-category">${p.category}</div>
            <div class="product-cta">View piece <span>↗</span></div>
          </div>
          <div class="product-price">${money(p.price)}</div>
        </div>
      </a>`;
    },
    grid(el, list, msg) {
      if (!el) return;
      el.innerHTML = list.length ? list.map(window.AG.card).join("")
        : `<div class="empty-state"><b>Nothing here yet.</b><p>${msg || "Try another search, or browse the full collection."}</p><a href="shop.html">See the collection ↗</a></div>`;
      window.AG.reveal(el);
    },
    toast(msg) {
      let t = document.querySelector(".toast");
      if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
      t.textContent = msg; t.classList.add("is-on");
      clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("is-on"), 2600);
    },
    money, waLink
  };

  window.AG.reveal();

  /* safety: anything already on screen is revealed even if IO never fires */
  setTimeout(function () {
    document.querySelectorAll(".reveal:not(.is-in)").forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0) el.classList.add("is-in");
    });
  }, 900);
})();

/* ---------------- home ---------------- */
(function () {
  const el = document.getElementById("featuredGrid");
  if (el) window.AG.grid(el, products.slice(0, 3));
})();

/* ---------------- shop ---------------- */
(function () {
  const grid = document.getElementById("shopGrid");
  if (!grid) return;
  const cats = ["All"].concat([...new Set(products.map(p => p.category))]);
  let active = qs("cat") && cats.includes(qs("cat")) ? qs("cat") : "All";
  const filterWrap = document.getElementById("filters");
  const countEl = document.getElementById("shopCount");

  function draw() {
    const list = active === "All" ? products : products.filter(p => p.category === active);
    window.AG.grid(grid, list);
    if (countEl) countEl.textContent = list.length + " pieces";
  }

  if (filterWrap) {
    filterWrap.innerHTML = cats.map(c => `<button class="filter${c === active ? " active" : ""}" data-cat="${c}">${c === "All" ? "All pieces" : c}</button>`).join("");
    filterWrap.addEventListener("click", e => {
      const b = e.target.closest(".filter"); if (!b) return;
      active = b.dataset.cat;
      filterWrap.querySelectorAll(".filter").forEach(n => n.classList.toggle("active", n === b));
      draw();
    });
  }
  draw();

  const box = document.getElementById("search");
  if (box) {
    box.addEventListener("keydown", e => {
      if (e.key === "Enter") {
        e.preventDefault();
        const q = box.value.trim();
        location.href = "search.html" + (q ? "?q=" + encodeURIComponent(q) : "");
      }
    });
  }
})();

/* ---------------- search page ---------------- */
(function () {
  const grid = document.getElementById("searchGrid");
  if (!grid) return;
  const input = document.getElementById("searchInput");
  const meta = document.getElementById("resultMeta");
  const initial = qs("q") || "";
  if (input) input.value = initial;

  function draw(term) {
    term = term.trim().toLowerCase();
    if (!term) {
      if (meta) meta.textContent = "Start typing to search the collection.";
      window.AG.grid(grid, products);
      return;
    }
    const list = products.filter(p =>
      (p.name + " " + p.category + " " + p.description + " " + (p.keywords||"")).toLowerCase().includes(term));
    if (meta) meta.textContent = list.length
      ? list.length + (list.length === 1 ? " piece matches" : " pieces match") + " “" + term + "”"
      : "No pieces match “" + term + "”";
    window.AG.grid(grid, list, "Nothing matched that. Try a shorter word, or message us on WhatsApp and we'll find it for you.");
  }
  draw(initial);
  if (input) {
    let t;
    input.addEventListener("input", () => {
      clearTimeout(t);
      t = setTimeout(() => {
        draw(input.value);
        const u = new URL(location.href);
        if (input.value.trim()) u.searchParams.set("q", input.value.trim()); else u.searchParams.delete("q");
        history.replaceState(null, "", u);
      }, 150);
    });
  }
})();

/* ---------------- product page ---------------- */
(function () {
  const wrap = document.getElementById("pdp");
  if (!wrap) return;
  const p = getProduct(qs("id"));

  if (!p) {
    wrap.innerHTML = `<div class="empty-state" style="margin:40px 6.5%"><b>This piece isn't here.</b><p>The link may be old, or the piece has sold out.</p><a href="shop.html">Back to the collection ↗</a></div>`;
    return;
  }

  document.title = p.name + " — ALGORASY GROUP";
  const crumb = document.getElementById("crumbName");
  if (crumb) crumb.textContent = p.name;

  let qty = 1;
  wrap.innerHTML = `
    <div class="pdp__media">
      <img src="${p.image}" alt="${p.name}" width="900" height="900">
      ${p.tag ? `<span class="pdp__tag">${p.tag}</span>` : ""}
    </div>
    <div>
      <p class="pdp__cat">${p.category}</p>
      <h1>${p.name}</h1>
      <div class="pdp__price">${money(p.price)}</div>
      <p class="pdp__desc">${p.description}</p>
      <ul class="pdp__specs">${p.specs.map(s => `<li>${s}</li>`).join("")}</ul>
      <div class="buy">
        <div class="buy__row"><span>Quantity</span>
          <div class="stepper"><button type="button" id="minus" aria-label="Less">−</button><output id="qtyOut">1</output><button type="button" id="plus" aria-label="More">+</button></div>
        </div>
        <div class="buy__row"><span>Total</span><b id="total">${money(p.price)}</b></div>
        <a class="button button-dark" id="orderBtn" href="${waLink(orderText(p, 1))}" target="_blank" rel="noopener">Order via WhatsApp <span>↗</span></a>
        <p class="buy__note">Opens WhatsApp with your order ready to send.</p>
      </div>
    </div>`;

  function orderText(prod, q) {
    return `Hello Algorasy Group! I'd like to order:\nProduct: ${prod.name}\nPrice: ${money(prod.price)}\nQuantity: ${q}\nTotal: ${money(prod.price * q)}\nPlease share the next steps.`;
  }
  const totalEl = document.getElementById("total");
  const orderBtn = document.getElementById("orderBtn");
  const qtyOut = document.getElementById("qtyOut");

  function sync() {
    qtyOut.textContent = qty;
    totalEl.textContent = money(p.price * qty);
    orderBtn.href = waLink(orderText(p, qty));
  }
  document.getElementById("plus").addEventListener("click", () => { qty = Math.min(99, qty + 1); sync(); });
  document.getElementById("minus").addEventListener("click", () => { qty = Math.max(1, qty - 1); sync(); });

  const rel = document.getElementById("relatedGrid");
  if (rel) {
    let list = products.filter(x => x.id !== p.id && x.category === p.category);
    if (list.length < 3) list = list.concat(products.filter(x => x.id !== p.id && !list.includes(x)));
    window.AG.grid(rel, list.slice(0, 3));
  }
})();

/* ---------------- contact form ---------------- */
(function () {
  const form = document.getElementById("waForm");
  if (!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("cName").value.trim();
    const msg = document.getElementById("cMsg").value.trim();
    if (!msg) { window.AG.toast("Write your message first."); return; }
    const text = "Hello Algorasy Group!" + (name ? "\nI'm " + name + "." : "") + "\n" + msg;
    window.open(waLink(text), "_blank", "noopener");
    window.AG.toast("Opening WhatsApp with your message.");
  });
})();
