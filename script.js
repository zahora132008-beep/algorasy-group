// Replace this with the WhatsApp number in international format, without + or spaces.
const WHATSAPP_NUMBER = "201000000000";

const products = [
  {id:1,name:"The Everyday Edit",category:"Lifestyle",price:1250,tag:"CURATED PICK",description:"A considered everyday favorite. Replace this sample description with the real product details.",image:"https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=900&q=85"},
  {id:2,name:"Essential Form",category:"Essentials",price:890,tag:"NEW ARRIVAL",description:"Clean lines and thoughtful details, made to fit beautifully into your routine.",image:"https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=900&q=85"},
  {id:3,name:"Modern Classic",category:"Accessories",price:1450,tag:"BEST SELLER",description:"A timeless piece with a modern point of view. Add the actual product specifications here.",image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85"},
  {id:4,name:"Daily Ritual",category:"Lifestyle",price:720,tag:"",description:"A little detail that makes the everyday feel more special.",image:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=85"},
  {id:5,name:"The Signature",category:"Accessories",price:1690,tag:"LIMITED EDITION",description:"A standout addition to your collection. Replace with the correct materials and dimensions.",image:"https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=85"},
  {id:6,name:"Simple Pleasures",category:"Essentials",price:540,tag:"",description:"Thoughtfully selected essentials for a more considered everyday.",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85"}
];

let activeCategory = "All";
let selectedProduct = null;
const grid = document.getElementById("productGrid");
const search = document.getElementById("search");
const money = value => `${value.toLocaleString("en-US")} EGP`;

function renderProducts(){
  const term = search.value.trim().toLowerCase();
  const filtered = products.filter(p => (activeCategory==="All" || p.category===activeCategory) && (p.name.toLowerCase().includes(term) || p.description.toLowerCase().includes(term)));
  grid.innerHTML = filtered.length ? filtered.map(p => `
    <article class="product-card" data-id="${p.id}" tabindex="0" aria-label="View ${p.name}">
      <div class="product-photo"><img src="${p.image}" alt="${p.name}" loading="lazy">${p.tag?`<span class="product-tag">${p.tag}</span>`:""}</div>
      <div class="product-meta"><div><div class="product-name">${p.name}</div><div class="product-category">${p.category}</div></div><div class="product-price">${money(p.price)}</div></div>
    </article>`).join("") : `<div class="empty">No products found. Try another search.</div>`;
  grid.querySelectorAll(".product-card").forEach(card=>{
    const open=()=>showProduct(Number(card.dataset.id));
    card.addEventListener("click",open);
    card.addEventListener("keydown",e=>{if(e.key==="Enter")open()});
  });
}
function orderLink(product,qty=1){
  const message=`Hello Algorasy Group! I'd like to order:\nProduct: ${product.name}\nPrice: ${money(product.price)}\nQuantity: ${qty}\nPlease share the next steps.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
function showProduct(id){
  selectedProduct=products.find(p=>p.id===id);
  document.getElementById("modalImage").src=selectedProduct.image;
  document.getElementById("modalImage").alt=selectedProduct.name;
  document.getElementById("modalCategory").textContent=selectedProduct.category;
  document.getElementById("modalTitle").textContent=selectedProduct.name;
  document.getElementById("modalPrice").textContent=money(selectedProduct.price);
  document.getElementById("modalDescription").textContent=selectedProduct.description;
  document.getElementById("quantity").value=1;
  document.getElementById("modalOrder").href=orderLink(selectedProduct,1);
  document.getElementById("modalBackdrop").classList.add("open");
  document.getElementById("modalBackdrop").setAttribute("aria-hidden","false");
}
document.getElementById("quantity").addEventListener("input",e=>{
  if(selectedProduct) document.getElementById("modalOrder").href=orderLink(selectedProduct,Math.max(1,Number(e.target.value)||1));
});
document.getElementById("modalClose").addEventListener("click",closeModal);
document.getElementById("modalBackdrop").addEventListener("click",e=>{if(e.target.id==="modalBackdrop")closeModal()});
function closeModal(){document.getElementById("modalBackdrop").classList.remove("open");document.getElementById("modalBackdrop").setAttribute("aria-hidden","true")}
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));
  btn.classList.add("active");activeCategory=btn.dataset.category;renderProducts();
}));
search.addEventListener("input",renderProducts);
document.getElementById("contactWhatsapp").href=`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Algorasy Group! I'd like to know more about your collection.")}`;
document.querySelector(".menu-toggle").addEventListener("click",()=>document.querySelector(".nav").classList.toggle("mobile-open"));
document.querySelectorAll(".nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".nav").classList.remove("mobile-open")));
renderProducts();
