const products = [
  {name:'Margherita', cat:'pizza', tags:['tomate','vege'], img:'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=85', desc:'Tomate San Marzano, mozzarella, basilic frais.', small:9.9, large:12.9, hasSize:true},
  {name:'Regina', cat:'pizza', tags:['tomate','best'], img:'https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?auto=format&fit=crop&w=900&q=85', desc:'Jambon, champignons, mozzarella, olives.', small:11.9, large:14.9, hasSize:true},
  {name:'Diavola', cat:'pizza', tags:['tomate','spicy','best'], img:'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=900&q=85', desc:'Spianata piquante, mozzarella, piment doux.', small:12.9, large:15.9, hasSize:true},
  {name:'Tartufata', cat:'pizza', tags:['creme','best'], img:'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=900&q=85', desc:'Crème, champignons, parmesan, huile de truffe.', small:13.9, large:16.9, hasSize:true},
  {name:'Menu Solo', cat:'menu', tags:['best'], img:'https://images.unsplash.com/photo-1593504049359-74330189a345?auto=format&fit=crop&w=900&q=85', desc:'Pizza 27 cm + boisson + dessert au choix.', price:15.9, hasSize:false},
  {name:'Menu Duo', cat:'menu', tags:[], img:'https://images.unsplash.com/photo-1601924582970-9238bcb495d9?auto=format&fit=crop&w=900&q=85', desc:'2 pizzas 33 cm + 2 boissons.', price:27.9, hasSize:false},
  {name:'Tiramisu', cat:'dessert', tags:[], img:'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=900&h=620&q=90', desc:'Dessert italien maison, café et mascarpone.', price:4.9, hasSize:false, imageClass:'tiramisu-img'},
  {name:'Pepsi', cat:'drink', tags:[], img:'https://www.pngkey.com/png/detail/968-9680406_pepsi-can-png.png', desc:'Canette fraîche 33 cl.', price:2.5, hasSize:false, imageClass:'pepsi-img'}
];

let activeCategory = 'all';
let activeTags = [];
let cart = [];

const productsEl = document.getElementById('products');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const panelTotal = document.getElementById('panelTotal');
const cartItems = document.getElementById('cartItems');

function euro(n){ return n.toFixed(2).replace('.', ',') + ' €'; }
function safeId(value){ return value.toLowerCase().replace(/[^a-z0-9]+/g, '-'); }

function renderProducts(){
  const filtered = products.filter(p => {
    const catOk = activeCategory === 'all' || p.cat === activeCategory;
    const tagsOk = activeTags.every(t => p.tags.includes(t));
    return catOk && tagsOk;
  });

  productsEl.innerHTML = filtered.map((p) => {
    const productId = `size-${safeId(p.name)}`;
    const price = p.hasSize ? p.small : p.price;
    return `
      <article class="product reveal visible">
        <img class="${p.imageClass || ''}" src="${p.img}" alt="${p.name}">
        <div class="product-top">
          <h3>${p.name}</h3>
          ${p.tags.includes('best') ? '<span class="badge">Best seller</span>' : ''}
        </div>
        <p>${p.desc}</p>
        <div class="product-actions ${p.hasSize ? '' : 'single-price'}">
          ${p.hasSize ? `
            <select class="size" id="${productId}">
              <option value="small">27 cm · ${euro(p.small)}</option>
              <option value="large">33 cm · ${euro(p.large)}</option>
            </select>
            <button class="add" onclick="addPizzaToCart('${p.name}', ${p.small}, ${p.large}, '${productId}')">+</button>
          ` : `
            <strong class="fixed-price">${euro(price)}</strong>
            <button class="add" onclick="addProductToCart('${p.name}', ${price})">+</button>
          `}
        </div>
      </article>
    `;
  }).join('') || '<p class="empty">Aucun produit ne correspond aux filtres.</p>';
}

window.addPizzaToCart = function(name, small, large, selectId){
  const size = document.getElementById(selectId)?.value || 'small';
  const price = size === 'large' ? large : small;
  cart.push({name, detail: size === 'large' ? '33 cm' : '27 cm', price});
  renderCart();
}

window.addProductToCart = function(name, price){
  cart.push({name, detail: '1 article', price});
  renderCart();
}

document.querySelector('.add-special').addEventListener('click', () => {
  cart.push({name:'La Truffata', detail:'33 cm', price:16.9});
  renderCart();
});

function renderCart(){
  const total = cart.reduce((s, i) => s + i.price, 0);
  cartCount.textContent = cart.length;
  cartTotal.textContent = euro(total);
  panelTotal.textContent = euro(total);
  cartItems.innerHTML = cart.length ? cart.map((item, index) => `
    <div class="cart-item">
      <div><strong>${item.name}</strong><br><small>${item.detail}</small></div>
      <div><strong>${euro(item.price)}</strong><br><button onclick="removeItem(${index})">Retirer</button></div>
    </div>
  `).join('') : '<p style="color:#aaa">Votre panier est vide.</p>';
}
window.removeItem = function(index){ cart.splice(index, 1); renderCart(); }

document.querySelectorAll('.tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.dataset.category;
    renderProducts();
  });
});

document.querySelectorAll('.filters input').forEach(input => {
  input.addEventListener('change', () => {
    activeTags = [...document.querySelectorAll('.filters input:checked')].map(i => i.value);
    renderProducts();
  });
});
document.querySelector('.reset-filters').addEventListener('click', () => {
  document.querySelectorAll('.filters input').forEach(i => i.checked = false);
  activeTags = [];
  renderProducts();
});

const cartPanel = document.getElementById('cartPanel');
const overlay = document.getElementById('overlay');
document.getElementById('openCart').onclick = () => { cartPanel.classList.add('open'); overlay.classList.add('show'); };
document.getElementById('closeCart').onclick = closeCart;
overlay.onclick = closeCart;
function closeCart(){ cartPanel.classList.remove('open'); overlay.classList.remove('show'); }

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => { if(entry.isIntersecting) entry.target.classList.add('visible'); });
}, {threshold:.12});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

renderProducts();
renderCart();
