/**
 * Perfect Printing Solution - Core E-Commerce & Interactive Engine
 * Handles:
 * 1. Live Instant Search with real-time dropdown
 * 2. Client-Side Persistent Cart (LocalStorage)
 * 3. Client-Side Persistent Wishlist (LocalStorage)
 * 4. WhatsApp Direct Order Formatter & Checkout
 * 5. Quick View Product Modal
 * 6. Synchronized Header Counters
 */

(function() {
  'use strict';

  // Helper to get asset prefix (handles root vs subfolder)
  function getPrefix() {
    var path = (window.location.pathname || '').replace(/\\/g, '/');
    if (path.indexOf('/product/') !== -1 || path.indexOf('/category/') !== -1) {
      return '../';
    }
    return '';
  }

  // LocalStorage Keys
  var CART_KEY = 'pps_cart_v1';
  var WISH_KEY = 'pps_wishlist_v1';

  // Load from Storage
  function getCart() {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch(e) {
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCounters();
    renderCartDrawer();
  }

  function getWishlist() {
    try {
      return JSON.parse(localStorage.getItem(WISH_KEY)) || [];
    } catch(e) {
      return [];
    }
  }

  function saveWishlist(wish) {
    localStorage.setItem(WISH_KEY, JSON.stringify(wish));
    updateCounters();
    updateWishlistCardIcons();
    renderWishlistDrawer();
  }

  // Find product in catalog
  function findProduct(id) {
    if (!window.PPS_PRODUCTS) return null;
    for (var i = 0; i < window.PPS_PRODUCTS.length; i++) {
      if (window.PPS_PRODUCTS[i].id === id || window.PPS_PRODUCTS[i].slug === id) {
        return window.PPS_PRODUCTS[i];
      }
    }
    return null;
  }

  // Toast Notification Helper
  function showToast(msg, icon) {
    var toast = document.getElementById('ppsGlobalToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'ppsGlobalToast';
      toast.style.cssText = 'position: fixed; bottom: 28px; right: 28px; z-index: 9999999; background: #111827; color: #fff; padding: 12px 20px; border-radius: 50px; box-shadow: 0 10px 30px rgba(0,0,0,0.25); display: flex; align-items: center; gap: 10px; font-size: 13.5px; font-weight: 500; transform: translateY(100px); opacity: 0; transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);';
      document.body.appendChild(toast);
    }
    icon = icon || '✓';
    toast.innerHTML = '<span style="width: 22px; height: 22px; border-radius: 50%; background: #22c55e; color: #fff; display: inline-flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold;">' + icon + '</span><span>' + msg + '</span>';
    toast.style.transform = 'translateY(0)';
    toast.style.opacity = '1';
    clearTimeout(toast._timer);
    toast._timer = setTimeout(function() {
      toast.style.transform = 'translateY(100px)';
      toast.style.opacity = '0';
    }, 2800);
  }

  // Update Counters in Header
  function updateCounters() {
    var cart = getCart();
    var wish = getWishlist();

    var totalQty = 0;
    for (var i = 0; i < cart.length; i++) {
      totalQty += (cart[i].qty || 1);
    }

    // Header Cart Badge
    var cartBadges = document.querySelectorAll('.header-cart-count, .ph-shopping-cart-simple + span, a[href*="checkout"] span.tw-w-6, a[href*="cart"] span.tw-w-6');
    cartBadges.forEach(function(el) {
      el.textContent = totalQty;
      el.style.display = totalQty > 0 ? 'flex' : 'inline-flex';
    });

    // Header Wishlist Badge
    var wishBadges = document.querySelectorAll('.header-wish-count, .ph-heart-straight + span');
    wishBadges.forEach(function(el) {
      el.textContent = wish.length;
      el.style.display = wish.length > 0 ? 'flex' : 'inline-flex';
    });

    // Mobile Bottom Nav Live Badges
    var mobCartBadge = document.getElementById('ppsMobileNavCartBadge');
    if (mobCartBadge) {
      mobCartBadge.textContent = totalQty;
      mobCartBadge.style.display = totalQty > 0 ? 'flex' : 'none';
    }

    var mobWishBadge = document.getElementById('ppsMobileNavWishBadge');
    if (mobWishBadge) {
      mobWishBadge.textContent = wish.length;
      mobWishBadge.style.display = wish.length > 0 ? 'flex' : 'none';
    }
  }

  // Update Heart Icons on Cards
  function updateWishlistCardIcons() {
    var wish = getWishlist();
    var wishMap = {};
    wish.forEach(function(id) { wishMap[id] = true; });

    var btns = document.querySelectorAll('.pps-wish-btn');
    btns.forEach(function(btn) {
      var pid = btn.getAttribute('data-product-id');
      var icon = btn.querySelector('i');
      if (wishMap[pid]) {
        btn.classList.add('active');
        if (icon) {
          icon.className = 'ph-fill ph-heart text-danger';
        }
      } else {
        btn.classList.remove('active');
        if (icon) {
          icon.className = 'ph ph-heart-straight text-dark';
        }
      }
    });
  }

  // Public Cart Functions
  window.ppsAddToCart = function(productId, qty) {
    qty = parseInt(qty, 10) || 1;
    var prod = findProduct(productId);
    if (!prod) return;

    var cart = getCart();
    var existing = null;
    for (var i = 0; i < cart.length; i++) {
      if (cart[i].id === productId) {
        existing = cart[i];
        break;
      }
    }

    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        id: prod.id,
        slug: prod.slug,
        title: prod.title,
        price: prod.price,
        priceFormatted: prod.priceFormatted,
        image: prod.image,
        qty: qty
      });
    }

    saveCart(cart);
    showToast('Added "' + prod.title + '" to Cart!', '✓');
    openCartDrawer();
  };

  window.ppsUpdateCartQty = function(productId, delta) {
    var cart = getCart();
    for (var i = 0; i < cart.length; i++) {
      if (cart[i].id === productId) {
        cart[i].qty += delta;
        if (cart[i].qty <= 0) {
          cart.splice(i, 1);
        }
        break;
      }
    }
    saveCart(cart);
    renderCartPage();
  };

  window.ppsRemoveFromCart = function(productId) {
    var cart = getCart();
    cart = cart.filter(function(item) { return item.id !== productId; });
    saveCart(cart);
    renderCartPage();
    showToast('Item removed from cart', '✕');
  };

  // Public Wishlist Functions
  window.ppsToggleWishlist = function(productId) {
    var prod = findProduct(productId);
    if (!prod) return;

    var wish = getWishlist();
    var idx = wish.indexOf(productId);
    if (idx === -1) {
      wish.push(productId);
      saveWishlist(wish);
      showToast('Added to Wishlist: ' + prod.title, '❤');
    } else {
      wish.splice(idx, 1);
      saveWishlist(wish);
      showToast('Removed from Wishlist', '✕');
    }
  };

  // Cart Drawer UI
  function createCartDrawer() {
    if (document.getElementById('ppsCartDrawer')) return;

    var prefix = getPrefix();
    var html = `
      <div id="ppsCartDrawerOverlay" class="pps-drawer-overlay" onclick="ppsCloseCartDrawer()"></div>
      <div id="ppsCartDrawer" class="pps-drawer">
        <div class="pps-drawer-header">
          <div class="d-flex align-items-center tw-gap-2">
            <i class="ph-bold ph-shopping-bag tw-text-xl text-main-600"></i>
            <h5 class="mb-0 fw-bold tw-text-lg text-heading">Your Cart</h5>
            <span id="ppsCartItemCountBadge" class="badge bg-main-600 rounded-pill ms-2">0</span>
          </div>
          <button type="button" class="pps-drawer-close" onclick="ppsCloseCartDrawer()">&times;</button>
        </div>

        <div id="ppsCartBody" class="pps-drawer-body">
          <!-- Dynamic Items -->
        </div>

        <div id="ppsCartFooter" class="pps-drawer-footer">
          <div class="d-flex align-items-center justify-content-between mb-2">
            <span class="text-neutral-500 tw-text-sm">Estimated Subtotal:</span>
            <span id="ppsCartSubtotal" class="fw-bold text-heading tw-text-lg">Rs. 0</span>
          </div>
          <div class="d-flex align-items-center justify-content-between mb-3 tw-text-xs text-neutral-400">
            <span>Shipping:</span>
            <span class="text-success fw-semibold">Free Delivery Across Karachi</span>
          </div>

          <div class="tw-mb-3">
            <input type="text" id="ppsOrderCustomerName" class="form-control form-control-sm mb-2 rounded-2" placeholder="Your Name (Optional)">
            <input type="text" id="ppsOrderCustomerCity" class="form-control form-control-sm rounded-2" placeholder="Delivery City (e.g. Karachi)" value="Karachi">
          </div>

          <button type="button" onclick="ppsCheckoutWhatsApp()" 
                  class="btn w-100 rounded-pill tw-py-205 fw-bold d-flex align-items-center justify-content-center tw-gap-2 shadow-sm"
                  style="background: #25D366; color: #ffffff; font-size: 14.5px; border: none;">
            <i class="ph-fill ph-whatsapp-logo tw-text-xl"></i>
            <span>Order via WhatsApp &rarr;</span>
          </button>
        </div>
      </div>
    `;

    var div = document.createElement('div');
    div.innerHTML = html;
    document.body.appendChild(div);
  }

  function renderCartDrawer() {
    var body = document.getElementById('ppsCartBody');
    var badge = document.getElementById('ppsCartItemCountBadge');
    var subtotalEl = document.getElementById('ppsCartSubtotal');
    var footer = document.getElementById('ppsCartFooter');
    if (!body) return;

    var cart = getCart();
    var prefix = getPrefix();
    var total = 0;
    var totalQty = 0;

    if (cart.length === 0) {
      badge.textContent = '0';
      body.innerHTML = `
        <div class="text-center tw-py-12 tw-px-4">
          <div class="tw-w-16 tw-h-16 rounded-circle bg-neutral-100 text-neutral-400 d-inline-flex align-items-center justify-content-center tw-text-3xl tw-mb-4">
            <i class="ph ph-shopping-bag"></i>
          </div>
          <h6 class="fw-bold text-heading mb-2">Your Cart is Empty</h6>
          <p class="text-neutral-400 tw-text-xs tw-mb-6">Explore our packaging, boxes, and custom stationery products.</p>
          <a href="${prefix}index.html" class="btn bg-main-600 text-white rounded-pill tw-py-2 tw-px-5 tw-text-xs fw-semibold">
            Explore Products
          </a>
        </div>
      `;
      if (footer) footer.style.display = 'none';
      return;
    }

    if (footer) footer.style.display = 'block';

    var html = '<div class="d-flex flex-column tw-gap-3">';
    cart.forEach(function(item) {
      var itemTotal = (item.price || 0) * (item.qty || 1);
      total += itemTotal;
      totalQty += item.qty;

      var imgSrc = prefix + item.image;
      html += `
        <div class="pps-cart-item d-flex align-items-center tw-gap-3 p-2 bg-white rounded-3 border border-neutral-100">
          <div class="pps-cart-thumb flex-shrink-0" style="width: 56px; height: 56px; border-radius: 8px; overflow: hidden; background: #f8fafc; border: 1px solid #f1f2f4;">
            <img src="${imgSrc}" alt="${item.title}" style="width: 100%; height: 100%; object-fit: contain;">
          </div>
          <div class="flex-grow-1 min-w-0">
            <h6 class="tw-text-xs fw-bold text-heading mb-1 text-truncate">${item.title}</h6>
            <div class="tw-text-xs text-main-600 fw-semibold">Rs. ${item.price.toLocaleString()}</div>
            <div class="d-flex align-items-center tw-gap-2 tw-mt-1">
              <button type="button" class="pps-qty-btn" onclick="ppsUpdateCartQty('${item.id}', -1)">-</button>
              <span class="tw-text-xs fw-bold px-1">${item.qty}</span>
              <button type="button" class="pps-qty-btn" onclick="ppsUpdateCartQty('${item.id}', 1)">+</button>
            </div>
          </div>
          <div class="text-end flex-shrink-0">
            <div class="tw-text-xs fw-bold text-heading mb-2">Rs. ${itemTotal.toLocaleString()}</div>
            <button type="button" class="pps-remove-btn" onclick="ppsRemoveFromCart('${item.id}')" title="Remove">&times;</button>
          </div>
        </div>
      `;
    });
    html += '</div>';

    body.innerHTML = html;
    badge.textContent = totalQty;
    if (subtotalEl) subtotalEl.textContent = 'Rs. ' + total.toLocaleString();
  }

  window.openCartDrawer = function() {
    createCartDrawer();
    renderCartDrawer();
    var drawer = document.getElementById('ppsCartDrawer');
    var overlay = document.getElementById('ppsCartDrawerOverlay');
    if (drawer) drawer.classList.add('active');
    if (overlay) overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  window.ppsCloseCartDrawer = function() {
    var drawer = document.getElementById('ppsCartDrawer');
    var overlay = document.getElementById('ppsCartDrawerOverlay');
    if (drawer) drawer.classList.remove('active');
    if (overlay) overlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  // WhatsApp Order Submission
  window.ppsCheckoutWhatsApp = function() {
    var cart = getCart();
    if (cart.length === 0) {
      alert('Your cart is empty! Please add products before checking out.');
      return;
    }

    var nameInput = document.getElementById('ppsOrderCustomerName');
    var cityInput = document.getElementById('ppsOrderCustomerCity');
    var name = nameInput ? nameInput.value.trim() : '';
    var city = cityInput ? cityInput.value.trim() : 'Karachi';

    var total = 0;
    var itemsText = '';
    cart.forEach(function(item, idx) {
      var itemTotal = (item.price || 0) * (item.qty || 1);
      total += itemTotal;
      itemsText += `\n📦 *${idx + 1}. ${item.title}*\n` +
                   `   • Quantity: ${item.qty} units\n` +
                   `   • Unit Rate: Rs. ${item.price.toLocaleString()}\n` +
                   `   • Subtotal: Rs. ${itemTotal.toLocaleString()}\n`;
    });

    var msg = `*🛍️ NEW ORDER INQUIRY - PERFECT PRINTING SOLUTION*\n` +
              `====================================\n` +
              `Hi Perfect Printing team, I would like to order the following products from your website:\n` +
              itemsText +
              `\n====================================\n` +
              `*💰 ESTIMATED TOTAL: Rs. ${total.toLocaleString()}*\n` +
              `====================================\n` +
              `👤 Customer Name: ${name || 'N/A'}\n` +
              `📍 Delivery City: ${city || 'Karachi'}\n` +
              `💬 Note: Please verify stock and send invoice / production timeline.\n` +
              `🌐 Sent via PerfectPrintingSolution.com`;

    var encoded = encodeURIComponent(msg);
    var waUrl = `https://api.whatsapp.com/send?phone=923072920710&text=${encoded}`;
    window.open(waUrl, '_blank');
  };

  // Wishlist Drawer UI
  function createWishlistDrawer() {
    if (document.getElementById('ppsWishlistDrawer')) return;

    var prefix = getPrefix();
    var html = `
      <div id="ppsWishDrawerOverlay" class="pps-drawer-overlay" onclick="ppsCloseWishlistDrawer()"></div>
      <div id="ppsWishlistDrawer" class="pps-drawer">
        <div class="pps-drawer-header">
          <div class="d-flex align-items-center tw-gap-2">
            <i class="ph-fill ph-heart tw-text-xl text-danger"></i>
            <h5 class="mb-0 fw-bold tw-text-lg text-heading">Your Wishlist</h5>
            <span id="ppsWishItemCountBadge" class="badge bg-danger rounded-pill ms-2">0</span>
          </div>
          <button type="button" class="pps-drawer-close" onclick="ppsCloseWishlistDrawer()">&times;</button>
        </div>

        <div id="ppsWishBody" class="pps-drawer-body">
          <!-- Dynamic Items -->
        </div>
      </div>
    `;

    var div = document.createElement('div');
    div.innerHTML = html;
    document.body.appendChild(div);
  }

  function renderWishlistDrawer() {
    var body = document.getElementById('ppsWishBody');
    var badge = document.getElementById('ppsWishItemCountBadge');
    if (!body) return;

    var wish = getWishlist();
    var prefix = getPrefix();

    badge.textContent = wish.length;

    if (wish.length === 0) {
      body.innerHTML = `
        <div class="text-center tw-py-12 tw-px-4">
          <div class="tw-w-16 tw-h-16 rounded-circle bg-neutral-100 text-neutral-400 d-inline-flex align-items-center justify-content-center tw-text-3xl tw-mb-4">
            <i class="ph ph-heart"></i>
          </div>
          <h6 class="fw-bold text-heading mb-2">Your Wishlist is Empty</h6>
          <p class="text-neutral-400 tw-text-xs tw-mb-6">Save your favorite custom packaging and stationery designs.</p>
        </div>
      `;
      return;
    }

    var html = '<div class="d-flex flex-column tw-gap-3">';
    wish.forEach(function(pid) {
      var prod = findProduct(pid);
      if (!prod) return;

      var imgSrc = prefix + prod.image;
      html += `
        <div class="pps-cart-item d-flex align-items-center tw-gap-3 p-2 bg-white rounded-3 border border-neutral-100">
          <div class="pps-cart-thumb flex-shrink-0" style="width: 56px; height: 56px; border-radius: 8px; overflow: hidden; background: #f8fafc; border: 1px solid #f1f2f4;">
            <img src="${imgSrc}" alt="${prod.title}" style="width: 100%; height: 100%; object-fit: contain;">
          </div>
          <div class="flex-grow-1 min-w-0">
            <h6 class="tw-text-xs fw-bold text-heading mb-1 text-truncate">${prod.title}</h6>
            <div class="tw-text-xs text-main-600 fw-semibold">${prod.priceFormatted}</div>
            <div class="d-flex align-items-center tw-gap-2 tw-mt-2">
              <button type="button" class="btn btn-xs bg-main-600 text-white rounded-pill tw-py-1 tw-px-3 tw-text-xs fw-semibold" onclick="ppsAddToCart('${prod.id}', 1)">
                Add to Cart
              </button>
            </div>
          </div>
          <div class="text-end flex-shrink-0">
            <button type="button" class="pps-remove-btn" onclick="ppsToggleWishlist('${prod.id}')" title="Remove">&times;</button>
          </div>
        </div>
      `;
    });
    html += '</div>';

    body.innerHTML = html;
  }

  window.openWishlistDrawer = function() {
    createWishlistDrawer();
    renderWishlistDrawer();
    var drawer = document.getElementById('ppsWishlistDrawer');
    var overlay = document.getElementById('ppsWishDrawerOverlay');
    if (drawer) drawer.classList.add('active');
    if (overlay) overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  window.ppsCloseWishlistDrawer = function() {
    var drawer = document.getElementById('ppsWishlistDrawer');
    var overlay = document.getElementById('ppsWishDrawerOverlay');
    if (drawer) drawer.classList.remove('remove');
    if (drawer) drawer.classList.remove('active');
    if (overlay) overlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  // Quick View Modal
  window.ppsQuickView = function(productId) {
    var prod = findProduct(productId);
    if (!prod) return;

    var prefix = getPrefix();
    var modal = document.getElementById('ppsQuickViewModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'ppsQuickViewModal';
      modal.className = 'modal fade';
      modal.tabIndex = -1;
      modal.innerHTML = `
        <div class="modal-dialog modal-dialog-centered modal-lg">
          <div class="modal-content rounded-4 border-0 shadow-lg overflow-hidden">
            <div class="modal-body p-0 position-relative">
              <button type="button" class="btn-close position-absolute top-0 end-0 tw-m-4 z-3" data-bs-dismiss="modal"></button>
              <div class="row g-0">
                <div class="col-md-6 bg-neutral-50 d-flex align-items-center justify-content-center p-4">
                  <img id="ppsQvImage" src="" alt="" class="img-fluid object-fit-contain" style="max-height: 280px;">
                </div>
                <div class="col-md-6 p-4 p-lg-5 d-flex flex-column justify-content-between">
                  <div>
                    <span id="ppsQvCategory" class="badge bg-main-50 text-main-600 rounded-pill tw-px-3 tw-py-1 tw-text-xs fw-bold text-uppercase tw-mb-2"></span>
                    <h4 id="ppsQvTitle" class="fw-bold text-heading tw-mb-3"></h4>
                    <div class="d-flex align-items-baseline tw-gap-3 tw-mb-3">
                      <del id="ppsQvOrigPrice" class="text-neutral-400 tw-text-sm"></del>
                      <span id="ppsQvPrice" class="tw-text-2xl fw-bold text-main-600"></span>
                    </div>
                    <p id="ppsQvDesc" class="text-neutral-500 tw-text-xs leading-relaxed tw-mb-4"></p>
                  </div>

                  <div>
                    <div class="d-flex align-items-center tw-gap-3 tw-mb-3">
                      <button type="button" id="ppsQvAddToCartBtn" class="btn bg-main-600 text-white rounded-pill tw-py-205 flex-grow-1 fw-bold tw-text-sm shadow-sm">
                        Add to Cart
                      </button>
                      <button type="button" id="ppsQvWishBtn" class="btn btn-outline-danger rounded-circle tw-w-10 tw-h-10 d-flex align-items-center justify-content-center">
                        <i class="ph ph-heart"></i>
                      </button>
                    </div>
                    <a id="ppsQvDetailLink" href="#" class="tw-text-xs text-neutral-500 hover-text-main-600 fw-semibold text-decoration-none d-inline-flex align-items-center tw-gap-1">
                      <span>View Full Specifications & Pricing Table &rarr;</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
    }

    document.getElementById('ppsQvImage').src = prefix + prod.image;
    document.getElementById('ppsQvCategory').textContent = prod.category;
    document.getElementById('ppsQvTitle').textContent = prod.title;
    document.getElementById('ppsQvOrigPrice').textContent = prod.originalPriceFormatted;
    document.getElementById('ppsQvPrice').textContent = prod.priceFormatted;
    document.getElementById('ppsQvDesc').textContent = prod.desc;
    document.getElementById('ppsQvDetailLink').href = prefix + prod.url;

    var addBtn = document.getElementById('ppsQvAddToCartBtn');
    addBtn.onclick = function() {
      ppsAddToCart(prod.id, 1);
      var bsModal = bootstrap.Modal.getInstance(modal);
      if (bsModal) bsModal.hide();
    };

    var wishBtn = document.getElementById('ppsQvWishBtn');
    wishBtn.onclick = function() {
      ppsToggleWishlist(prod.id);
    };

    var bsModal = new bootstrap.Modal(modal);
    bsModal.show();
  };

  // Live Instant Search Implementation
  function initLiveSearch() {
    var searchInputs = document.querySelectorAll('input[placeholder*="looking for"]');
    var prefix = getPrefix();

    searchInputs.forEach(function(input) {
      var form = input.closest('form');
      if (!form) return;

      form.classList.add('position-relative');

      // Create Dropdown Container
      var drop = document.createElement('div');
      drop.className = 'pps-search-dropdown shadow-lg bg-white border border-neutral-200 rounded-4 overflow-hidden';
      drop.style.cssText = 'position: absolute; top: calc(100% + 8px); left: 0; width: 100%; max-height: 420px; overflow-y: auto; z-index: 999999; display: none; padding: 8px 0;';
      form.appendChild(drop);

      function doSearch(q) {
        q = q.trim().toLowerCase();
        if (!q || !window.PPS_PRODUCTS) {
          drop.style.display = 'none';
          return;
        }

        var matches = window.PPS_PRODUCTS.filter(function(p) {
          return p.title.toLowerCase().indexOf(q) !== -1 ||
                 p.category.toLowerCase().indexOf(q) !== -1 ||
                 (p.desc && p.desc.toLowerCase().indexOf(q) !== -1);
        });

        if (matches.length === 0) {
          drop.innerHTML = `
            <div class="tw-p-4 text-center">
              <span class="tw-text-xs text-neutral-400 d-block mb-2">No matching products found for "<strong>${q}</strong>"</span>
              <a href="https://api.whatsapp.com/send?phone=923072920710&text=Hi%20Perfect%20Printing%20team,%20I%20am%20looking%20for%20${encodeURIComponent(q)}" 
                 target="_blank" class="btn btn-sm btn-success rounded-pill tw-py-1 tw-px-3 tw-text-xs fw-semibold">
                Ask via WhatsApp Directly
              </a>
            </div>
          `;
          drop.style.display = 'block';
          return;
        }

        var html = '<div class="tw-px-3 tw-py-1 tw-text-xs text-neutral-400 fw-bold border-bottom">FOUND ' + matches.length + ' PRODUCTS</div>';
        matches.slice(0, 6).forEach(function(p) {
          var prodImg = prefix + p.image;
          var prodUrl = prefix + p.url;
          html += `
            <a href="${prodUrl}" class="pps-search-item d-flex align-items-center tw-gap-3 tw-px-3 tw-py-2 text-decoration-none border-bottom border-neutral-100 hover-bg-neutral-50 transition-all">
              <div class="flex-shrink-0" style="width: 44px; height: 44px; border-radius: 6px; overflow: hidden; background: #f8fafc; border: 1px solid #f0f0f0;">
                <img src="${prodImg}" alt="${p.title}" style="width: 100%; height: 100%; object-fit: contain;">
              </div>
              <div class="flex-grow-1 min-w-0">
                <span class="badge bg-neutral-100 text-neutral-600 rounded-pill tw-text-2xs fw-bold tw-mb-1">${p.category}</span>
                <h6 class="tw-text-xs fw-bold text-heading mb-0 text-truncate">${p.title}</h6>
              </div>
              <div class="text-end flex-shrink-0">
                <span class="tw-text-xs fw-bold text-main-600">${p.priceFormatted}</span>
                <span class="d-block tw-text-2xs text-neutral-400">From</span>
              </div>
            </a>
          `;
        });

        if (matches.length > 6) {
          html += `
            <div class="tw-p-2 text-center bg-neutral-50">
              <a href="${prefix}bulk-order.html" class="tw-text-xs text-main-600 fw-bold text-decoration-none">
                View all results & Request Bulk Quote &rarr;
              </a>
            </div>
          `;
        }

        drop.innerHTML = html;
        drop.style.display = 'block';
      }

      input.addEventListener('input', function() {
        doSearch(input.value);
      });

      input.addEventListener('focus', function() {
        if (input.value.trim().length > 0) {
          doSearch(input.value);
        }
      });

      form.addEventListener('submit', function(e) {
        e.preventDefault();
        var q = input.value.trim();
        if (q) {
          var first = window.PPS_PRODUCTS.find(function(p) {
            return p.title.toLowerCase().indexOf(q.toLowerCase()) !== -1;
          });
          if (first) {
            window.location.href = prefix + first.url;
          } else {
            doSearch(q);
          }
        }
      });

      // Close when clicking outside
      document.addEventListener('click', function(e) {
        if (!form.contains(e.target)) {
          drop.style.display = 'none';
        }
      });
    });
  }

  // Hook Header Wishlist & Cart click triggers
  function initHeaderButtons() {
    // Header cart trigger
    var cartTriggers = document.querySelectorAll('a[href*="checkout"], a[href*="cart"], .header-cart-btn');
    cartTriggers.forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        openCartDrawer();
      });
    });

    // Header wishlist trigger
    var wishTriggers = document.querySelectorAll('.header-wish-btn, a > i.ph-heart-straight, a:has(i.ph-heart-straight)');
    wishTriggers.forEach(function(btn) {
      var link = btn.closest('a');
      if (link && link.getAttribute('href') === 'javascript:void(0)') {
        link.addEventListener('click', function(e) {
          e.preventDefault();
          openWishlistDrawer();
        });
      }
    });
  }

  window.ppsAddToCartCurrentProduct = function() {
    var path = window.location.pathname;
    var filename = path.substring(path.lastIndexOf('/') + 1).replace('.html', '');
    var qtySelect = document.getElementById('prod-qty');
    var qty = 1;
    if (qtySelect) {
      var match = qtySelect.value.match(/(\d+)/);
      if (match) qty = parseInt(match[1], 10) || 1;
    }
    ppsAddToCart(filename, qty);
  };

  window.ppsToggleWishlistCurrentProduct = function() {
    var path = window.location.pathname;
    var filename = path.substring(path.lastIndexOf('/') + 1).replace('.html', '');
    ppsToggleWishlist(filename);
  };

  // Dedicated Cart Page Renderer (for cart.html)
  function renderCartPage() {
    var tableBody = document.getElementById('ppsCartPageTableBody');
    var subtotalEl = document.getElementById('ppsCartPageSubtotal');
    var totalEl = document.getElementById('ppsCartPageTotal');
    if (!tableBody) return;

    var cart = getCart();
    var prefix = getPrefix();
    var total = 0;

    if (cart.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="5" class="py-5 text-center text-neutral-500">
            <div class="tw-py-8">
              <i class="ph ph-shopping-bag tw-text-5xl text-neutral-300 d-block tw-mb-3"></i>
              <h5 class="fw-bold text-heading tw-mb-2">Your Shopping Cart is Empty</h5>
              <p class="text-neutral-400 tw-text-xs tw-mb-5">You haven't added any products to your cart yet.</p>
              <a href="${prefix}index.html" class="btn bg-main-600 text-white rounded-pill tw-py-205 tw-px-6 tw-text-xs fw-bold">
                Browse Printing Catalog
              </a>
            </div>
          </td>
        </tr>
      `;
      if (subtotalEl) subtotalEl.textContent = 'Rs. 0';
      if (totalEl) totalEl.textContent = 'Rs. 0';
      return;
    }

    var html = '';
    cart.forEach(function(item) {
      var itemTotal = (item.price || 0) * (item.qty || 1);
      total += itemTotal;
      var imgSrc = prefix + item.image;
      var prodUrl = prefix + (item.url || ('product/' + item.slug + '.html'));

      html += `
        <tr>
          <td class="py-4 border-bottom border-neutral-200">
            <button type="button" class="pps-remove-btn" onclick="ppsRemoveFromCart('${item.id}')" title="Remove item">
              <i class="ph ph-x"></i>
            </button>
          </td>
          <td class="py-4 border-bottom border-neutral-200">
            <div class="d-flex align-items-center tw-gap-4">
              <span class="tw-w-16 tw-h-16 rounded-3 bg-neutral-50 border border-neutral-100 d-flex align-items-center justify-content-center overflow-hidden flex-shrink-0">
                <img src="${imgSrc}" alt="${item.title}" class="img-fluid object-fit-contain" style="max-height: 52px;">
              </span>
              <a href="${prodUrl}" class="tw-text-base text-heading fw-bold text-decoration-none hover-text-main-600">
                ${item.title}
              </a>
            </div>
          </td>
          <td class="py-4 border-bottom border-neutral-200 text-center">
            <span class="text-heading tw-text-base fw-medium">Rs. ${(item.price || 0).toLocaleString()}</span>
          </td>
          <td class="py-4 border-bottom border-neutral-200 text-center">
            <div class="border border-neutral-200 tw-h-11 tw-rounded-md d-inline-flex align-items-center py-2 tw-px-3 tw-gap-4">
              <button type="button" class="text-heading hover-text-main-600 border-0 bg-transparent" onclick="ppsUpdateCartQty('${item.id}', -1)">
                <i class="ph-bold ph-minus"></i>
              </button>
              <span class="text-heading fw-bold tw-w-8 text-center">${item.qty}</span>
              <button type="button" class="text-heading hover-text-main-600 border-0 bg-transparent" onclick="ppsUpdateCartQty('${item.id}', 1)">
                <i class="ph-bold ph-plus"></i>
              </button>
            </div>
          </td>
          <td class="py-4 border-bottom border-neutral-200 text-end">
            <span class="text-heading tw-text-base fw-bold">Rs. ${itemTotal.toLocaleString()}</span>
          </td>
        </tr>
      `;
    });

    tableBody.innerHTML = html;
    if (subtotalEl) subtotalEl.textContent = 'Rs. ' + total.toLocaleString();
    if (totalEl) totalEl.textContent = 'Rs. ' + total.toLocaleString();
  }

  // Dedicated Checkout Page Renderer (for checkout.html)
  function renderCheckoutPage() {
    var listEl = document.getElementById('ppsCheckoutOrderList');
    var subtotalEl = document.getElementById('ppsCheckoutSubtotal');
    var totalEl = document.getElementById('ppsCheckoutTotal');
    if (!listEl) return;

    var cart = getCart();
    var prefix = getPrefix();
    var total = 0;

    if (cart.length === 0) {
      listEl.innerHTML = `
        <div class="p-4 text-center text-neutral-400 tw-text-sm">
          Your cart is currently empty. <a href="${prefix}index.html" class="text-main-600 fw-bold">Shop products</a>
        </div>
      `;
      if (subtotalEl) subtotalEl.textContent = 'Rs. 0';
      if (totalEl) totalEl.textContent = 'Rs. 0';
      return;
    }

    var html = '';
    cart.forEach(function(item) {
      var itemTotal = (item.price || 0) * (item.qty || 1);
      total += itemTotal;
      html += `
        <div class="d-flex justify-content-between border-bottom border-neutral-100 tw-py-4 tw-px-5">
          <span class="tw-text-sm text-heading fw-semibold">
            ${item.title} <span class="text-neutral-400">× ${item.qty}</span>
          </span>
          <span class="tw-text-sm text-heading fw-bold">
            Rs. ${itemTotal.toLocaleString()}
          </span>
        </div>
      `;
    });

    listEl.innerHTML = html;
    if (subtotalEl) subtotalEl.textContent = 'Rs. ' + total.toLocaleString();
    if (totalEl) totalEl.textContent = 'Rs. ' + total.toLocaleString();
  }

  // Floating WhatsApp Quick Support Widget (Official Circular Button)
  function initFloatingWhatsApp() {
    if (document.getElementById('ppsFloatingWaWidget')) return;

    var widget = document.createElement('a');
    widget.id = 'ppsFloatingWaWidget';
    widget.className = 'pps-floating-wa-widget';
    widget.href = 'https://api.whatsapp.com/send?phone=923072920710&text=Hello%20Perfect%20Printing%20team,%20I%20have%20an%20urgent%20inquiry.';
    widget.target = '_blank';
    widget.rel = 'noopener noreferrer';
    widget.title = 'Chat on WhatsApp (+92 307 2920710)';
    widget.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" style="width: 30px; height: 30px; fill: #ffffff; display: block;"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg>';
    document.body.appendChild(widget);
  }

  // Mobile App-Style Bottom Navigation Bar
  function initMobileBottomNav() {
    if (document.getElementById('ppsMobileBottomNav')) return;

    var prefix = getPrefix();
    var currentPath = (window.location.pathname || '').toLowerCase();
    var isHome = currentPath.endsWith('index.html') || currentPath.endsWith('/') || currentPath.indexOf('index') !== -1 || (currentPath.indexOf('about') === -1 && currentPath.indexOf('shop') === -1 && currentPath.indexOf('category') === -1 && currentPath.indexOf('contact') === -1 && currentPath.indexOf('cart') === -1 && currentPath.indexOf('checkout') === -1 && currentPath.indexOf('blog') === -1 && currentPath.indexOf('clients') === -1);
    var isShop = currentPath.indexOf('shop') !== -1 || currentPath.indexOf('category') !== -1 || currentPath.indexOf('product') !== -1;

    var nav = document.createElement('nav');
    nav.id = 'ppsMobileBottomNav';
    nav.className = 'pps-mobile-bottom-nav';
    nav.setAttribute('aria-label', 'Mobile Navigation');
    nav.innerHTML = `
      <a href="${prefix}index.html" class="pps-mob-nav-item ${isHome ? 'active' : ''}">
        <div class="pps-mob-nav-icon">
          <i class="ph-bold ph-house"></i>
        </div>
        <span class="pps-mob-nav-label">Home</span>
      </a>

      <a href="javascript:void(0)" class="pps-mob-nav-item ${isShop ? 'active' : ''}" id="ppsMobNavCategoriesBtn">
        <div class="pps-mob-nav-icon">
          <i class="ph-bold ph-squares-four"></i>
        </div>
        <span class="pps-mob-nav-label">Categories</span>
      </a>

      <a href="https://api.whatsapp.com/send?phone=923072920710&text=Hello%20Perfect%20Printing%20team,%20I%20need%20an%20instant%20quote." target="_blank" rel="noopener noreferrer" class="pps-mob-nav-item pps-mob-nav-center">
        <div class="pps-mob-nav-center-circle">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" style="width: 22px; height: 22px; fill: #ffffff; display: block;">
            <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
          </svg>
        </div>
        <span class="pps-mob-nav-label">Quote</span>
      </a>

      <a href="javascript:void(0)" class="pps-mob-nav-item" id="ppsMobNavWishBtn">
        <div class="pps-mob-nav-icon position-relative">
          <i class="ph-bold ph-heart"></i>
          <span id="ppsMobileNavWishBadge" class="pps-mob-badge">0</span>
        </div>
        <span class="pps-mob-nav-label">Wishlist</span>
      </a>

      <a href="javascript:void(0)" class="pps-mob-nav-item" id="ppsMobNavCartBtn">
        <div class="pps-mob-nav-icon position-relative">
          <i class="ph-bold ph-shopping-bag"></i>
          <span id="ppsMobileNavCartBadge" class="pps-mob-badge">0</span>
        </div>
        <span class="pps-mob-nav-label">Cart</span>
      </a>
    `;

    document.body.appendChild(nav);

    var wishBtn = document.getElementById('ppsMobNavWishBtn');
    if (wishBtn) {
      wishBtn.addEventListener('click', function(e) {
        e.preventDefault();
        openWishlistDrawer();
      });
    }

    var cartBtn = document.getElementById('ppsMobNavCartBtn');
    if (cartBtn) {
      cartBtn.addEventListener('click', function(e) {
        e.preventDefault();
        openCartDrawer();
      });
    }

    var catBtn = document.getElementById('ppsMobNavCategoriesBtn');
    if (catBtn) {
      catBtn.addEventListener('click', function(e) {
        e.preventDefault();
        var mobileToggle = document.querySelector('.toggle-mobileMenu');
        if (mobileToggle) {
          mobileToggle.click();
        } else {
          window.location.href = prefix + 'shop.html';
        }
      });
    }

    updateCounters();
  }

  // Initialize everything when DOM ready
  document.addEventListener('DOMContentLoaded', function() {
    createCartDrawer();
    createWishlistDrawer();
    updateCounters();
    updateWishlistCardIcons();
    initLiveSearch();
    initHeaderButtons();
    renderCartPage();
    renderCheckoutPage();
    initFloatingWhatsApp();
    initMobileBottomNav();
  });

})();
