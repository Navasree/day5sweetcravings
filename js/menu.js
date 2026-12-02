/**
 * SWEET CRAVINGS - MENU PAGE JAVASCRIPT
 * Live Filtering, Search, Sorting & Quick View Modal
 */

document.addEventListener('DOMContentLoaded', () => {
  const menuGrid = document.getElementById('menuGrid');
  const searchInput = document.getElementById('menuSearch');
  const sortSelect = document.getElementById('menuSort');
  const filterChips = document.querySelectorAll('.filter-chip');
  const activeCountEl = document.getElementById('activeFilterCount');

  let currentCategory = 'all';
  let currentSearch = '';
  let currentSort = 'featured';

  // Check URL parameters for initial category filter (e.g., menu.html?category=cupcakes)
  const urlParams = new URLSearchParams(window.location.search);
  const paramCat = urlParams.get('category');
  if (paramCat) {
    currentCategory = paramCat;
    filterChips.forEach(chip => {
      if (chip.getAttribute('data-category') === paramCat) {
        chip.classList.add('active');
      } else {
        chip.classList.remove('active');
      }
    });
  }

  // Render products into the grid
  function renderMenu() {
    if (!menuGrid) return;

    let filtered = BAKERY_PRODUCTS.filter(product => {
      const matchCat = currentCategory === 'all' || product.category === currentCategory;
      const matchSearch = product.name.toLowerCase().includes(currentSearch.toLowerCase()) ||
                          product.description.toLowerCase().includes(currentSearch.toLowerCase()) ||
                          product.categoryName.toLowerCase().includes(currentSearch.toLowerCase());
      return matchCat && matchSearch;
    });

    // Sorting
    if (currentSort === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (currentSort === 'name-asc') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else if (currentSort === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    if (activeCountEl) {
      activeCountEl.textContent = `${filtered.length} Delicious Treats Found`;
    }

    if (filtered.length === 0) {
      menuGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px;">
          <div style="font-size: 3rem; margin-bottom: 14px;">🧁</div>
          <h3 style="font-family: var(--font-serif); font-size: 1.8rem; margin-bottom: 8px;">No Bakery Delights Found</h3>
          <p style="color: var(--text-muted); margin-bottom: 24px;">Try tweaking your search or browsing another sweet category.</p>
          <button class="btn btn-primary" id="resetFiltersBtn">View All Products</button>
        </div>
      `;
      const resetBtn = document.getElementById('resetFiltersBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          currentCategory = 'all';
          currentSearch = '';
          if (searchInput) searchInput.value = '';
          filterChips.forEach(c => c.classList.remove('active'));
          const allChip = document.querySelector('.filter-chip[data-category="all"]');
          if (allChip) allChip.classList.add('active');
          renderMenu();
        });
      }
      return;
    }

    menuGrid.innerHTML = filtered.map(product => `
      <div class="product-card" data-id="${product.id}">
        <div class="card-image-wrap">
          <img src="${product.image}" alt="${product.name}" class="card-image" loading="lazy">
          ${product.badge ? `<span class="card-badge ${product.badge === 'Bestseller' ? 'popular' : ''}">${product.badge}</span>` : ''}
        </div>
        <div class="card-content">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
            <span class="card-category">${product.categoryName}</span>
            <span style="display: flex; align-items: center; gap: 4px; font-size: 0.82rem; font-weight: 700; color: #f4a261;">
              ★ ${product.rating} <span style="color: var(--text-light); font-weight: 400;">(${product.reviews})</span>
            </span>
          </div>
          <h3 class="card-title">${product.name}</h3>
          <p class="card-desc">${product.description}</p>
          <div class="card-footer">
            <div class="card-price">${formatINR(product.price)}</div>
            <div style="display: flex; gap: 8px;">
              <button type="button" class="btn btn-secondary btn-sm btn-quick-view" data-id="${product.id}" title="Quick View">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              </button>
              <button type="button" class="btn btn-primary btn-sm btn-add-cart" data-id="${product.id}">
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    `).join('');

    // Attach Add to Cart event listeners
    menuGrid.querySelectorAll('.btn-add-cart').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        const prod = BAKERY_PRODUCTS.find(p => p.id === id);
        if (prod) {
          addToCart(prod, 1);
        }
      });
    });

    // Attach Quick View event listeners
    menuGrid.querySelectorAll('.btn-quick-view').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        openQuickViewModal(id);
      });
    });
  }

  // Filter Chips Click Event
  filterChips.forEach(chip => {
    chip.addEventListener('click', () => {
      filterChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      currentCategory = chip.getAttribute('data-category');
      renderMenu();
    });
  });

  // Search Input Event
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentSearch = e.target.value.trim();
      renderMenu();
    });
  }

  // Sort Select Event
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      currentSort = e.target.value;
      renderMenu();
    });
  }

  // Quick View Modal
  function openQuickViewModal(productId) {
    const product = BAKERY_PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    let modal = document.getElementById('quickViewModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'quickViewModal';
      modal.className = 'modal-overlay';
      document.body.appendChild(modal);
    }

    modal.innerHTML = `
      <div class="modal-box" style="max-width: 720px; padding: 0; overflow: hidden;">
        <button class="modal-close" id="modalCloseBtn" aria-label="Close modal">&times;</button>
        <div style="display: grid; grid-template-columns: 1fr 1.1fr;">
          <div style="height: 100%; min-height: 320px; background: var(--cream-warm);">
            <img src="${product.image}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover;">
          </div>
          <div style="padding: 32px; display: flex; flex-direction: column;">
            <span style="font-size: 0.8rem; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: var(--caramel); margin-bottom: 6px;">${product.categoryName}</span>
            <h3 style="font-family: var(--font-serif); font-size: 1.6rem; color: var(--choco-dark); margin-bottom: 8px;">${product.name}</h3>
            <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 14px;">
              <span style="color: #f4a261; font-weight: 700;">★ ${product.rating}</span>
              <span style="color: var(--text-light); font-size: 0.85rem;">(${product.reviews} reviews)</span>
              ${product.servings ? `<span style="background: var(--pink-soft); color: var(--choco-dark); font-size: 0.75rem; padding: 2px 8px; border-radius: 4px; font-weight: 600;">${product.servings}</span>` : ''}
            </div>
            <p style="font-size: 0.92rem; color: var(--text-muted); line-height: 1.6; margin-bottom: 18px;">${product.description}</p>
            
            <div style="margin-bottom: 20px;">
              <strong style="display: block; font-size: 0.82rem; text-transform: uppercase; color: var(--choco-dark); margin-bottom: 6px; letter-spacing: 0.5px;">Premium Ingredients:</strong>
              <div style="display: flex; flex-wrap: wrap; gap: 6px;">
                ${product.ingredients.map(ing => `<span style="background: var(--cream-warm); font-size: 0.78rem; padding: 3px 10px; border-radius: var(--radius-full); color: var(--choco-rich);">${ing}</span>`).join('')}
              </div>
            </div>

            <div style="display: flex; align-items: center; justify-content: space-between; margin-top: auto; padding-top: 18px; border-top: 1px dashed var(--cream-border);">
              <div style="font-family: var(--font-serif); font-size: 1.6rem; font-weight: 800; color: var(--choco-dark);">${formatINR(product.price)}</div>
              <div style="display: flex; align-items: center; gap: 12px;">
                <div class="qty-control">
                  <button type="button" class="qty-btn" id="modalQtyMinus">-</button>
                  <span class="qty-val" id="modalQtyVal">1</span>
                  <button type="button" class="qty-btn" id="modalQtyPlus">+</button>
                </div>
                <button type="button" class="btn btn-primary" id="modalAddToCart">Add to Cart</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    modal.classList.add('active');

    let modalQty = 1;
    const qtyValEl = modal.querySelector('#modalQtyVal');
    modal.querySelector('#modalQtyMinus').addEventListener('click', () => {
      if (modalQty > 1) {
        modalQty--;
        qtyValEl.textContent = modalQty;
      }
    });
    modal.querySelector('#modalQtyPlus').addEventListener('click', () => {
      modalQty++;
      qtyValEl.textContent = modalQty;
    });

    modal.querySelector('#modalAddToCart').addEventListener('click', () => {
      addToCart(product, modalQty);
      modal.classList.remove('active');
    });

    const closeModal = () => modal.classList.remove('active');
    modal.querySelector('#modalCloseBtn').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  // Initial render
  renderMenu();
});
