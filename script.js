const WHATSAPP_NUMBER = '9779847369790';
const products = [
  { name: 'Browine cake (1 pound)', type: 'Cake', price: 850, image: 'assets/logo.png', description: 'A rich, delicious cake prepared fresh for your celebration.', ingredients: 'Flour, chocolate, cocoa, eggs, cream, sugar, butter.' },
  { name: 'Chocolate Truffle Cake', type: 'Cake', price: 850, image: 'assets/logo.png', description: 'Rich, tender chocolate sponge layered with silky dark chocolate truffle cream.', ingredients: 'Flour, dark chocolate, cocoa, eggs, cream, sugar, butter.' },
  { name: 'Muffin', type: 'Dry cake', price: 50, image: 'assets/i.jpeg', description: 'A soft, freshly baked muffin for a sweet little treat.', ingredients: 'Flour, butter, eggs, vanilla, milk, sugar.' },
  { name: 'Cinnamon Morning Roll', type: 'Sweet roll', price: 250, image: 'assets/logo.png', description: 'Fluffy cinnamon-swirled dough with a light vanilla glaze.', ingredients: 'Flour, butter, milk, cinnamon, brown sugar, yeast, vanilla.' },
  { name: 'Vanilla Cupcake', type: 'Cupcake', price: 120, image: 'assets/muffines.png', description: 'A soft vanilla cupcake with creamy frosting.',  ingredients: 'Flour, eggs, butter, sugar, vanilla, cream.'
},
{ name: '', type: 'Cupcake', price: 120, image: 'assets/muffines.png', description: 'A soft vanilla cupcake with creamy frosting.',  ingredients: 'Flour, eggs, butter, sugar, vanilla, cream.'
},

];  
const grid = document.querySelector('#product-grid');
const modal = document.querySelector('#product-modal');
const modalContent = document.querySelector('#modal-content');
grid.innerHTML = products.map((product, index) => `<article class="product-card" data-index="${index}" tabindex="0" role="button" aria-label="View ${product.name} details"><img src="${product.image}" alt="${product.name}" /><p class="type">${product.type}</p><h3>${product.name}</h3><p class="price">Rs. ${product.price}</p></article>`).join('');
function showProduct(product) {
  let quantity = 1;
  const render = () => {
    modalContent.innerHTML = `<div class="detail"><img src="${product.image}" alt="${product.name}" /><div class="detail-info"><p class="type">${product.type}</p><h2>${product.name}</h2><p class="detail-price">Rs. ${product.price} each</p><p>${product.description}</p><div class="ingredients"><strong>Ingredients</strong>${product.ingredients}</div><div class="quantity-row"><strong>Quantity</strong><div class="stepper"><button class="minus" aria-label="Decrease quantity">−</button><span>${quantity}</span><button class="plus" aria-label="Increase quantity">+</button></div></div><div class="total"><span>Total price</span><strong>Rs. ${product.price * quantity}</strong></div><button class="button add-button">Order via WhatsApp</button></div></div>`;
    modalContent.querySelector('.minus').onclick = () => { if (quantity > 1) { quantity--; render(); } };
    modalContent.querySelector('.plus').onclick = () => { quantity++; render(); };
    modalContent.querySelector('.add-button').onclick = () => showCheckout(product, quantity);
  };
  render(); modal.showModal();
}
function showCheckout(product, quantity) {
  const cakeMessage = product.type.toLowerCase() === 'cake' ? `<label>Cake message <small>(optional)</small><input name="cakeMessage" maxlength="80" placeholder="e.g. Happy Birthday Maya!" /></label>` : '';
  modalContent.innerHTML = `<section class="checkout-screen"><p class="eyebrow">Delivery details</p><h2>Where should we<br /><em>send your treat?</em></h2><form id="checkout-form"><div class="checkout-fields"><label>Full name<input name="customerName" required autocomplete="name" placeholder="Your full name" /></label><label>Phone number<input name="phone" required inputmode="tel" autocomplete="tel" placeholder="98XXXXXXXX" /></label><label class="full-width">Delivery address<textarea name="address" required autocomplete="street-address" placeholder="House no., street, area, city"></textarea></label><label>Delivery date<input name="deliveryDate" type="date" required /></label><label>Delivery time<input name="deliveryTime" type="time" required /></label>${cakeMessage}</div><button class="button add-button" type="submit">Send order on WhatsApp</button><p class="whatsapp-note">WhatsApp will open with your order details filled in. Tap Send to place your order.</p></form></section>`;
  modalContent.querySelector('[name="deliveryDate"]').min = new Date().toISOString().split('T')[0];
  modalContent.querySelector('#checkout-form').onsubmit = event => {
    event.preventDefault();
    const details = Object.fromEntries(new FormData(event.currentTarget));
    const total = product.price * quantity;
    const cakeLine = details.cakeMessage ? `\nCake message: ${details.cakeMessage}` : '';
    const message = `Hello BakeBliss! I would like to place an order.\n\nItem: ${product.name}\nQuantity: ${quantity}\nPrice per item: Rs. ${product.price}\nTotal: Rs. ${total}\n\nCustomer name: ${details.customerName}\nPhone: ${details.phone}\nDelivery address: ${details.address}\nDelivery date: ${details.deliveryDate}\nDelivery time: ${details.deliveryTime}${cakeLine}\n\nPlease confirm my order. Thank you!`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
  };
}
grid.addEventListener('click', event => { const card = event.target.closest('.product-card'); if (card) showProduct(products[card.dataset.index]); });
grid.addEventListener('keydown', event => { if (event.key === 'Enter' && event.target.matches('.product-card')) showProduct(products[event.target.dataset.index]); });
document.querySelector('.modal-close').onclick = () => modal.close();
modal.addEventListener('click', event => { if (event.target === modal) modal.close(); });
document.querySelector('.menu-toggle').onclick = function () { const nav = document.querySelector('.nav-links'); nav.classList.toggle('open'); this.setAttribute('aria-expanded', nav.classList.contains('open')); };
document.querySelectorAll('.nav-links a').forEach(link => link.onclick = () => document.querySelector('.nav-links').classList.remove('open'));
window.addEventListener('scroll', () => document.querySelector('.site-header').classList.toggle('scrolled', window.scrollY > 20));
document.querySelector('#year').textContent = new Date().getFullYear();
