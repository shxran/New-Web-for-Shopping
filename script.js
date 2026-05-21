const products = [
  { id: 1, name: 'Ultra HD Smart TV', description: '65-inch 4K display with streaming apps built in.', price: 499, category: 'Electronics', emoji: '📺' },
  { id: 2, name: 'Noise Cancelling Headphones', description: 'Premium over-ear audio with long battery life.', price: 79, category: 'Electronics', emoji: '🎧' },
  { id: 3, name: 'Stainless Steel Blender', description: 'Powerful multi-speed blender for smoothies and sauces.', price: 39, category: 'Home', emoji: '🥤' },
  { id: 4, name: 'Wireless Smart Speaker', description: 'Room-filling sound with voice assistant support.', price: 59, category: 'Electronics', emoji: '🔊' },
  { id: 5, name: 'Smart Fitness Watch', description: 'Track workouts, sleep, and alerts on the wrist.', price: 129, category: 'Wearables', emoji: '⌚' },
  { id: 6, name: 'Everyday Running Shoes', description: 'Lightweight cushion for daily comfort.', price: 89, category: 'Fashion', emoji: '👟' },
  { id: 7, name: 'Premium Coffee Maker', description: 'Brew espresso, latte, and cappuccino at home.', price: 169, category: 'Home', emoji: '☕' },
  { id: 8, name: 'Compact Laptop Sleeve', description: 'Protective sleeve for 13-15 inch laptops.', price: 24, category: 'Accessories', emoji: '💼' },
  { id: 9, name: 'Home Office Desk Lamp', description: 'Adjustable LED lamp with ambient lighting modes.', price: 34, category: 'Home', emoji: '💡' }
];

const cart = new Map();
const productGrid = document.getElementById('productGrid');
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartShipping = document.getElementById('cartShipping');
const cartTotal = document.getElementById('cartTotal');
const searchInput = document.getElementById('searchInput');
const searchButton = document.getElementById('searchButton');
const checkoutForm = document.getElementById('checkoutForm');
const placeOrderButton = document.getElementById('placeOrderButton');
const toast = document.getElementById('toast');
let toastTimer = null;

const shippingCost = 12.0;

function formatPrice(value) {
  return `$${value.toFixed(2)}`;
}

function updateCartCount() {
  let count = 0;
  cart.forEach((quantity) => count += quantity);
  cartCount.textContent = count;
}

function renderCart() {
  cartItems.innerHTML = '';
  if (cart.size === 0) {
    cartItems.innerHTML = '<p class="empty-state">Your cart is empty. Add something great from the catalog.</p>';
    cartSubtotal.textContent = '$0.00';
    cartShipping.textContent = '$0.00';
    cartTotal.textContent = '$0.00';
    return;
  }

  let subtotal = 0;
  cart.forEach((quantity, productId) => {
    const product = products.find((item) => item.id === productId);
    if (!product) return;
    const itemTotal = product.price * quantity;
    subtotal += itemTotal;

    const itemRow = document.createElement('div');
    itemRow.className = 'summary-item';
    itemRow.innerHTML = `
      <span>${product.name} × ${quantity}</span>
      <strong>${formatPrice(itemTotal)}</strong>
    `;
    cartItems.appendChild(itemRow);
  });

  cartSubtotal.textContent = formatPrice(subtotal);
  cartShipping.textContent = cart.size ? formatPrice(shippingCost) : '$0.00';
  cartTotal.textContent = formatPrice(subtotal + shippingCost);
}

function addToCart(productId) {
  const current = cart.get(productId) || 0;
  cart.set(productId, current + 1);
  updateCartCount();
  renderCart();
  showToast('Item added to your cart');
}

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 1800);
}

function createProductCard(product) {
  const card = document.createElement('article');
  card.className = 'product-card';
  card.innerHTML = `
    <div class="product-media">${product.emoji}</div>
    <div class="product-details">
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <div class="product-meta">
        <span class="price">${formatPrice(product.price)}</span>
        <button class="add-button" data-id="${product.id}">Add to cart</button>
      </div>
    </div>
  `;
  card.querySelector('.add-button').addEventListener('click', () => addToCart(product.id));
  return card;
}

function renderProducts(items) {
  productGrid.innerHTML = '';
  if (items.length === 0) {
    productGrid.innerHTML = '<p class="empty-state">No products match your search.</p>';
    return;
  }
  items.forEach((product) => productGrid.appendChild(createProductCard(product)));
}

function filterProducts(query) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return products;
  return products.filter((product) => {
    return product.name.toLowerCase().includes(normalized) ||
      product.description.toLowerCase().includes(normalized) ||
      product.category.toLowerCase().includes(normalized);
  });
}

function handleSearch() {
  renderProducts(filterProducts(searchInput.value));
}

searchButton.addEventListener('click', handleSearch);
searchInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') handleSearch();
});

checkoutForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (cart.size === 0) {
    alert('Please add items to your cart before placing an order.');
    return;
  }
  const fields = new FormData(checkoutForm);
  const name = fields.get('fullName');
  const email = fields.get('email');
  const address = fields.get('address');
  const payment = fields.get('paymentMethod');

  if (!name || !email || !address || !payment) {
    alert('Please complete all required checkout fields.');
    return;
  }

  alert(`Order placed!\n\nThank you, ${name}. Your order is being prepared for delivery.`);
  cart.clear();
  updateCartCount();
  renderCart();
  checkoutForm.reset();
});

renderProducts(products);
updateCartCount();
renderCart();
