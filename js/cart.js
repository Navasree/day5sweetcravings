/**
 * SWEET CRAVINGS - SHOPPING CART PAGE
 * Cart Table Display, Quantity Controls & Live Total Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  const cartTableBody = document.getElementById('cartTableBody');
  const cartItemsCountEl = document.getElementById('cartItemsCount');
  const emptyCartState = document.getElementById('emptyCartState');
  const cartContentWrap = document.getElementById('cartContentWrap');

  const subtotalEl = document.getElementById('cartSubtotal');
  const deliveryEl = document.getElementById('cartDelivery');
  const discountLine = document.getElementById('discountLine');
  const discountEl = document.getElementById('cartDiscount');
  const totalEl = document.getElementById('cartTotal');

  const promoInput = document.getElementById('promoCodeInput');
  const applyPromoBtn = document.getElementById('applyPromoBtn');
  const promoStatusEl = document.getElementById('promoStatus');
  const checkoutBtn = document.getElementById('proceedCheckoutBtn');

  function renderCartPage() {
    const cart = getCart();
    const totals = getCartTotals();

    if (cartItemsCountEl) {
      cartItemsCountEl.textContent = `${totals.itemCount} ${totals.itemCount === 1 ? 'item' : 'items'}`;
    }

    if (cart.length === 0) {
      if (emptyCartState) emptyCartState.style.display = 'block';
      if (cartContentWrap) cartContentWrap.style.display = 'none';
      return;
    }

    if (emptyCartState) emptyCartState.style.display = 'none';
    if (cartContentWrap) cartContentWrap.style.display = 'grid';

    // Render table rows
    if (cartTableBody) {
      cartTableBody.innerHTML = cart.map(item => {
        const itemKey = item.cartItemId || item.id;
        const itemTotal = item.price * (item.quantity || 1);

        return `
          <tr class="cart-row" data-key="${itemKey}">
            <td data-label="Product">
              <div class="cart-product-info">
                <img src="${item.image}" alt="${item.name}" class="cart-product-img">
                <div class="cart-product-meta">
                  <h4>${item.name}</h4>
                  ${item.isCustom ? `
                    <p style="color: var(--pink-deep); font-weight: 600;">Size: ${item.customDetails.size}</p>
                    <p>Flavour: ${item.customDetails.flavour} | Frosting: ${item.customDetails.frosting}</p>
                    ${item.customDetails.toppings.length ? `<p>Toppings: ${item.customDetails.toppings.join(', ')}</p>` : ''}
                    ${item.customDetails.message ? `<p style="font-style: italic; color: var(--choco-dark);">Message: "${item.customDetails.message}"</p>` : ''}
                  ` : `
                    <p style="color: var(--text-light);">${item.category ? item.category.toUpperCase() : 'BAKERY DELIGHT'}</p>
                  `}
                </div>
              </div>
            </td>
            <td data-label="Price" style="font-weight: 700; color: var(--choco-dark);">
              ${formatINR(item.price)}
            </td>
            <td data-label="Quantity">
              <div class="qty-control">
                <button type="button" class="qty-btn cart-qty-minus" data-key="${itemKey}">-</button>
                <span class="qty-val">${item.quantity || 1}</span>
                <button type="button" class="qty-btn cart-qty-plus" data-key="${itemKey}">+</button>
              </div>
            </td>
            <td data-label="Subtotal" style="font-weight: 800; font-family: var(--font-serif); font-size: 1.15rem; color: var(--choco-dark);">
              ${formatINR(itemTotal)}
            </td>
            <td data-label="Remove" style="text-align: right;">
              <button type="button" class="btn-remove-item cart-remove-btn" data-key="${itemKey}" title="Remove item">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
              </button>
            </td>
          </tr>
        `;
      }).join('');

      // Quantity Plus & Minus Listeners
      cartTableBody.querySelectorAll('.cart-qty-minus').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const key = e.currentTarget.getAttribute('data-key');
          const cartItem = cart.find(i => (i.cartItemId || i.id) === key);
          if (cartItem) {
            updateCartQty(key, cartItem.quantity - 1);
            renderCartPage();
          }
        });
      });

      cartTableBody.querySelectorAll('.cart-qty-plus').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const key = e.currentTarget.getAttribute('data-key');
          const cartItem = cart.find(i => (i.cartItemId || i.id) === key);
          if (cartItem) {
            updateCartQty(key, cartItem.quantity + 1);
            renderCartPage();
          }
        });
      });

      // Remove Item Listeners
      cartTableBody.querySelectorAll('.cart-remove-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const key = e.currentTarget.getAttribute('data-key');
          removeFromCart(key);
          renderCartPage();
        });
      });
    }

    // Update Totals Summary
    if (subtotalEl) subtotalEl.textContent = formatINR(totals.subtotal);
    if (deliveryEl) {
      if (totals.deliveryFee === 0) {
        deliveryEl.innerHTML = `<span style="color: var(--success); font-weight: 700;">FREE</span>`;
      } else {
        deliveryEl.textContent = formatINR(totals.deliveryFee);
      }
    }

    if (discountLine && discountEl) {
      if (totals.discount > 0) {
        discountLine.style.display = 'flex';
        discountEl.textContent = `- ${formatINR(totals.discount)}`;
      } else {
        discountLine.style.display = 'none';
      }
    }

    if (totalEl) totalEl.textContent = formatINR(totals.total);

    // Show applied promo badge if active
    if (promoStatusEl) {
      if (totals.promo) {
        promoStatusEl.innerHTML = `
          <div style="display: flex; align-items: center; justify-content: space-between; background: #e8f5e9; color: var(--success); padding: 8px 12px; border-radius: var(--radius-sm); font-size: 0.85rem; font-weight: 600; margin-top: 10px;">
            <span>Coupon "${totals.promo.code}" Active</span>
            <button type="button" id="removePromoBtn" style="color: var(--error); cursor: pointer; font-size: 0.8rem; text-decoration: underline;">Remove</button>
          </div>
        `;
        const removeBtn = document.getElementById('removePromoBtn');
        if (removeBtn) {
          removeBtn.addEventListener('click', () => {
            removePromoCode();
            renderCartPage();
          });
        }
      } else {
        promoStatusEl.innerHTML = '';
      }
    }
  }

  // Apply Coupon Button
  if (applyPromoBtn && promoInput) {
    applyPromoBtn.addEventListener('click', () => {
      const val = promoInput.value.trim();
      if (!val) {
        showToast('Coupon Code Required', 'Please enter a valid coupon code.', 'error');
        return;
      }
      applyPromoCode(val);
      promoInput.value = '';
      renderCartPage();
    });
  }

  // Proceed to Checkout
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      const cart = getCart();
      if (cart.length === 0) {
        showToast('Empty Cart', 'Your sweet bag is empty. Please add items to checkout.', 'error');
        return;
      }
      window.location.href = 'checkout.html';
    });
  }

  // Global cart update event listener
  window.addEventListener('cartUpdated', () => {
    renderCartPage();
  });

  // Initial render
  renderCartPage();
});
