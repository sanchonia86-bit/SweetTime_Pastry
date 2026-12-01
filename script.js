const product = [
  { 
   id: 0,
   name: "Classic Butter Croissant", 
   price: 95, 
   unit: "pc", 
   desc: "Golden, flaky, and buttery pastries with delicate layers.", 
   image: "https://uploads.onecompiler.io/44t5cwbvt/1785826105872/Butter%20Croissant.jfif" 
  },
  { 
   id: 1,
   name: "Pain au Chocolat", 
   price: 120, 
   unit: "pc", 
   desc: "Buttery pastry filled with rich chocolate.", 
   image: "https://uploads.onecompiler.io/44t5cwbvt/1785826050894/Pain%20au%20chocolat.jfif" 
  },
  { 
    id: 2, 
    name: "Almond Croissant",
    price: 145, 
    unit: "pc", 
    desc: "Flaky, golden croissants filled with almond cream and dusted with sugar.", 
    image: "https://uploads.onecompiler.io/44t5cwbvt/1785825947966/Almond%20Croissants.jfif" 
  },
  { 
    id: 3,
    name: "Fruit Danish", 
    price: 125, 
    unit: "pc", 
    desc: "Layered pastry with cream and fresh fruit.", 
    image: "https://uploads.onecompiler.io/44t5cwbvt/1785826155928/Fruit%20Danish.jfif" 
  },
  { 
    id: 4, 
    name: "Cinnamon Rolls", 
    price: 110, 
    unit: "pc", 
    desc: "Soft, sweet rolls swirled with cinnamon and covered in creamy vanilla glaze.", 
    image: "https://uploads.onecompiler.io/44t5cwbvt/1785826179839/Cinnamon%20Roll.jfif" 
  },
  { 
    id: 5, 
    name: "Chocolate Éclair", 
    price: 135, 
    unit: "pc", 
    desc: "Light choux pastries filled with smooth cream and coated in rich chocolate.", 
    image: "https://uploads.onecompiler.io/44t5cwbvt/1785826221763/Chocolate%20%C3%89clairs.jfif" 
  },
  { 
    id: 6, 
    name: "Vanilla Cream Puff", 
    price: 95, 
    unit: "pc", 
    desc: "Light pastry filled with smooth vanilla cream.", 
    image: "https://uploads.onecompiler.io/44t5cwbvt/1785826344179/Vanilla%20Cream%20Puffs.jfif" 
  },
  { 
    id: 7,
    name: "Fresh Fruit Tart", 
    price: 180, 
    unit: "pc", 
    desc: "A crisp tart shell filled with cream and topped with fresh, colorful fruits.", 
    image: "https://uploads.onecompiler.io/44t5cwbvt/1785826376912/Fresh%20Fruit%20Tart.jfif" 
  },
  { 
    id: 8, 
    name: "Chocolate Ganache Tart", 
    price: 175, 
    unit: "pc", 
    desc: "Buttery crust filled with rich chocolate ganache.", 
    image: "https://uploads.onecompiler.io/44t5cwbvt/1785826401402/Chocolate%20Ganache%20Tart.jfif" 
  },
  { 
    id: 9, 
    name: "Lemon Tart", 
    price: 160, 
    unit: "pc", 
    desc: "Sweet and tangy lemon filling in a crisp crust.", 
    image: "https://uploads.onecompiler.io/44t5cwbvt/1785826472515/Lemon%20Tart.jfif" 
  },
  { 
    id: 10, 
    name: "Apple Turnover",
    price: 115, 
    unit: "pc", 
    desc: "Crisp, flaky pastries filled with sweet cinnamon-spiced apples and topped with glaze.", 
    image: "https://uploads.onecompiler.io/44t5cwbvt/1785826491964/Apple%20Turnover.jfif" 
  },
  { 
    id: 11, 
    name: "Strawberry Mille-Feuille", 
    price: 220, 
    unit: "pc", 
    desc: "Layers of crisp pastry, cream, and strawberries.", 
    image: "https://uploads.onecompiler.io/44t5cwbvt/1785826521521/Strawberry%20Mille-Feuille.jfif" 
  },
  { 
    id: 12, 
    name: "French Macarons",
    price: 65, 
    unit: "each", 
    desc: "Delicate, colorful almond cookies filled with smooth flavored cream.", 
    image: "https://uploads.onecompiler.io/44t5cwbvt/1785826543976/french%20macarons.jfif" 
  },
  { 
    id: 13, 
    name: "Almond Madeleines", 
    price: 55, 
    unit: "each", 
    desc: "Soft, buttery shell-shaped cakes topped with crunchy almond slices.", 
    image: "https://uploads.onecompiler.io/44t5cwbvt/1785826573135/Madeleines.jfif" 
  },
  { 
    id: 14, 
    name: "Palmier", 
    price: 70, 
    unit: "pc", 
    desc: "Crispy, caramelized, heart-shaped puff pastry.", 
    image: "https://uploads.onecompiler.io/44t5cwbvt/1785826603101/palmier.jfif" 
  },
  { 
    id: 15, 
    name: "Choux au Craquelin", 
    price: 120, 
    unit: "pc", 
    desc: "Crisp cream puffs topped with smooth flavored cream and elegant decorations.", 
    image: "https://uploads.onecompiler.io/44t5cwbvt/1785826650088/Choux%20au%20Craquelin.jfif" 
  },
  { 
    id: 16, 
    name: "Kouign-Amann", 
    price: 150, 
    unit: "pc", 
    desc: "Rich, buttery pastry with a caramelized crust.", 
    image: "https://uploads.onecompiler.io/44t5cwbvt/1785826682160/Kouign-Amann.jfif" 
  },
  { 
    id: 17, 
    name: "Classic Brioche", 
    price: 100, 
    unit: "pc", 
    desc: "Soft, rich, and buttery bread with a golden, fluffy texture.", 
    image: "https://uploads.onecompiler.io/44t5cwbvt/1785826701575/Classic%20Brioche.jfif" 
  },
  { 
    id: 18, 
    name: "Pain aux Raisins", 
    price: 135, 
    unit: "pc", 
    desc: "Soft, golden swirled pastry filled with creamy custard and sweet raisins.", 
    image: "https://uploads.onecompiler.io/44t5cwbvt/1785826730190/Pain%20aux%20raisins.jfif" 
  },
  { 
    id: 19, 
    name: "Mini Fruit Danish", 
    price: 75, 
    unit: "pc", 
    desc: "Flaky pastries filled with cream cheese and topped with fresh fruits.", 
    image: "https://uploads.onecompiler.io/44t5cwbvt/1785826753785/Mini%20fruit%20danish.jfif" 
  }
];

const fallbackImg = "https://via.placeholder.com/300x200?text=Pastry";
let cart = JSON.parse(localStorage.getItem('sweetTimeCart') || '[]');

function saveCart() {
  localStorage.setItem('sweetTimeCart', JSON.stringify(cart));
}

function renderProducts(items, targetId) {
  const container = document.getElementById(targetId);
  if (!container) return;

  if (items.length === 0) {
    container.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding: 40px; color: var(--text-muted);">
      <h3>No pastries found matching your search.</h3>
      <p>Try searching for "Chocolate", "Croissant", "Tart", or "Apple".</p>
    </div>`;
    return;
  }

  container.innerHTML = items.map((item) => `
    <div class="box">
      <img class="product-img" src="${item.image}" alt="${item.name}" onerror="this.onerror=null;this.src='${fallbackImg}'">
      <div class="bottom">
        <p class="title">${item.name}</p>
        <p class="desc">${item.desc}</p>
        <h2 class="price">₱ ${item.price}.00 ${item.unit === 'each' ? 'each' : ''}</h2>
        <button class="add-btn" onclick="addtocart(${item.id})">Add to cart</button>
      </div>
    </div>
  `).join('');
}

function handleGlobalSearch() {
  const query = document.getElementById('searchInput').value.toLowerCase().trim();
  const pageTitle = document.getElementById('product-page-title');

  if (query.length > 0) {
    showPage('product', false);
    const filtered = product.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.desc.toLowerCase().includes(query)
    );
    if (pageTitle) pageTitle.innerText = `Search Results for "${query}"`;
    renderProducts(filtered, 'product-grid');
  } else {
    if (pageTitle) pageTitle.innerText = "Full Pastry Catalogue";
    renderProducts(product, 'product-grid');
  }
}

function addtocart(id) {
  const existingItem = cart.find(item => item.id === id);
  
  if (existingItem) {
    existingItem.quantity = (existingItem.quantity || 1) + 1;
  } else {
    const item = product.find(p => p.id === id);
    if (item) {
      cart.push({ ...item, quantity: 1 });
    }
  }
  
  saveCart();
  displaycart();
}

function changeQty(index, delta) {
  if (cart[index]) {
    cart[index].quantity = (cart[index].quantity || 1) + delta;
    if (cart[index].quantity <= 0) {
      cart.splice(index, 1);
    }
    saveCart();
    displaycart();
  }
}

function delElement(index) {
  cart.splice(index, 1);
  saveCart();
  displaycart();
}

function displaycart() {
  const cartItem = document.getElementById('cartItem');
  const total = document.getElementById('total');
  const subtotalDisplay = document.getElementById('subtotal');
  const discountDisplay = document.getElementById('discount');
  const deliveryDisplay = document.getElementById('delivery');
  const customerType = document.getElementById('customerType');
  const verification = document.getElementById('discountVerification');
  const verificationBox = document.getElementById('discount-verification');
  const count = document.querySelector('.count');
  const isDiscountType = customerType && customerType.value !== 'regular';
  const isVerified = Boolean(verification && verification.checked);

  if (verificationBox) verificationBox.hidden = !isDiscountType;
  if (!isDiscountType && verification) verification.checked = false;

  const totalQuantity = cart.reduce((acc, item) => acc + (item.quantity || 1), 0);
  if (count) count.innerHTML = totalQuantity;
  if (!cartItem || !total) return;

  const subtotal = cart.reduce((acc, item) => acc + (item.price * (item.quantity || 1)), 0);
  const orderTotals = getOrderTotals(subtotal, customerType ? customerType.value : 'regular', isVerified);
  const discountAmount = orderTotals.discount;
  const deliveryFee = orderTotals.delivery;
  const grandTotal = orderTotals.total;

  if (subtotalDisplay) subtotalDisplay.textContent = `₱ ${subtotal.toFixed(2)}`;
  if (discountDisplay) discountDisplay.textContent = `₱ ${discountAmount.toFixed(2)}`;
  if (deliveryDisplay) deliveryDisplay.textContent = `₱ ${deliveryFee.toFixed(2)}`;
  total.textContent = `₱ ${grandTotal.toFixed(2)}`;

  if (cart.length === 0) {
    cartItem.innerHTML = `<div style="text-align:center; padding: 40px; color: var(--text-muted);">Your Cart is empty</div>`;
    return;
  }

  cartItem.innerHTML = cart.map((item, index) => {
    const qty = item.quantity || 1;
    const itemTotal = item.price * qty;

    return `
      <div class="cart-card">
        <div class="cart-card-left">
          <img class="cart-card-img" src="${item.image}" alt="${item.name}" onerror="this.onerror=null;this.src='${fallbackImg}'">
          <div class="cart-card-details">
            <span class="cart-card-title">${item.name}</span>
            <span class="cart-card-unit-price">₱ ${item.price}.00</span>
          </div>
        </div>

        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty(${index}, -1)">-</button>
          <span class="qty-count">${qty}</span>
          <button class="qty-btn" onclick="changeQty(${index}, 1)">+</button>
        </div>

        <div class="cart-card-subtotal">₱ ${itemTotal}.00</div>

        <i class="fa-solid fa-trash cart-card-delete" onclick="delElement(${index})"></i>
      </div>
    `;
  }).join('');
}

function showPage(pageName, clearSearch = true) {
  if (clearSearch) {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.value = '';
    const pageTitle = document.getElementById('product-page-title');
    if (pageTitle) pageTitle.innerText = "Full Pastry Catalogue";
    renderProducts(product, 'product-grid');
  }

  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));

  const page = document.getElementById(`${pageName}-page`);
  if (page) page.classList.add('active');

  const cartButton = document.querySelector('.cart-btn');
  if (cartButton) cartButton.hidden = pageName === 'cart';

  const navBtn = document.getElementById(`nav-${pageName}`);
  if (navBtn) navBtn.classList.add('active');
}

function toggleTheme() {
  document.body.classList.toggle('light-mode');
  const isLight = document.body.classList.contains('light-mode');
  const themeIcon = document.getElementById('themeIcon');
  const themeText = document.getElementById('themeText');
  
  if (themeIcon) themeIcon.className = isLight ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  if (themeText) themeText.innerText = isLight ? 'Light' : 'Dark';
}

function escapeHTML(str) {
  return str.replace(/[&<>"']/g, m => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[m]));
}

function sendChatMessage() {
  const input = document.getElementById('chatInput');
  const chatMessages = document.getElementById('chatMessages');
  const text = input.value.trim();

  if (!text) return;

  chatMessages.innerHTML += `<div class="msg user">${escapeHTML(text)}</div>`;
  input.value = '';
  chatMessages.scrollTop = chatMessages.scrollHeight;

  setTimeout(() => {
    let reply = "Thank you for reaching out! Our team will assist you shortly.";
    const lower = text.toLowerCase();

    if (lower.includes('price') || lower.includes('cost')) reply = "Our pastries range from ₱55 to ₱220.";
    else if (lower.includes('location') || lower.includes('where')) reply = "We are located in Marikina City, Philippines!";
    else if (lower.includes('hours') || lower.includes('time')) reply = "We are open 24/7 for support and orders!";

    chatMessages.innerHTML += `<div class="msg bot">${escapeHTML(reply)}</div>`;
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }, 600);
}

function getOrderTotals(itemPrice, customerType, isVerified = false) {
  let discountPercent;

  switch (customerType) {
    case 'student':
      discountPercent = 10;
      break;
    case 'senior':
      discountPercent = 15;
      break;
    case 'pwd':
      discountPercent = 20;
      break;
    default:
      discountPercent = 0;
  }

  if (customerType !== 'regular' && !isVerified) discountPercent = 0;

  const discountAmount = itemPrice * discountPercent / 100;
  const discountedPrice = itemPrice - discountAmount;
  const deliveryFee = discountedPrice >= 400 ? 0 : 50;

  return {
    subtotal: itemPrice,
    discount: discountAmount,
    delivery: deliveryFee,
    total: discountedPrice + deliveryFee
  };
}

function checkout() {
  checkoutCart();
}

function checkoutCart() {
  if (cart.length === 0) {
    alert('Your cart is empty. Add pastries before checking out.');
    return;
  }

  const customerType = document.getElementById('customerType')?.value || 'regular';
  const verification = document.getElementById('discountVerification');
  if (customerType !== 'regular' && !verification?.checked) {
    alert('Please confirm that you can present valid proof to use this discount.');
    return;
  }

  cart = [];
  saveCart();
  displaycart();

  const statusPanel = document.getElementById('order-status');
  const statusMessage = document.getElementById('order-status-message');
  if (statusPanel && statusMessage) {
    statusMessage.textContent = getStatusMessage('received');
    statusPanel.hidden = false;
  }

  alert('Order complete! Thank you for your purchase.');
}

renderProducts(product, 'product-grid');
renderProducts(product.slice(0, 4), 'favorites-grid');
displaycart();

function getStatusMessage(status) {
    let message;

    switch (status) {
        case "received":
            message = "We got your order!";
            break;

        case "preparing":
            message = "Your pastry is being prepared.";
            break;

        case "ready":
            message = "Your order is ready for pickup!";
            break;

        case "delivered":
            message = "Delivered. Enjoy your pastries!";
            break;

        default:
            message = "Unknown status. Please contact the store.";
    }

    return message;
}

console.log(getStatusMessage("received"));
console.log(getStatusMessage("preparing"));
console.log(getStatusMessage("ready"));
console.log(getStatusMessage("delivered"));
console.log(getStatusMessage("cancelled"));