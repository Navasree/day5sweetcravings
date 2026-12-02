/**
 * SWEET CRAVINGS - CHECKOUT & ORDER CONFIRMATION
 * Form Validation, Order Summary & Demo Order Processing
 */

document.addEventListener('DOMContentLoaded', () => {
  const checkoutItemsList = document.getElementById('checkoutItemsList');
  const checkoutSubtotal = document.getElementById('checkoutSubtotal');
  const checkoutDelivery = document.getElementById('checkoutDelivery');
  const checkoutDiscountLine = document.getElementById('checkoutDiscountLine');
  const checkoutDiscount = document.getElementById('checkoutDiscount');
  const checkoutTotal = document.getElementById('checkoutTotal');
  const checkoutForm = document.getElementById('checkoutForm');
  const deliveryDateInput = document.getElementById('deliveryDate');
  const confirmationModal = document.getElementById('orderConfirmationModal');

  const cart = getCart();
  const totals = getCartTotals();

  // Redirect if cart is empty
  if (cart.length === 0) {
    const mainWrap = document.querySelector('.checkout-section');
    if (mainWrap) {
      mainWrap.innerHTML = `
        <div class="container text-center" style="padding: 100px 20px;">
          <div style="font-size: 3.5rem; margin-bottom: 20px;">🍰</div>
          <h2 class="title-serif" style="font-size: 2.2rem; margin-bottom: 12px;">Your Cart is Currently Empty</h2>
          <p style="color: var(--text-muted); margin-bottom: 30px;">Add some delicious artisan cakes or treats before checking out.</p>
          <a href="menu.html" class="btn btn-primary btn-lg">Explore Our Menu</a>
        </div>
      `;
    }
    return;
  }

  // Set minimum delivery date to tomorrow
  if (deliveryDateInput) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const dd = String(tomorrow.getDate()).padStart(2, '0');
    deliveryDateInput.min = `${yyyy}-${mm}-${dd}`;
    deliveryDateInput.value = `${yyyy}-${mm}-${dd}`;
  }

  // Render Order Summary Sidebar
  function renderCheckoutSummary() {
    if (checkoutItemsList) {
      checkoutItemsList.innerHTML = cart.map(item => `
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px; padding-bottom: 12px; border-bottom: 1px dashed var(--cream-warm);">
          <div style="display: flex; align-items: center; gap: 12px;">
            <img src="${item.image}" alt="${item.name}" style="width: 48px; height: 48px; border-radius: var(--radius-sm); object-fit: cover;">
            <div>
              <h5 style="font-size: 0.92rem; color: var(--choco-dark); font-weight: 700; line-height: 1.2;">${item.name}</h5>
              <span style="font-size: 0.8rem; color: var(--text-muted);">Qty: ${item.quantity || 1} &bull; ${formatINR(item.price)} each</span>
              ${item.isCustom ? `<span style="display: block; font-size: 0.72rem; color: var(--pink-deep); font-weight: 600;">Custom Design</span>` : ''}
            </div>
          </div>
          <div style="font-weight: 700; color: var(--choco-dark); font-family: var(--font-serif);">
            ${formatINR(item.price * (item.quantity || 1))}
          </div>
        </div>
      `).join('');
    }

    if (checkoutSubtotal) checkoutSubtotal.textContent = formatINR(totals.subtotal);
    if (checkoutDelivery) {
      checkoutDelivery.innerHTML = totals.deliveryFee === 0 
        ? `<span style="color: var(--success); font-weight: 700;">FREE</span>` 
        : formatINR(totals.deliveryFee);
    }

    if (checkoutDiscountLine && checkoutDiscount) {
      if (totals.discount > 0) {
        checkoutDiscountLine.style.display = 'flex';
        checkoutDiscount.textContent = `- ${formatINR(totals.discount)}`;
      } else {
        checkoutDiscountLine.style.display = 'none';
      }
    }

    if (checkoutTotal) checkoutTotal.textContent = formatINR(totals.total);
  }

  renderCheckoutSummary();

  // Form Validation & Order Submission
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let isValid = true;

      // Validate Full Name
      const nameInput = document.getElementById('customerName');
      const nameGroup = nameInput.closest('.form-group');
      if (!nameInput.value.trim() || nameInput.value.trim().length < 3) {
        nameGroup.classList.add('has-error');
        isValid = false;
      } else {
        nameGroup.classList.remove('has-error');
      }

      // Validate Phone (10 digits)
      const phoneInput = document.getElementById('customerPhone');
      const phoneGroup = phoneInput.closest('.form-group');
      const cleanPhone = phoneInput.value.replace(/\D/g, '');
      if (cleanPhone.length < 10) {
        phoneGroup.classList.add('has-error');
        isValid = false;
      } else {
        phoneGroup.classList.remove('has-error');
      }

      // Validate Email
      const emailInput = document.getElementById('customerEmail');
      const emailGroup = emailInput.closest('.form-group');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailInput.value.trim())) {
        emailGroup.classList.add('has-error');
        isValid = false;
      } else {
        emailGroup.classList.remove('has-error');
      }

      // Validate Address
      const addressInput = document.getElementById('deliveryAddress');
      const addressGroup = addressInput.closest('.form-group');
      if (!addressInput.value.trim() || addressInput.value.trim().length < 6) {
        addressGroup.classList.add('has-error');
        isValid = false;
      } else {
        addressGroup.classList.remove('has-error');
      }

      // Validate Date
      const dateGroup = deliveryDateInput.closest('.form-group');
      if (!deliveryDateInput.value) {
        dateGroup.classList.add('has-error');
        isValid = false;
      } else {
        dateGroup.classList.remove('has-error');
      }

      if (!isValid) {
        showToast('Required Fields Missing', 'Please check highlighted fields in the form.', 'error');
        return;
      }

      // Generate Order Record
      const orderId = 'SC-' + Math.floor(10000 + Math.random() * 90000);
      const deliverySlot = document.querySelector('input[name="deliverySlot"]:checked')?.value || 'Morning (9:00 AM - 12:00 PM)';
      const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value || 'Cash on Delivery';

      const orderData = {
        orderId,
        date: new Date().toISOString(),
        customer: {
          name: nameInput.value.trim(),
          phone: phoneInput.value.trim(),
          email: emailInput.value.trim(),
          address: addressInput.value.trim(),
          deliveryDate: deliveryDateInput.value,
          deliverySlot,
          paymentMethod
        },
        items: [...cart],
        totals: { ...totals }
      };

      // Save to localStorage history
      try {
        const orderHistory = JSON.parse(localStorage.getItem('sweet_cravings_orders') || '[]');
        orderHistory.unshift(orderData);
        localStorage.setItem('sweet_cravings_orders', JSON.stringify(orderHistory));
      } catch (err) {
        console.error('Error saving order:', err);
      }

      // Clear current cart
      clearCart();

      // Show Order Confirmation Screen
      displayOrderConfirmation(orderData);
    });
  }

  // Display Order Confirmation Screen
  function displayOrderConfirmation(order) {
    if (!confirmationModal) return;

    confirmationModal.innerHTML = `
      <div class="modal-box" style="max-width: 620px; text-align: center; padding: 40px 30px;">
        <div class="confirm-icon">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <h2 style="font-family: var(--font-serif); font-size: 2.2rem; color: var(--choco-dark); margin-bottom: 8px;">Order Placed Successfully!</h2>
        <p style="color: var(--text-muted); font-size: 1rem; margin-bottom: 18px;">Thank you for your order, ${order.customer.name}! Our pastry chefs are preparing your treats with love.</p>
        
        <div class="confirm-order-id">
          ORDER NUMBER: #${order.orderId}
        </div>

        <div style="background: var(--cream-warm); border-radius: var(--radius-md); padding: 20px; text-align: left; margin-bottom: 24px; font-size: 0.92rem;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
            <span style="color: var(--text-muted);">Delivery Date:</span>
            <strong>${order.customer.deliveryDate} (${order.customer.deliverySlot})</strong>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
            <span style="color: var(--text-muted);">Delivery Address:</span>
            <strong>${order.customer.address}</strong>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
            <span style="color: var(--text-muted);">Payment Method:</span>
            <strong>${order.customer.paymentMethod}</strong>
          </div>
          <div style="display: flex; justify-content: space-between; border-top: 1px dashed var(--cream-border); padding-top: 8px; margin-top: 8px; font-weight: 800; font-size: 1.1rem; color: var(--choco-dark);">
            <span>Total Paid/Due:</span>
            <span style="color: var(--pink-deep);">${formatINR(order.totals.total)}</span>
          </div>
        </div>

        <div style="display: flex; gap: 14px; justify-content: center; flex-wrap: wrap;">
          <button type="button" class="btn btn-secondary" onclick="window.print()">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
            Print Receipt
          </button>
          <a href="index.html" class="btn btn-primary">Return to Home</a>
        </div>
      </div>
    `;

    confirmationModal.classList.add('active');
  }
});
