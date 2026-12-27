// Shared shell, cart state (localStorage: ms_b_cart_v2), modals, and page renderers
(function () {
  "use strict";

  const CART_STORAGE_KEY = "ms_b_cart_v2";
  const cart = new Map();
  let multiplierValue = 2;
  let checkoutDoneRef = null;
  let checkoutSnapshot = null;
  let toastTimer = null;
  let lastFocusedEl = null;
  let lastBadgeCount = -1;

  const pageId = document.body.dataset.page || "home";

  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return;
      parsed.forEach(item => {
        if (!item || !item.key || !(Number(item.qty) > 0)) return;
        const qty = Math.max(1, Math.min(999, Math.round(Number(item.qty))));
        if (item.key.startsWith("sku:")) {
          const sku = MS_BY_ID[item.key.slice(4)];
          if (!sku) return;
          cart.set(item.key, {
            key: item.key,
            type: "Object",
            id: sku.id,
            name: sku.name,
            price: sku.price,
            image: sku.image,
            qty,
          });
        } else if (item.key.startsWith("suite:")) {
          const kit = MS_SUITE_BY_ID[item.key.slice(6)];
          if (!kit) return;
          cart.set(item.key, {
            key: item.key,
            type: "Suite",
            id: kit.roman,
            name: kit.name,
            price: kit.bundle_price,
            image: kit.hero_image,
            qty,
          });
        } else if (Number.isFinite(Number(item.price))) {
          cart.set(item.key, {
            key: item.key,
            type: item.type,
            id: item.id,
            name: item.name,
            price: Number(item.price),
            image: item.image || "",
            qty,
          });
        }
      });
    } catch (_) {}
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(Array.from(cart.values())));
    } catch (_) {}
  }

  function getTotalItemCount() {
    let total = 0;
    cart.forEach(item => { total += item.qty; });
    return total;
  }

  function getCartSubtotal() {
    let sum = 0;
    cart.forEach(item => { sum += item.price * item.qty; });
    return sum;
  }

  function getCartSavings() {
    // Flat package pricing mode — no itemized à la carte diff shown
    return 0;
  }

  function getSuiteShortName(suite) {
    const words = suite.name.replace(/^The\s+/i, "").split(" ");
    return `${words[0]} Suite`;
  }

  function getIncludedSuiteForSku(skuId) {
    for (const kit of SUITES) {
      if (cart.has("suite:" + kit.id) && kit.sku_ids.includes(skuId)) return kit;
    }
    return null;
  }

  // ---------- Inject Shared Shell ----------
  function injectShell() {
    const headerMount = document.getElementById("siteHeader");
    if (headerMount) {
      const desktopLinks = [
        ["suites", "suites.html", "Turnkey Suites", ""],
        ["objects", "objects.html", "Objects", ""],
        ["match", "match.html", "Match", "Suite pairing guide"],
        ["trade", "trade.html", "Trade", "Hospitality, Airbnb & bulk orders"],
      ];
      const mobileLinks = [
        ["home", "index.html", "Home"],
        ["suites", "suites.html", "Suites"],
        ["objects", "objects.html", "Objects"],
        ["match", "match.html", "Match"],
        ["trade", "trade.html", "Trade"],
      ];
      headerMount.innerHTML = `
        <div class="header-wrap">
          <header class="nav">
            <a class="wordmark" href="index.html">
              <span class="main">Maison Séjour</span>
              <span class="sub">Objects of Quiet Hospitality</span>
            </a>
            <nav class="nav-desktop-links" aria-label="Primary navigation">
              ${desktopLinks.map(([id, href, label, hint]) => `<a href="${href}"${pageId === id ? ' class="active" aria-current="page"' : ""}${hint ? ` data-hint="${escAttr(hint)}" title="${escAttr(hint)}"` : ""}>${label}</a>`).join("")}
            </nav>
            <div class="nav-actions">
              <button id="toggleSearch" class="icon-btn" type="button" aria-label="Search" aria-expanded="false" aria-controls="searchDrawer">
                <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              </button>
              <button id="openEstimator" class="trade-btn" type="button" aria-label="Open cart">
                Cart <span id="cartBadge" class="trade-badge">0</span>
              </button>
            </div>
          </header>
          <div id="searchDrawer" class="search-drawer">
            <form id="globalSearchForm" class="search-field-wrap" role="search">
              <input id="globalSearchInput" class="search-input" type="search" placeholder="Search marble, oak, bamboo, reed diffuser..." aria-label="Search objects" />
              <button id="globalSearchClear" class="search-x-btn" type="button" aria-label="Clear search">&times;</button>
            </form>
          </div>
          <nav class="pill-strip" aria-label="Quick navigation">
            ${mobileLinks.map(([id, href, label]) => `<a class="nav-pill${pageId === id ? " active" : ""}" href="${href}"${pageId === id ? ' aria-current="page"' : ""}>${label}</a>`).join("")}
          </nav>
        </div>
      `;
    }

    const footerMount = document.getElementById("siteFooter");
    if (footerMount) {
      footerMount.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="footer-grid">
              <div>
                <div class="f-brand">Maison Séjour</div>
                <p>Curated bath and countertop essentials for boutique stays, Airbnb hosts, and design-led residences across Egypt.</p>
              </div>
              <div class="footer-col">
                <h4>Explore</h4>
                <ul>
                  <li><a href="index.html">Home</a></li>
                  <li><a href="suites.html">Turnkey Suites</a></li>
                  <li><a href="objects.html">Standalone Objects</a></li>
                  <li><a href="match.html">Style Match (Suite Guide)</a></li>
                  <li><a href="trade.html">Trade (Hospitality &amp; Bulk)</a></li>
                </ul>
              </div>
              <div class="footer-col">
                <h4>Chapters</h4>
                <ul>
                  ${CHAPTERS.map(c => `<li><a href="objects.html?category=${c.id}">${c.numeral}. ${escHtml(c.short)}</a></li>`).join("")}
                </ul>
              </div>
            </div>
            <div class="footer-bottom">
              <span>Objects of Quiet Hospitality · Cairo · North Coast · El Gouna</span>
              <span>The Bath Edition · Host &amp; Trade Lookbook · Prices in EGP</span>
            </div>
          </div>
        </footer>
      `;
    }

    if (!document.getElementById("estimatorModal")) {
      const overlayRoot = document.createElement("div");
      overlayRoot.innerHTML = `
        <div id="floatingBar" class="floating-bar">
          <div>
            <div class="fb-meta"><span id="fbCount">0 items</span> in Cart</div>
            <div id="fbTotal" class="fb-total">EGP 0</div>
          </div>
          <button id="fbOpenBtn" class="fb-btn" type="button">View Cart &rarr;</button>
        </div>
        <div id="toast" class="toast" role="status" aria-live="polite"></div>
        <div id="detailModal" class="backdrop" role="dialog" aria-modal="true" aria-label="Item details">
          <div class="modal">
            <div class="sheet-handle"></div>
            <button id="closeDetail" class="close-btn" type="button" aria-label="Close">&times;</button>
            <div id="detailBody"></div>
          </div>
        </div>
        <div id="estimatorModal" class="backdrop cart-backdrop">
          <div class="modal cart-drawer" role="dialog" aria-modal="true" aria-label="Your Cart">
            <div class="cart-head">
              <div class="sheet-handle"></div>
              <button id="closeEstimator" class="close-btn" type="button" aria-label="Close cart">&times;</button>
              <div class="eyebrow" style="margin-bottom:4px;">Maison Séjour · Order Bag</div>
              <h2 style="margin:0;font-size:28px;line-height:1.1;">Your Cart</h2>
              <div class="cart-head-meta">
                <span id="cartItemCountLabel" style="font-size:12.5px;color:var(--taupe);">0 items</span>
                <button id="clearCartBtn" class="cart-clear-btn" type="button" style="display:none;">Clear cart</button>
              </div>
            </div>
            <div id="multiplierBar" class="multiplier-bar" style="display:none;">
              <div class="multiplier-copy">
                <strong>Scale for multiple bathrooms</strong>
                <span>Multiply current quantities</span>
              </div>
              <div class="multiplier-controls">
                <div class="qty-mini light">
                  <button id="decMult" type="button" aria-label="Decrease multiplier">&minus;</button>
                  <span id="multDisplay" class="qty-val">2</span>
                  <button id="incMult" type="button" aria-label="Increase multiplier">+</button>
                </div>
                <button id="applyMultBtn" class="apply-mult-btn" type="button">Apply &times;2</button>
              </div>
              <div class="mult-preview">
                <span>After applying</span>
                <strong id="multPreviewTotal">EGP 0</strong>
              </div>
            </div>
            <div class="cart-scroll">
              <div id="cartItems"></div>
            </div>
            <div id="cartFooter" class="cart-foot">
              <div id="cartSavingsRow" class="cart-savings-row">
                <span>Turnkey Suite Savings</span>
                <span id="cartSavingsAmt">&minus;EGP 0</span>
              </div>
              <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:6px;">
                <span style="font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:var(--taupe);">Subtotal</span>
                <span id="cartGrandTotal" class="serif" style="font-size:30px;font-weight:600;">EGP 0</span>
              </div>
              <p class="reassurance-line">Cairo, North Coast &amp; El Gouna · Lead time confirmed per quote</p>
              <div class="action-stack">
                <button id="checkoutBtn" class="checkout-btn" type="button">Prepare Quote / Order Request</button>
                <button id="copyQuoteBtn" class="copy-link-btn" type="button">Copy Cart Summary</button>
              </div>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(overlayRoot);
    }
  }

  // ---------- Wire Shared Controls ----------
  loadCart();
  injectShell();

  const siteHeader = document.getElementById("siteHeader");
  const headerWrap = document.querySelector(".header-wrap");
  const toggleSearch = document.getElementById("toggleSearch");
  const searchDrawer = document.getElementById("searchDrawer");
  const globalSearchForm = document.getElementById("globalSearchForm");
  const globalSearchInput = document.getElementById("globalSearchInput");
  const globalSearchClear = document.getElementById("globalSearchClear");
  const cartBadge = document.getElementById("cartBadge");
  const floatingBar = document.getElementById("floatingBar");
  const fbCount = document.getElementById("fbCount");
  const fbTotal = document.getElementById("fbTotal");
  const toastEl = document.getElementById("toast");
  const detailModal = document.getElementById("detailModal");
  const detailBody = document.getElementById("detailBody");
  const estimatorModal = document.getElementById("estimatorModal");
  const cartItems = document.getElementById("cartItems");
  const cartItemCountLabel = document.getElementById("cartItemCountLabel");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const multiplierBar = document.getElementById("multiplierBar");
  const multDisplay = document.getElementById("multDisplay");
  const applyMultBtn = document.getElementById("applyMultBtn");
  const multPreviewTotal = document.getElementById("multPreviewTotal");
  let quoteFormOpen = false;
  const cartFooter = document.getElementById("cartFooter");
  const cartGrandTotal = document.getElementById("cartGrandTotal");
  const cartSavingsRow = document.getElementById("cartSavingsRow");
  const cartSavingsAmt = document.getElementById("cartSavingsAmt");
  const checkoutBtn = document.getElementById("checkoutBtn");
  const copyQuoteBtn = document.getElementById("copyQuoteBtn");

  // 1:1 scroll-linked top bar with clean settle-snap (never rests partially visible)
  let lastScrollY = Math.max(0, window.scrollY);
  let lastScrollDir = 0; // 1 = scrolling down, -1 = scrolling up
  let navOffset = 0; // 0 (fully visible) .. headerH (fully tucked above viewport)
  let headerH = Math.round(headerWrap ? headerWrap.getBoundingClientRect().height : 96);
  let snapTimer = 0;

  function applyNavOffset(offset, snap = false) {
    navOffset = Math.max(0, Math.min(headerH, offset));
    const root = document.documentElement.style;
    root.setProperty("--nav-offset", `${navOffset}px`);
    root.setProperty("--header-visible-h", `${Math.max(0, headerH - navOffset)}px`);
    if (siteHeader) {
      siteHeader.classList.toggle("is-snapping", snap);
      siteHeader.classList.toggle("is-fully-hidden", navOffset >= headerH - 0.5);
    }
    document.body.classList.toggle("nav-is-snapping", snap);
  }

  function snapNavIfPartial() {
    clearTimeout(snapTimer);
    if (navOffset <= 0.5 || navOffset >= headerH - 0.5) return;
    const y = Math.max(0, window.scrollY);
    if (y <= 12) {
      applyNavOffset(0, true);
      return;
    }
    // Snap completely hidden or completely visible — never rest half-clipped
    const shouldHide =
      navOffset >= headerH * 0.5 || (lastScrollDir > 0 && navOffset >= headerH * 0.28);
    applyNavOffset(shouldHide ? headerH : 0, true);
  }

  function scheduleNavSnap() {
    clearTimeout(snapTimer);
    snapTimer = setTimeout(snapNavIfPartial, 120);
  }

  function updateHeaderHeightVar() {
    if (!headerWrap) return;
    headerH = Math.round(headerWrap.getBoundingClientRect().height);
    document.documentElement.style.setProperty("--header-h", `${headerH}px`);
    applyNavOffset(Math.min(navOffset, headerH), false);
  }
  updateHeaderHeightVar();
  window.addEventListener("resize", updateHeaderHeightVar, { passive: true });

  const heroStage = document.getElementById("heroStage");
  const heroCopyTrack = heroStage ? heroStage.querySelector(".hero-copy-track") : null;
  function updateHeroProgress() {
    if (!heroStage) return;
    const rect = heroStage.getBoundingClientRect();
    const trackH = heroCopyTrack ? heroCopyTrack.offsetHeight : heroStage.offsetHeight;
    const scrollable = Math.max(1, trackH * 0.82);
    const p = Math.max(0, Math.min(1, -rect.top / scrollable));
    heroStage.style.setProperty("--hero-p", p.toFixed(4));
  }

  let scrollDirRaf = 0;
  function handleScrollNav() {
    scrollDirRaf = 0;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const y = Math.min(maxScroll, Math.max(0, window.scrollY));
    const delta = y - lastScrollY;
    lastScrollY = y;

    if (siteHeader) siteHeader.classList.toggle("is-scrolled", y > 8);
    updateHeroProgress();

    const forceVisible =
      document.body.classList.contains("modal-open") ||
      searchDrawer.classList.contains("open") ||
      (siteHeader && siteHeader.contains(document.activeElement));

    if (forceVisible) {
      clearTimeout(snapTimer);
      if (navOffset !== 0) applyNavOffset(0, true);
      return;
    }

    if (y <= 0) {
      clearTimeout(snapTimer);
      applyNavOffset(0, false);
      return;
    }

    // Track scroll delta directly 1:1, then snap to fully open or fully hidden on pause
    if (delta !== 0) {
      lastScrollDir = delta > 0 ? 1 : -1;
      applyNavOffset(navOffset + delta, false);
      scheduleNavSnap();
    }
  }

  window.addEventListener("scroll", () => {
    if (!scrollDirRaf) scrollDirRaf = requestAnimationFrame(handleScrollNav);
  }, { passive: true });
  window.addEventListener("scrollend", snapNavIfPartial, { passive: true });
  handleScrollNav();

  if (siteHeader) {
    siteHeader.addEventListener("focusin", () => {
      if (navOffset > 0) applyNavOffset(0, true);
    });
  }

  function dismissToast() {
    clearTimeout(toastTimer);
    if (toastEl) toastEl.classList.remove("visible");
  }

  function syncBodyModalLock() {
    const anyOpen = detailModal.classList.contains("open") || estimatorModal.classList.contains("open");
    if (anyOpen) {
      dismissToast();
      if (!document.body.classList.contains("modal-open")) {
        const sbWidth = Math.max(0, window.innerWidth - document.documentElement.clientWidth);
        document.documentElement.style.setProperty("--sb-comp", `${sbWidth}px`);
        document.body.classList.add("modal-open");
      }
    } else {
      document.body.classList.remove("modal-open");
      document.documentElement.style.setProperty("--sb-comp", "0px");
      if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
        try { lastFocusedEl.focus({ preventScroll: true }); } catch (_) {}
        lastFocusedEl = null;
      }
    }
  }

  function openModal(el) {
    if (!lastFocusedEl && document.activeElement instanceof HTMLElement) lastFocusedEl = document.activeElement;
    el.classList.add("open");
    syncBodyModalLock();
  }

  function closeModal(el) {
    el.classList.remove("open");
    syncBodyModalLock();
  }

  function showToast(message, actionLabel, onAction) {
    if (!toastEl || document.body.classList.contains("modal-open")) return;
    clearTimeout(toastTimer);
    const isMobile = window.innerWidth < 980;
    const effLabel = (isMobile && actionLabel === "View Cart" && floatingBar.classList.contains("visible")) ? "" : actionLabel;
    toastEl.innerHTML = `<span class="toast-text">${escHtml(message)}</span>${effLabel ? `<button type="button" class="toast-action">${escHtml(effLabel)}</button>` : ""}`;
    if (effLabel && onAction) {
      toastEl.querySelector(".toast-action").onclick = () => {
        dismissToast();
        onAction();
      };
    }
    toastEl.classList.add("visible");
    toastTimer = setTimeout(dismissToast, 3200);
  }

  function openCartDrawer() {
    renderCart();
    openModal(estimatorModal);
  }

  function updateSummaryBar() {
    const count = getTotalItemCount();
    const subtotal = getCartSubtotal();
    cartBadge.textContent = count;
    if (lastBadgeCount >= 0 && count !== lastBadgeCount) {
      cartBadge.classList.remove("pop");
      void cartBadge.offsetWidth;
      cartBadge.classList.add("pop");
    }
    lastBadgeCount = count;
    fbCount.textContent = `${count} item${count === 1 ? "" : "s"}`;
    fbTotal.textContent = `EGP ${subtotal.toLocaleString()}`;
    const showFb = count > 0;
    floatingBar.classList.toggle("visible", showFb);
    document.body.classList.toggle("has-floating-bar", showFb);
  }

  const cartListeners = [];
  function onCartChange(fn) { cartListeners.push(fn); }

  function notifyCartChange() {
    saveCart();
    updateSummaryBar();
    cartListeners.forEach(fn => fn());
    if (estimatorModal.classList.contains("open")) renderCart();
  }

  function addToCart(entry, delta = 1) {
    checkoutDoneRef = null;
    checkoutSnapshot = null;
    const existing = cart.get(entry.key);
    if (existing) existing.qty = Math.min(999, existing.qty + delta);
    else cart.set(entry.key, { ...entry, qty: Math.max(1, delta) });
    notifyCartChange();
    if (!existing && delta > 0) showToast(`Added ${entry.name}`, "View Cart", openCartDrawer);
  }

  function setCartQty(key, nextQty) {
    checkoutDoneRef = null;
    checkoutSnapshot = null;
    const prev = cart.get(key) ? { ...cart.get(key) } : null;
    if (nextQty <= 0) cart.delete(key);
    else if (cart.has(key)) cart.get(key).qty = Math.min(999, nextQty);
    notifyCartChange();
    if (nextQty <= 0 && prev && !estimatorModal.classList.contains("open")) {
      showToast(`Removed ${prev.name}`, "Undo", () => {
        cart.set(key, prev);
        notifyCartChange();
      });
    }
  }

  function createQtyStepper(qty, onChange, cls = "") {
    const wrap = document.createElement("div");
    wrap.className = `qty-mini${cls ? " " + cls : ""}`;
    wrap.innerHTML = `
      <button type="button" class="q-dec" aria-label="Decrease quantity">&minus;</button>
      <span class="qty-val">${qty}</span>
      <button type="button" class="q-inc" aria-label="Increase quantity">+</button>
    `;
    wrap.querySelector(".q-dec").onclick = e => { e.stopPropagation(); onChange(qty - 1); };
    wrap.querySelector(".q-inc").onclick = e => { e.stopPropagation(); onChange(qty + 1); };
    return wrap;
  }

  function openLightbox(obj, opts = {}) {
    const { fromSuite = false, view = "context" } = opts;
    const key = "sku:" + obj.id;
    const inCart = cart.get(key);
    const includedSuite = getIncludedSuiteForSku(obj.id);
    const hasIsolated = Boolean(obj.isolated_image);
    const activeView = (view === "isolated" && hasIsolated) ? "isolated" : "context";
    const activeImg = activeView === "isolated" ? obj.isolated_image : obj.image;

    detailBody.innerHTML = `
      <div class="eyebrow">${obj.id} · ${escHtml(obj.material)}</div>
      <h2 style="margin:0 0 10px;font-size:28px;line-height:1.1;">${escHtml(obj.name)}</h2>
      ${includedSuite && !fromSuite ? `<div class="included-suite-pill" style="margin-bottom:10px;">✓ Included in your ${getSuiteShortName(includedSuite)}${inCart ? ` (+${inCart.qty} extra)` : ""}</div>` : ""}
      ${hasIsolated ? `
        <div class="lb-view-tabs" role="tablist" aria-label="Product image view">
          <button type="button" class="lb-view-tab${activeView === "context" ? " active" : ""}" data-view="context">In Context</button>
          <button type="button" class="lb-view-tab${activeView === "isolated" ? " active" : ""}" data-view="isolated">Isolated View</button>
        </div>
      ` : ""}
      ${pictureHtml(activeImg, obj.name, { width: 800, height: 600, lazy: false, pictureClass: `lb-media-pic${activeView === "isolated" ? " is-isolated" : ""}` })}
      <p style="font-size:13.5px;line-height:1.65;color:var(--taupe);margin:0 0 14px;">${escHtml(obj.tagline)}</p>
      <div class="lb-spec-grid">
        <div class="lb-spec-row"><span>Dimensions</span><strong>${escHtml(obj.dims || "Standard bath scale")}</strong></div>
        <div class="lb-spec-row"><span>Placement</span><strong>${escHtml(obj.mounting || "Freestanding")}</strong></div>
        <div class="lb-spec-row"><span>Care</span><strong>${escHtml(obj.care || "Wipe gently with soft cloth.")}</strong></div>
      </div>
      ${fromSuite ? `
        <div style="display:flex;justify-content:space-between;align-items:center;padding-top:14px;border-top:1px solid var(--stone);gap:12px;flex-wrap:wrap;">
          <span style="font-size:12px;color:var(--taupe);">Included in this flat-price Turnkey Suite (${escHtml(obj.pieces)}).</span>
          <a class="text-link" href="objects.html?q=${encodeURIComponent(obj.id)}">View Standalone &rarr;</a>
        </div>
      ` : `
        <div style="display:flex;justify-content:space-between;align-items:center;padding-top:14px;border-top:1px solid var(--stone);gap:12px;">
          <div>
            <span style="font-size:10px;letter-spacing:0.1em;text-transform:uppercase;color:var(--taupe);display:block;">${escHtml(obj.unit_label || "Unit")} · ${escHtml(obj.pieces)}</span>
            <strong class="serif" style="font-size:28px;">EGP ${obj.price.toLocaleString()}</strong>
          </div>
          <div id="lbCtaSlot" class="obj-actions-wrap"></div>
        </div>
      `}
    `;

    detailBody.querySelectorAll(".lb-view-tab").forEach(tab => {
      tab.onclick = () => openLightbox(obj, { fromSuite, view: tab.dataset.view });
    });

    const slot = detailBody.querySelector("#lbCtaSlot");
    if (slot) {
      if (inCart) {
        slot.appendChild(createQtyStepper(inCart.qty, q => { setCartQty(key, q); openLightbox(obj, opts); }));
      } else if (includedSuite) {
        const locked = document.createElement("button");
        locked.className = "add-btn locked";
        locked.type = "button";
        locked.disabled = true;
        locked.textContent = "✓ Included";
        const extra = document.createElement("button");
        extra.className = "add-extra-link";
        extra.type = "button";
        extra.textContent = "Add an extra";
        extra.onclick = () => {
          addToCart({ key, type: "Object", id: obj.id, name: obj.name, price: obj.price, image: obj.image }, 1);
          openLightbox(obj, opts);
        };
        slot.appendChild(locked);
        slot.appendChild(extra);
      } else {
        const btn = document.createElement("button");
        btn.className = "btn-primary";
        btn.type = "button";
        btn.style.minHeight = "42px";
        btn.textContent = "+ Add to Cart";
        btn.onclick = () => {
          addToCart({ key, type: "Object", id: obj.id, name: obj.name, price: obj.price, image: obj.image }, 1);
          openLightbox(obj, opts);
        };
        slot.appendChild(btn);
      }
    }
    wireLoadedImages(detailBody);
    openModal(detailModal);
  }

  function renderCart() {
    const entries = Array.from(cart.values());
    const count = getTotalItemCount();
    cartItemCountLabel.textContent = `${count} item${count === 1 ? "" : "s"}`;
    clearCartBtn.style.display = entries.length ? "inline" : "none";
    multiplierBar.style.display = (entries.length && !quoteFormOpen && !checkoutDoneRef) ? "flex" : "none";
    multDisplay.textContent = multiplierValue;
    if (applyMultBtn) applyMultBtn.textContent = `Apply ×${multiplierValue}`;
    if (multPreviewTotal) multPreviewTotal.textContent = `EGP ${(getCartSubtotal() * multiplierValue).toLocaleString()} (×${multiplierValue})`;

    if (quoteFormOpen && !checkoutDoneRef) {
      cartFooter.style.display = "none";
      cartItems.innerHTML = `
        <form id="quoteRequestForm" class="quote-form">
          <div>
            <h3>Quote / Order Request</h3>
            <p class="qf-sub">Add a few details to generate a clean, copy-ready summary for our team.</p>
          </div>
          <div class="qf-field">
            <label for="qfName">Name or Property</label>
            <input id="qfName" type="text" placeholder="e.g. Nadia · Zamalek Loft (4 baths)" />
          </div>
          <div class="qf-field">
            <label for="qfArea">Delivery Area</label>
            <select id="qfArea">
              <option>Greater Cairo</option>
              <option>North Coast (Sahel)</option>
              <option>El Gouna / Red Sea</option>
              <option>Other / Multiple Locations</option>
            </select>
          </div>
          <div class="qf-field">
            <label for="qfNotes">Notes (Optional)</label>
            <textarea id="qfNotes" placeholder="Preferred delivery window, room labels, or invoice needs..."></textarea>
          </div>
          <div class="qf-actions">
            <button type="submit" class="checkout-btn">Generate Order Request</button>
            <button type="button" id="qfBackBtn" class="copy-link-btn">&larr; Back to Cart</button>
          </div>
        </form>
      `;
      cartItems.querySelector("#qfBackBtn").onclick = () => { quoteFormOpen = false; renderCart(); };
      cartItems.querySelector("#quoteRequestForm").onsubmit = e => {
        e.preventDefault();
        const name = cartItems.querySelector("#qfName").value.trim() || "Guest Inquiry";
        const area = cartItems.querySelector("#qfArea").value;
        const notes = cartItems.querySelector("#qfNotes").value.trim();
        const ref = `MS-${Math.floor(1000 + Math.random() * 9000)}`;
        const summary = [
          `MAISON SÉJOUR — QUOTE REQUEST (${ref})`,
          `Property / Contact: ${name}`,
          `Delivery Area: ${area}`,
          ...(notes ? [`Notes: ${notes}`] : []),
          "",
          buildSummaryText(),
        ].join("\n");
        checkoutDoneRef = ref;
        checkoutSnapshot = { totalItems: getTotalItemCount(), totalAmount: getCartSubtotal(), summary };
        quoteFormOpen = false;
        renderCart();
      };
      return;
    }

    if (checkoutDoneRef && checkoutSnapshot) {
      cartFooter.style.display = "none";
      const hasSummary = Boolean(checkoutSnapshot.summary);
      cartItems.innerHTML = `
        <div class="checkout-confirm">
          <div class="checkout-confirm-badge">✓</div>
          <h3 style="margin:0 0 6px;font-size:26px;">Request Ready to Send</h3>
          <div class="checkout-ref">Ref ${checkoutDoneRef}</div>
          <p style="font-size:13px;color:var(--taupe);line-height:1.55;margin:0 0 12px;">
            <strong>${checkoutSnapshot.totalItems} item${checkoutSnapshot.totalItems === 1 ? "" : "s"}</strong> ·
            <strong>EGP ${checkoutSnapshot.totalAmount.toLocaleString()}</strong>
          </p>
          ${hasSummary ? `<div class="qf-summary-box" style="text-align:left;margin-bottom:14px;">${escHtml(checkoutSnapshot.summary)}</div>` : ""}
          <div class="qf-actions">
            ${hasSummary ? `<button id="copyReqSummaryBtn" class="checkout-btn" type="button">Copy Request Summary</button>` : ""}
            <button id="continueAfterDemoBtn" class="btn-outline" type="button" style="width:100%;">Continue Browsing</button>
          </div>
        </div>
      `;
      const copyBtn = cartItems.querySelector("#copyReqSummaryBtn");
      if (copyBtn) {
        copyBtn.onclick = () => {
          const text = checkoutSnapshot.summary;
          const ok = () => { copyBtn.textContent = "Copied ✓"; };
          const fail = () => { if (fallbackCopyText(text)) ok(); };
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, fail);
          else fail();
        };
      }
      cartItems.querySelector("#continueAfterDemoBtn").onclick = () => {
        checkoutDoneRef = null;
        checkoutSnapshot = null;
        quoteFormOpen = false;
        closeModal(estimatorModal);
      };
      return;
    }

    cartFooter.style.display = entries.length ? "block" : "none";
    if (!entries.length) {
      cartItems.innerHTML = `
        <div style="text-align:center;padding:28px 10px;">
          <p style="color:var(--taupe);font-size:13.5px;margin:0 0 16px;line-height:1.6;">
            Your cart is empty. Explore a Turnkey Suite or browse individual objects to build your order.
          </p>
          <a href="suites.html" class="btn-primary" style="width:100%;margin-bottom:10px;">Explore Turnkey Suites</a>
          <a href="objects.html" class="btn-outline" style="width:100%;">Browse 32 Objects</a>
        </div>
      `;
      cartGrandTotal.textContent = "EGP 0";
      cartSavingsRow.classList.remove("visible");
      return;
    }

    cartItems.innerHTML = "";
    entries.forEach(e => {
      const row = document.createElement("div");
      row.className = "cart-row";
      row.innerHTML = `
        <div class="cart-row-top">
          ${e.image ? thumbPictureHtml(e.image, e.name, 54, "cart-row-thumb") : ""}
          <div class="cart-row-info">
            <div style="font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:var(--brass-deep);font-weight:700;">${escHtml(e.type)} · ${escHtml(e.id)}</div>
            <div style="font-size:13.5px;font-weight:600;line-height:1.3;">${escHtml(e.name)}</div>
            <div style="font-size:11.5px;color:var(--taupe);margin-top:2px;">EGP ${e.price.toLocaleString()} each</div>
          </div>
          <button class="rm-btn" type="button" aria-label="Remove ${escAttr(e.name)}">&times;</button>
        </div>
        <div class="cart-row-bottom">
          <div class="cart-qty-slot"></div>
          <strong class="serif" style="font-size:21px;white-space:nowrap;">EGP ${(e.price * e.qty).toLocaleString()}</strong>
        </div>
      `;
      row.querySelector(".cart-qty-slot").appendChild(createQtyStepper(e.qty, q => setCartQty(e.key, q), "light"));
      row.querySelector(".rm-btn").onclick = () => setCartQty(e.key, 0);
      cartItems.appendChild(row);
    });

    cartGrandTotal.textContent = `EGP ${getCartSubtotal().toLocaleString()}`;
    const savings = getCartSavings();
    cartSavingsAmt.textContent = `−EGP ${savings.toLocaleString()}`;
    cartSavingsRow.classList.toggle("visible", savings > 0);
    wireLoadedImages(cartItems);
  }

  function buildSummaryText() {
    const entries = Array.from(cart.values());
    const savings = getCartSavings();
    return [
      `MAISON SÉJOUR — CART SUMMARY (${getTotalItemCount()} item${getTotalItemCount() === 1 ? "" : "s"})`,
      "----------------------------------------",
      ...entries.map(e => `• [${e.id}] ${e.name} — EGP ${e.price.toLocaleString()} × ${e.qty} = EGP ${(e.price * e.qty).toLocaleString()}`),
      "----------------------------------------",
      ...(savings > 0 ? [`SUITE SAVINGS: −EGP ${savings.toLocaleString()}`] : []),
      `SUBTOTAL: EGP ${getCartSubtotal().toLocaleString()}`,
    ].join("\n");
  }

  function fallbackCopyText(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (_) {}
    document.body.removeChild(ta);
    return ok;
  }

  // Event wiring
  document.getElementById("openEstimator").onclick = openCartDrawer;
  document.getElementById("fbOpenBtn").onclick = openCartDrawer;
  document.getElementById("closeDetail").onclick = () => closeModal(detailModal);
  detailModal.onclick = e => { if (e.target === detailModal) closeModal(detailModal); };
  document.getElementById("closeEstimator").onclick = () => closeModal(estimatorModal);
  estimatorModal.onclick = e => { if (e.target === estimatorModal) closeModal(estimatorModal); };

  document.getElementById("decMult").onclick = () => {
    if (multiplierValue > 2) { multiplierValue--; renderCart(); }
  };
  document.getElementById("incMult").onclick = () => {
    if (multiplierValue < 50) { multiplierValue++; renderCart(); }
  };
  document.getElementById("applyMultBtn").onclick = () => {
    if (!cart.size) return;
    checkoutDoneRef = null;
    cart.forEach(item => { item.qty = Math.min(999, item.qty * multiplierValue); });
    notifyCartChange();
    showToast(`Scaled quantities ×${multiplierValue}`);
  };
  clearCartBtn.onclick = () => {
    if (!cart.size) return;
    const backup = Array.from(cart.entries()).map(([k, v]) => [k, { ...v }]);
    cart.clear();
    quoteFormOpen = false;
    checkoutDoneRef = null;
    checkoutSnapshot = null;
    notifyCartChange();
    if (!estimatorModal.classList.contains("open")) {
      showToast("Cart cleared", "Undo", () => {
        backup.forEach(([k, v]) => cart.set(k, v));
        notifyCartChange();
      });
    }
  };
  checkoutBtn.onclick = () => {
    if (!cart.size) return;
    quoteFormOpen = true;
    checkoutDoneRef = null;
    renderCart();
  };
  copyQuoteBtn.onclick = () => {
    if (!cart.size) return;
    const text = buildSummaryText();
    const ok = () => { copyQuoteBtn.textContent = "Copied ✓"; setTimeout(() => copyQuoteBtn.textContent = "Copy Cart Summary", 2000); };
    const fail = () => { if (fallbackCopyText(text)) ok(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, fail);
    else fail();
  };

  // Header search: live filter on objects.html, redirect elsewhere
  toggleSearch.onclick = () => {
    const isOpen = searchDrawer.classList.toggle("open");
    toggleSearch.setAttribute("aria-expanded", String(isOpen));
    updateHeaderHeightVar();
    if (isOpen) globalSearchInput.focus();
  };
  function syncGlobalSearchUi() {
    const hasQ = globalSearchInput.value.trim().length > 0;
    toggleSearch.classList.toggle("has-query", hasQ);
    globalSearchClear.classList.toggle("visible", hasQ);
  }
  globalSearchInput.addEventListener("input", syncGlobalSearchUi);
  globalSearchClear.onclick = () => {
    globalSearchInput.value = "";
    syncGlobalSearchUi();
    if (pageId === "objects" && window.__msOnSearchInput) window.__msOnSearchInput("");
    globalSearchInput.focus();
  };
  globalSearchForm.addEventListener("submit", e => {
    e.preventDefault();
    const q = globalSearchInput.value.trim();
    if (pageId === "objects" && window.__msOnSearchInput) {
      window.__msOnSearchInput(q);
    } else if (q) {
      window.location.href = `objects.html?q=${encodeURIComponent(q)}`;
    } else {
      window.location.href = "objects.html";
    }
  });

  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    if (detailModal.classList.contains("open")) closeModal(detailModal);
    else if (estimatorModal.classList.contains("open")) closeModal(estimatorModal);
    else if (searchDrawer.classList.contains("open")) {
      searchDrawer.classList.remove("open");
      toggleSearch.setAttribute("aria-expanded", "false");
      updateHeaderHeightVar();
    }
  });

  // Expose minimal shared API for page renderers
  window.MS = {
    cart,
    addToCart,
    setCartQty,
    createQtyStepper,
    openLightbox,
    onCartChange,
    getIncludedSuiteForSku,
    getSuiteShortName,
    syncGlobalSearchUi,
    openSearchDrawer: () => {
      searchDrawer.classList.add("open");
      toggleSearch.setAttribute("aria-expanded", "true");
      updateHeaderHeightVar();
    },
  };

  updateSummaryBar();
  wireLoadedImages(document);
})();
