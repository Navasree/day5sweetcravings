/**
 * SWEET CRAVINGS - LUXURY BAKERY
 * Shared Core JavaScript & Global Cart Engine
 */

// Master Products Database (Prices in Indian Rupees ₹)
const BAKERY_PRODUCTS = [
  // --- BIRTHDAY CAKES ---
  {
    id: 'bday-1',
    name: 'Belgian Dark Truffle Cake',
    category: 'birthday-cakes',
    categoryName: 'Birthday Cakes',
    price: 899,
    rating: 4.9,
    reviews: 164,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
    description: 'Decadent 70% pure Belgian dark chocolate ganache layered with moist cocoa sponge and gold dusted curls.',
    badge: 'Bestseller',
    servings: '6-8 Servings (1 kg)',
    ingredients: ['Belgian Dark Chocolate', 'Dutch Cocoa', 'Farm Butter', 'Bourbon Vanilla', 'Organic Flour']
  },
  {
    id: 'bday-2',
    name: 'Royal Red Velvet Jubilee',
    category: 'birthday-cakes',
    categoryName: 'Birthday Cakes',
    price: 849,
    rating: 4.8,
    reviews: 120,
    image: 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=800&q=80',
    description: 'Velvety crimson sponge layered with silky Philadelphia cream cheese frosting and white chocolate pearls.',
    badge: 'Popular',
    servings: '6-8 Servings (1 kg)',
    ingredients: ['Pure Cocoa', 'Cream Cheese', 'Organic Buttermilk', 'Cane Sugar', 'Natural Beet Extract']
  },
  {
    id: 'bday-3',
    name: 'Fresh Strawberry Chantilly',
    category: 'birthday-cakes',
    categoryName: 'Birthday Cakes',
    price: 949,
    rating: 5.0,
    reviews: 94,
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80',
    description: 'Delicate vanilla sponge ribbons with organic Mahabaleshwar strawberries and whipped Bourbon cream.',
    badge: 'Seasonal',
    servings: '6-8 Servings (1 kg)',
    ingredients: ['Fresh Strawberries', 'Chantilly Cream', 'Cake Flour', 'Organic Eggs', 'Natural Honey']
  },

  // --- WEDDING CAKES ---
  {
    id: 'wed-1',
    name: 'Opulent 3-Tier Rose Ivory Cake',
    category: 'wedding-cakes',
    categoryName: 'Wedding Cakes',
    price: 4499,
    rating: 5.0,
    reviews: 48,
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=800&q=80',
    description: 'Grand three-tiered celebration showpiece with delicate sugar lace, edible pearls, and French vanilla bean sponge.',
    badge: 'Masterpiece',
    servings: '30-35 Servings (3.5 kg)',
    ingredients: ['Madagascar Vanilla Bean', 'White Chocolate Silk', 'Fondant Sugar Lace', 'Salted Buttercream']
  },
  {
    id: 'wed-2',
    name: 'Gold Leaf Cascading Floral Cake',
    category: 'wedding-cakes',
    categoryName: 'Wedding Cakes',
    price: 3899,
    rating: 4.9,
    reviews: 36,
    image: 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=800&q=80',
    description: 'Two-tier romantic wedding cake embellished with 24-karat edible gold foil and handcrafted pastel roses.',
    badge: 'Artisan',
    servings: '20-25 Servings (2.5 kg)',
    ingredients: ['Almond Joconde Sponge', 'White Ganache', '24K Edible Gold', 'Rose Extract', 'Buttercream']
  },

  // --- CUPCAKES ---
  {
    id: 'cup-1',
    name: 'Pink Raspberry Rose (Box of 6)',
    category: 'cupcakes',
    categoryName: 'Cupcakes',
    price: 499,
    rating: 4.9,
    reviews: 130,
    image: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=800&q=80',
    description: 'Rosewater infused sponge with fresh raspberry puree center and pastel swirl buttercream.',
    badge: 'Bestseller',
    servings: 'Box of 6',
    ingredients: ['Raspberries', 'Rosewater', 'Unsalted Butter', 'Pastry Flour', 'Vanilla Bean']
  },
  {
    id: 'cup-2',
    name: 'Decadent Choco Lava (Box of 6)',
    category: 'cupcakes',
    categoryName: 'Cupcakes',
    price: 549,
    rating: 5.0,
    reviews: 156,
    image: 'https://images.unsplash.com/photo-1587668178277-295251f900ce?auto=format&fit=crop&w=800&q=80',
    description: 'Warm molten chocolate core inside dark cocoa muffins, finished with fudge ganache and choco pearls.',
    badge: 'Must Try',
    servings: 'Box of 6',
    ingredients: ['Belgian Cocoa', '70% Dark Chocolate', 'Farm Cream', 'Brown Sugar', 'Butter']
  },
  {
    id: 'cup-3',
    name: 'Salted Caramel Pecan (Box of 6)',
    category: 'cupcakes',
    categoryName: 'Cupcakes',
    price: 529,
    rating: 4.8,
    reviews: 82,
    image: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?auto=format&fit=crop&w=800&q=80',
    description: 'Brown butter sponge infused with handmade sea salt caramel and crowned with toasted buttered pecans.',
    badge: 'Popular',
    servings: 'Box of 6',
    ingredients: ['Toasted Pecans', 'Salted Dulce De Leche', 'Brown Butter', 'Cream', 'Vanilla']
  },

  // --- PASTRIES ---
  {
    id: 'pas-1',
    name: 'French Butter Croissant',
    category: 'pastries',
    categoryName: 'Pastries',
    price: 149,
    rating: 4.9,
    reviews: 210,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
    description: 'Authentic 72-layer flaky honeycomb French croissant baked with pure Normandy churned butter.',
    badge: 'Fresh Daily',
    servings: '1 Piece',
    ingredients: ['Normandy AOP Butter', 'T55 French Flour', 'Whole Milk', 'Yeast', 'Sea Salt']
  },
  {
    id: 'pas-2',
    name: 'Pistachio Mousseline Eclair',
    category: 'pastries',
    categoryName: 'Pastries',
    price: 199,
    rating: 4.8,
    reviews: 95,
    image: 'https://images.unsplash.com/photo-1612203985729-70726954388c?auto=format&fit=crop&w=800&q=80',
    description: 'Crisp golden choux shell brimming with Sicilian pistachio custard, white chocolate dip, and crushed nuts.',
    badge: 'Chef Special',
    servings: '1 Piece',
    ingredients: ['Sicilian Pistachio', 'Choux Pastry', 'Whole Milk', 'White Chocolate', 'Vanilla']
  },
  {
    id: 'pas-3',
    name: 'Glazed Fresh Berry Tart',
    category: 'pastries',
    categoryName: 'Pastries',
    price: 219,
    rating: 5.0,
    reviews: 112,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
    description: 'Sweet butter shortcrust filled with silky Tahitian vanilla custard, topped with blueberries and raspberries.',
    badge: 'Popular',
    servings: '1 Piece',
    ingredients: ['Blueberries', 'Raspberries', 'Pâte Sablée Crust', 'Custard Creme', 'Apricot Glaze']
  },

  // --- BROWNIES ---
  {
    id: 'bro-1',
    name: 'Triple Chocolate Fudge Brownie',
    category: 'brownies',
    categoryName: 'Brownies',
    price: 179,
    rating: 5.0,
    reviews: 220,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80',
    description: 'Ultra-dense, chewy chocolate brownie loaded with milk, dark, and white chocolate chunks.',
    badge: 'Bestseller',
    servings: '1 Large Square',
    ingredients: ['Dark Chocolate', 'Milk Choco Chips', 'Brown Sugar', 'Butter', 'Cocoa Powder']
  },
  {
    id: 'bro-2',
    name: 'Salted Caramel Walnut Brownie',
    category: 'brownies',
    categoryName: 'Brownies',
    price: 199,
    rating: 4.8,
    reviews: 88,
    image: 'https://images.unsplash.com/photo-1515037893149-de7f840978e2?auto=format&fit=crop&w=800&q=80',
    description: 'Fudge brownie with ribboned sea salt caramel swirl and slow-roasted California walnuts.',
    badge: 'Popular',
    servings: '1 Large Square',
    ingredients: ['California Walnuts', 'Sea Salt Caramel', 'Fudge Batter', 'Pure Butter']
  },

  // --- COOKIES ---
  {
    id: 'coo-1',
    name: 'Giant Gooey Choco Chunk Cookie',
    category: 'cookies',
    categoryName: 'Cookies',
    price: 129,
    rating: 5.0,
    reviews: 280,
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80',
    description: 'Crisp golden edges with a molten, gooey center packed with oversized Belgian dark chocolate chunks.',
    badge: 'Bestseller',
    servings: '1 Palm-sized Cookie',
    ingredients: ['Belgian Chocolate Chunks', 'Brown Butter', 'Maldon Sea Salt', 'Brown Sugar']
  },
  {
    id: 'coo-2',
    name: 'French Macaron Gift Box (12 Pcs)',
    category: 'cookies',
    categoryName: 'Cookies',
    price: 899,
    rating: 4.9,
    reviews: 140,
    image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=800&q=80',
    description: 'Assorted authentic Parisian almond macarons: Pistachio, Salted Caramel, Rose, Dark Chocolate & Berry.',
    badge: 'Luxury Gift',
    servings: 'Box of 12 Macarons',
    ingredients: ['Almond Flour', 'Egg Whites', 'Cane Sugar', 'Fruit Ganache', 'Natural Flavours']
  }
];

// Helper: Format price in Indian Rupees ₹
function formatINR(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN');
}

// ============================================================
// CART MANAGEMENT ENGINE (LocalStorage)
// ============================================================
const CART_STORAGE_KEY = 'sweet_cravings_cart_v1';
const PROMO_STORAGE_KEY = 'sweet_cravings_promo_v1';

function getCart() {
  try {
    const data = localStorage.getItem(CART_STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (err) {
    console.error('Error loading cart:', err);
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    updateNavCartCount();
    window.dispatchEvent(new CustomEvent('cartUpdated', { detail: { cart } }));
  } catch (err) {
    console.error('Error saving cart:', err);
  }
}

function clearCart() {
  localStorage.removeItem(CART_STORAGE_KEY);
  localStorage.removeItem(PROMO_STORAGE_KEY);
  updateNavCartCount();
  window.dispatchEvent(new CustomEvent('cartUpdated', { detail: { cart: [] } }));
}

function addToCart(product, quantity = 1, customDetails = null) {
  const cart = getCart();
  const qty = parseInt(quantity, 10) || 1;

  if (customDetails) {
    // Unique customized cake
    const customItem = {
      cartItemId: 'custom-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
      id: 'custom-cake',
      isCustom: true,
      name: customDetails.title || 'Custom Dream Cake',
      price: Number(customDetails.totalPrice),
      image: customDetails.image || 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=800&q=80',
      quantity: qty,
      customDetails: {
        size: customDetails.size,
        flavour: customDetails.flavour,
        frosting: customDetails.frosting,
        toppings: customDetails.toppings || [],
        message: customDetails.message || ''
      }
    };
    cart.push(customItem);
    saveCart(cart);
    showToast('Custom Cake Added!', `"${customItem.name}" has been added to your cart.`, 'success');
    return customItem;
  }

  // Standard bakery product
  const existingIndex = cart.findIndex(item => !item.isCustom && item.id === product.id);
  if (existingIndex > -1) {
    cart[existingIndex].quantity += qty;
    saveCart(cart);
    showToast('Cart Updated', `Increased quantity of ${product.name} to ${cart[existingIndex].quantity}.`, 'info');
  } else {
    const newItem = {
      cartItemId: 'std-' + product.id,
      id: product.id,
      isCustom: false,
      name: product.name,
      category: product.category,
      price: Number(product.price),
      image: product.image,
      quantity: qty
    };
    cart.push(newItem);
    saveCart(cart);
    showToast('Added to Cart', `${product.name} added to your cart.`, 'success');
  }
  return cart;
}

function removeFromCart(cartItemId) {
  let cart = getCart();
  const beforeCount = cart.length;
  cart = cart.filter(item => (item.cartItemId || item.id) !== cartItemId);
  if (cart.length !== beforeCount) {
    saveCart(cart);
    showToast('Item Removed', 'The item was removed from your cart.', 'info');
  }
}

function updateCartQty(cartItemId, newQty) {
  const cart = getCart();
  const item = cart.find(i => (i.cartItemId || i.id) === cartItemId);
  if (!item) return;

  const qty = parseInt(newQty, 10);
  if (qty <= 0) {
    removeFromCart(cartItemId);
  } else {
    item.quantity = qty;
    saveCart(cart);
  }
}

function getCartTotals() {
  const cart = getCart();
  const itemCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  const subtotal = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);

  // Delivery fee: Free for orders over ₹999, else ₹99. ₹0 if empty cart.
  let deliveryFee = cart.length === 0 ? 0 : (subtotal >= 999 ? 0 : 99);

  // Promo code discount
  let discount = 0;
  const promo = getAppliedPromo();
  if (promo && subtotal > 0) {
    if (promo.freeDelivery) {
      deliveryFee = 0;
    }
    if (promo.percent) {
      discount = (subtotal * promo.percent) / 100;
    } else if (promo.flat) {
      discount = promo.flat;
    }
  }

  const finalTotal = Math.max(0, subtotal - discount + deliveryFee);

  return {
    itemCount,
    subtotal: Math.round(subtotal),
    deliveryFee,
    discount: Math.round(discount),
    total: Math.round(finalTotal),
    promo
  };
}

function getAppliedPromo() {
  try {
    return JSON.parse(localStorage.getItem(PROMO_STORAGE_KEY));
  } catch (e) {
    return null;
  }
}

function applyPromoCode(code) {
  const cleanCode = code.trim().toUpperCase();
  const PROMO_CODES = {
    'SWEET15': { code: 'SWEET15', percent: 15, label: '15% Off Bakery Order' },
    'FIRSTBITE': { code: 'FIRSTBITE', flat: 100, label: '₹100 Off First Order' },
    'FREEDEL': { code: 'FREEDEL', freeDelivery: true, label: 'Free Delivery' }
  };

  if (PROMO_CODES[cleanCode]) {
    localStorage.setItem(PROMO_STORAGE_KEY, JSON.stringify(PROMO_CODES[cleanCode]));
    showToast('Promo Code Applied!', `${PROMO_CODES[cleanCode].label} has been activated.`, 'success');
    window.dispatchEvent(new CustomEvent('cartUpdated', { detail: { cart: getCart() } }));
    return { success: true, promo: PROMO_CODES[cleanCode] };
  } else {
    showToast('Invalid Coupon', 'Try "SWEET15" for 15% off or "FIRSTBITE" for ₹100 off.', 'error');
    return { success: false };
  }
}

function removePromoCode() {
  localStorage.removeItem(PROMO_STORAGE_KEY);
  window.dispatchEvent(new CustomEvent('cartUpdated', { detail: { cart: getCart() } }));
  showToast('Coupon Removed', 'Discount promo code was removed.', 'info');
}

// Update Cart Badge across headers
function updateNavCartCount() {
  const totals = getCartTotals();
  const badges = document.querySelectorAll('.cart-counter');
  badges.forEach(badge => {
    badge.textContent = totals.itemCount;
    badge.classList.add('pop');
    setTimeout(() => badge.classList.remove('pop'), 300);
  });
}

// Global Toast System
function showToast(title, message, type = 'success') {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;

  const iconMarkup = type === 'success'
    ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6L9 17l-5-5"/></svg>`
    : type === 'error'
    ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`
    : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`;

  toast.innerHTML = `
    <div class="toast-icon">${iconMarkup}</div>
    <div class="toast-content">
      <div class="toast-title">${title}</div>
      <div class="toast-message">${message}</div>
    </div>
    <button type="button" class="toast-close" aria-label="Close">&times;</button>
  `;

  toast.querySelector('.toast-close').addEventListener('click', () => {
    toast.classList.add('hide');
    setTimeout(() => toast.remove(), 300);
  });

  container.appendChild(toast);

  setTimeout(() => {
    if (toast.parentElement) {
      toast.classList.add('hide');
      setTimeout(() => toast.remove(), 300);
    }
  }, 3600);
}

// ============================================================
// HEADER, NAVBAR & SHARED EVENT LISTENERS
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  // Update cart count
  updateNavCartCount();

  // Sticky header class toggle
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  // Mobile menu toggle
  const toggleBtn = document.querySelector('.mobile-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const navOverlay = document.querySelector('.nav-overlay');

  if (toggleBtn && mobileNav && navOverlay) {
    const toggleMenu = () => {
      toggleBtn.classList.toggle('active');
      mobileNav.classList.toggle('open');
      navOverlay.classList.toggle('active');
    };

    toggleBtn.addEventListener('click', toggleMenu);
    navOverlay.addEventListener('click', toggleMenu);

    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        toggleBtn.classList.remove('active');
        mobileNav.classList.remove('open');
        navOverlay.classList.remove('active');
      });
    });
  }

  // Newsletter form handlers
  const newsletterForms = document.querySelectorAll('.newsletter-form');
  newsletterForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('.newsletter-input');
      if (input && input.value.trim() !== '') {
        showToast('Subscribed!', 'Thank you for joining our sweet bakery club.', 'success');
        input.value = '';
      }
    });
  });
});
