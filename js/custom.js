/**
 * SWEET CRAVINGS - CUSTOM CAKE STUDIO
 * Dynamic Configuration, Visual Layer Preview & Price Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  // Pricing Table
  const SIZES = {
    '0.5': { label: '0.5 kg (Serves 4)', price: 550, tiers: 1 },
    '1.0': { label: '1.0 kg (Serves 8)', price: 950, tiers: 1 },
    '1.5': { label: '1.5 kg (Serves 12)', price: 1350, tiers: 1 },
    '2.0': { label: '2.0 kg (Serves 16)', price: 1750, tiers: 2 },
    '3.0': { label: '3.0 kg 2-Tier Grand (Serves 25+)', price: 2600, tiers: 2 }
  };

  const FLAVOURS = {
    'belgian-chocolate': { label: 'Belgian Dark Chocolate', price: 150, color: '#3d2314', text: '#ffffff' },
    'red-velvet': { label: 'Royal Red Velvet', price: 120, color: '#8b1e22', text: '#ffffff' },
    'vanilla-bean': { label: 'Madagascar Vanilla Bean', price: 0, color: '#f7ede2', text: '#3d2314' },
    'blueberry-bliss': { label: 'Wild Blueberry Compote', price: 180, color: '#4a3b63', text: '#ffffff' },
    'black-forest': { label: 'Black Forest Royale', price: 140, color: '#2b1b17', text: '#ffffff' },
    'butterscotch': { label: 'Salted Butterscotch Crunch', price: 130, color: '#c48b4e', text: '#ffffff' }
  };

  const FROSTINGS = {
    'ganache': { label: 'Decadent Chocolate Ganache', price: 120, border: '#26140e' },
    'buttercream': { label: 'Whipped Vanilla Buttercream', price: 0, border: '#fff5eb' },
    'cream-cheese': { label: 'Philadelphia Cream Cheese', price: 140, border: '#faf0e6' },
    'fresh-cream': { label: 'Fresh Alpine Whipped Cream', price: 80, border: '#ffffff' },
    'fondant': { label: 'Pastel Sugar Fondant Glaze', price: 200, border: '#f9d8d6' }
  };

  const TOPPINGS = {
    'fresh-berries': { label: 'Organic Hand-Picked Berries', price: 150 },
    'macarons': { label: 'Pastel French Macarons (4 Pcs)', price: 180 },
    'gold-leaf': { label: '24-Karat Edible Gold Foil', price: 250 },
    'choco-curls': { label: 'Belgian Chocolate Curls', price: 80 },
    'roasted-nuts': { label: 'Almond & Pistachio Crunch', price: 120 },
    'sprinkles': { label: 'Rainbow Confetti Sprinkles', price: 50 }
  };

  // State
  let currentSize = '1.0';
  let currentFlavour = 'belgian-chocolate';
  let currentFrosting = 'ganache';
  let currentToppings = ['fresh-berries'];
  let currentMessage = 'Happy Birthday!';

  // DOM Elements
  const cakeVisualLayers = document.getElementById('cakeVisualLayers');
  const pipedMessageDisplay = document.getElementById('pipedMessageDisplay');
  const messageInput = document.getElementById('cakeMessageInput');
  const previewTotalPriceEl = document.getElementById('previewTotalPrice');
  const summarySizeEl = document.getElementById('summarySize');
  const summaryFlavourEl = document.getElementById('summaryFlavour');
  const summaryFrostingEl = document.getElementById('summaryFrosting');
  const summaryToppingsEl = document.getElementById('summaryToppings');
  const addToCartBtn = document.getElementById('addCustomCakeBtn');

  // Calculate Total
  function calculateTotal() {
    let total = SIZES[currentSize].price;
    total += FLAVOURS[currentFlavour].price;
    total += FROSTINGS[currentFrosting].price;
    currentToppings.forEach(topKey => {
      if (TOPPINGS[topKey]) total += TOPPINGS[topKey].price;
    });
    return total;
  }

  // Update Visual Cake Representation
  function updateVisualPreview() {
    const total = calculateTotal();
    if (previewTotalPriceEl) {
      previewTotalPriceEl.textContent = formatINR(total);
    }

    // Update Message Preview
    if (pipedMessageDisplay) {
      pipedMessageDisplay.textContent = currentMessage.trim() ? `"${currentMessage}"` : 'Your Inscription Here';
    }

    // Update Visual SVG Layers
    if (cakeVisualLayers) {
      const flav = FLAVOURS[currentFlavour];
      const frost = FROSTINGS[currentFrosting];
      const isTwoTier = SIZES[currentSize].tiers === 2;

      cakeVisualLayers.innerHTML = `
        <svg viewBox="0 0 240 220" width="220" height="200" xmlns="http://www.w3.org/2000/svg">
          <!-- Stand / Plate -->
          <ellipse cx="120" cy="195" rx="90" ry="12" fill="#ebd9cf" stroke="#d5beaf" stroke-width="2"/>
          <ellipse cx="120" cy="192" rx="84" ry="10" fill="#ffffff"/>

          <!-- Bottom Tier -->
          <!-- Sponge Base -->
          <path d="M 45 130 Q 120 148 195 130 L 195 175 Q 120 195 45 175 Z" fill="${flav.color}" stroke="${frost.border}" stroke-width="3"/>
          <ellipse cx="120" cy="130" rx="75" ry="16" fill="${frost.border}"/>
          <!-- Middle Cream Ribbon -->
          <path d="M 45 152 Q 120 168 195 152" stroke="${frost.border}" stroke-width="6" fill="none" stroke-linecap="round"/>

          ${isTwoTier ? `
            <!-- Top Tier for 2kg & 3kg sizes -->
            <path d="M 70 80 Q 120 95 170 80 L 170 120 Q 120 135 70 120 Z" fill="${flav.color}" stroke="${frost.border}" stroke-width="3"/>
            <ellipse cx="120" cy="80" rx="50" ry="12" fill="${frost.border}"/>
            <path d="M 70 98 Q 120 112 170 98" stroke="${frost.border}" stroke-width="5" fill="none" stroke-linecap="round"/>
          ` : `
            <!-- Single Tier Crown -->
            <path d="M 45 130 Q 120 148 195 130" stroke="#f28482" stroke-width="3" fill="none" stroke-dasharray="4,6"/>
          `}

          <!-- Candle or Sparkler Topping -->
          <rect x="117" y="${isTwoTier ? 50 : 100}" width="6" height="22" fill="#f28482" rx="2"/>
          <!-- Flame -->
          <ellipse cx="120" cy="${isTwoTier ? 44 : 94}" rx="5" ry="8" fill="#f4a261"/>
          <ellipse cx="120" cy="${isTwoTier ? 45 : 95}" rx="2" ry="4" fill="#ffffff"/>
        </svg>
      `;
    }

    // Update Summary Texts
    if (summarySizeEl) summarySizeEl.textContent = SIZES[currentSize].label;
    if (summaryFlavourEl) summaryFlavourEl.textContent = FLAVOURS[currentFlavour].label;
    if (summaryFrostingEl) summaryFrostingEl.textContent = FROSTINGS[currentFrosting].label;
    if (summaryToppingsEl) {
      if (currentToppings.length === 0) {
        summaryToppingsEl.textContent = 'None selected';
      } else {
        summaryToppingsEl.textContent = currentToppings.map(t => TOPPINGS[t].label).join(', ');
      }
    }
  }

  // Radio Event Listeners: Sizes
  document.querySelectorAll('input[name="cakeSize"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
      currentSize = e.target.value;
      updateVisualPreview();
    });
  });

  // Radio Event Listeners: Flavours
  document.querySelectorAll('input[name="cakeFlavour"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
      currentFlavour = e.target.value;
      updateVisualPreview();
    });
  });

  // Radio Event Listeners: Frosting
  document.querySelectorAll('input[name="cakeFrosting"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
      currentFrosting = e.target.value;
      updateVisualPreview();
    });
  });

  // Checkbox Event Listeners: Toppings
  document.querySelectorAll('input[name="cakeToppings"]').forEach(cb => {
    cb.addEventListener('change', () => {
      currentToppings = Array.from(document.querySelectorAll('input[name="cakeToppings"]:checked')).map(el => el.value);
      updateVisualPreview();
    });
  });

  // Custom Message Input Listener
  if (messageInput) {
    messageInput.addEventListener('input', (e) => {
      currentMessage = e.target.value;
      updateVisualPreview();
    });
  }

  // Add Custom Cake to Cart
  if (addToCartBtn) {
    addToCartBtn.addEventListener('click', () => {
      const total = calculateTotal();
      const customCakeData = {
        title: `Custom ${FLAVOURS[currentFlavour].label} (${SIZES[currentSize].label.split(' ')[0]})`,
        totalPrice: total,
        image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=800&q=80',
        size: SIZES[currentSize].label,
        flavour: FLAVOURS[currentFlavour].label,
        frosting: FROSTINGS[currentFrosting].label,
        toppings: currentToppings.map(t => TOPPINGS[t].label),
        message: currentMessage.trim()
      };

      addToCart(null, 1, customCakeData);

      // Short redirection nudge or continue options
      setTimeout(() => {
        window.location.href = 'cart.html';
      }, 700);
    });
  }

  // Initial render
  updateVisualPreview();
});
