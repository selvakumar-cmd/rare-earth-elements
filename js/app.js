/**
 * Aaranya Botanicals — Creative Editorial Flagship Controller
 */

(function () {
  const { collections, botanicalAlchemy, cosmicRituals, products, standardPages } = window.AARANYA_DATA;

  const state = {
    activeLine: 'all',
    activeEnergy: 'all',
    activeAlchemy: 'lotus',
    activeRitual: 'surya',
    bag: [
      { productId: 'aar-chk-01', qty: 1 },
      { productId: 'aar-frg-01', qty: 1 },
    ],
    discovery: {
      skin: 'dry',
      skinLabel: 'Dry / Comfort-Seeking Skin',
      mood: 'grounding',
      moodLabel: 'Grounding & Stillness (Saturn)',
      channel: 'whatsapp',
    },
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function getMotifSvg(motif) {
    switch (motif) {
      case 'lotus':
        return `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 4c2.2 3.2 3 6.2 0 11-3-4.8-2.2-7.8 0-11z"/><path d="M12 15c-4.5-1.5-7-4.5-7.5-8 3.2.5 5.6 2.5 7.5 8z"/><path d="M12 15c4.5-1.5 7-4.5 7.5-8-3.2.5-5.6 2.5-7.5 8z"/><path d="M4 17c3 .8 5.2.5 8-.5 2.8 1 5 1.3 8 .5"/></svg>`;
      case 'saturn':
        return `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="5"/><ellipse cx="12" cy="12" rx="10" ry="3.5" transform="rotate(-24 12 12)"/></svg>`;
      case 'sun':
        return `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/></svg>`;
      case 'moon':
        return `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5Z"/><circle cx="17.5" cy="6.5" r="1"/></svg>`;
      default:
        return `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8" stroke-dasharray="2 2"/><circle cx="18" cy="6.5" r="1.3"/></svg>`;
    }
  }

  function getBotanicalLineArt(id) {
    if (id === 'vetiver') {
      return `<svg class="alchemy-botanical-svg" viewBox="0 0 84 84" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M42 12v30M42 42c-6 10-16 18-20 30M42 42c6 10 16 18 20 30M42 42c-2 12-5 24-4 32M42 42c2 12 5 24 4 32"/><path d="M42 26c-8-6-16-8-22-4M42 22c8-6 16-8 22-4" stroke-linecap="round"/><circle cx="42" cy="42" r="36" stroke-dasharray="2 4" stroke-opacity="0.45"/></svg>`;
    }
    if (id === 'sandalwood') {
      return `<svg class="alchemy-botanical-svg" viewBox="0 0 84 84" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="42" cy="42" r="34" stroke-opacity="0.35"/><path d="M26 56c10-18 22-24 32-30"/><path d="M24 44c12-10 24-12 36-10"/><ellipse cx="42" cy="42" rx="22" ry="9" transform="rotate(-30 42 42)"/><circle cx="42" cy="42" r="4" fill="currentColor"/></svg>`;
    }
    if (id === 'jasmine') {
      return `<svg class="alchemy-botanical-svg" viewBox="0 0 84 84" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="42" cy="42" r="34" stroke-dasharray="3 4" stroke-opacity="0.4"/><path d="M42 20c3 8 2 14 0 18-2-4-3-10 0-18zM42 64c3-8 2-14 0-18-2 4-3 10 0 18zM20 42c8-3 14-2 18 0-4 2-10 3-18 0zM64 42c-8-3-14-2-18 0 4 2 10 3 18 0z"/><circle cx="42" cy="42" r="4.5"/></svg>`;
    }
    return `<svg class="alchemy-botanical-svg" viewBox="0 0 84 84" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="42" cy="42" r="34" stroke-opacity="0.35"/><path d="M42 16c6 10 8 20 0 34-8-14-6-24 0-34z"/><path d="M42 50c-14-4-22-13-24-24 10 1 18 8 24 24z"/><path d="M42 50c14-4 22-13 24-24-10 1-18 8-24 24z"/><path d="M18 62c9 2 16 1 24-2 8 3 15 4 24 2" stroke-linecap="round"/></svg>`;
  }

  function formatINR(amount) {
    return '₹' + Number(amount).toLocaleString('en-IN');
  }

  // 1. Sensory Alchemy Interactive Showcase
  function renderAlchemy() {
    const wheel = $('#alchemy-wheel');
    const noteCard = $('#alchemy-note-card');
    if (!wheel || !noteCard) return;

    wheel.innerHTML = botanicalAlchemy
      .map(
        (b) => `
      <button type="button" class="alchemy-node ${state.activeAlchemy === b.id ? 'active' : ''}" data-alchemy="${b.id}">
        <span class="alchemy-node-dot" style="background:${b.accentColor}"></span>
        <small>${b.sanskrit}</small>
        <h4>${b.name}</h4>
      </button>
    `
      )
      .join('');

    const current = botanicalAlchemy.find((b) => b.id === state.activeAlchemy) || botanicalAlchemy[0];
    noteCard.innerHTML = `
      ${getBotanicalLineArt(current.id)}
      <span class="eyebrow eyebrow--dark">${current.sanskrit}</span>
      <h3 class="section-heading" style="font-size:2.1rem;margin-top:0.35rem;">${current.name}</h3>
      <p style="font-family:var(--font-serif);font-style:italic;font-size:1.18rem;color:var(--mahogany-soft);margin-top:0.65rem;">
        “${current.note}”
      </p>
      <div class="alchemy-meta-grid">
        <div class="alchemy-meta-item">
          <small>Botanical Origin</small>
          <p>${current.origin}</p>
        </div>
        <div class="alchemy-meta-item">
          <small>Apothecary Craft</small>
          <p>${current.craft}</p>
        </div>
      </div>
      <button type="button" class="btn btn-primary btn-sm" id="alchemy-explore-btn">
        Explore ${current.featuredLineLabel} →
      </button>
    `;

    $$('[data-alchemy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeAlchemy = btn.dataset.alchemy;
        renderAlchemy();
      });
    });

    $('#alchemy-explore-btn')?.addEventListener('click', () => {
      state.activeEnergy = 'all';
      setActiveLine(current.featuredLine);
      $('#shop').scrollIntoView({ behavior: 'smooth' });
    });
  }

  // 2. Asymmetric Photographic 5-Line Collection Portals
  function renderCollections() {
    const grid = $('#collections-grid');
    if (!grid) return;

    grid.innerHTML = collections
      .map(
        (col) => `
      <button type="button" class="collection-card" data-line="${col.id}">
        <img class="collection-bg" src="${col.image}" alt="${col.title}" style="object-position:${col.objectPosition || 'center'}" loading="lazy" />
        <div class="collection-top-badge">
          <div class="collection-motif">${getMotifSvg(col.motif)}</div>
          <span class="collection-sku-pill">${col.skuCount} SKUs</span>
        </div>
        <div class="collection-meta">
          <span class="collection-index-tag">${col.indexLabel}</span>
          <h3>${col.title}</h3>
          <p>${col.tagline}</p>
          <span class="collection-link">Explore Line →</span>
        </div>
      </button>
    `
      )
      .join('');

    $$('.collection-card').forEach((card) => {
      card.addEventListener('click', () => {
        state.activeEnergy = 'all';
        setActiveLine(card.dataset.line);
        $('#shop').scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  // 3. Cosmic Rituals Lookbook Switcher
  function renderCosmicRitual() {
    const shell = $('#cosmic-ritual-panel');
    if (!shell) return;
    const r = cosmicRituals[state.activeRitual];

    shell.innerHTML = `
      <div class="ritual-media">
        <img src="${r.image}" alt="${r.title}" />
        <span class="ritual-time-badge">${r.time}</span>
      </div>
      <div>
        <span class="eyebrow eyebrow--dark">${r.planet}</span>
        <h3 class="section-heading" style="font-size:clamp(1.9rem,3vw,2.6rem);margin-top:0.45rem;">${r.title}</h3>
        <p style="margin-top:0.85rem;color:var(--mahogany-soft);">${r.description}</p>
        <ul class="ritual-steps-list">
          ${r.steps.map((step) => `<li>${step}</li>`).join('')}
        </ul>
        <div style="display:flex;flex-wrap:wrap;gap:0.85rem;">
          <button type="button" class="btn btn-primary btn-sm" id="ritual-inspect-btn">Inspect Featured Blend</button>
          <a href="#discovery" class="btn btn-outline btn-sm">Personalize With Founder</a>
        </div>
      </div>
    `;

    $('#ritual-inspect-btn')?.addEventListener('click', () => {
      openProductModal(r.featuredProductId);
    });
  }

  function initCosmicRitualTabs() {
    $$('[data-ritual]').forEach((tab) => {
      tab.addEventListener('click', () => {
        $$('[data-ritual]').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        state.activeRitual = tab.dataset.ritual;
        renderCosmicRitual();
      });
    });
    renderCosmicRitual();
  }

  // 4. Shop Filter Tabs + Energy Aura Strip
  function renderFilterTabs() {
    const container = $('#filter-tabs');
    if (!container) return;

    const tabs = [
      { id: 'all', label: 'All Lines (28 SKUs)' },
      ...collections.map((c) => ({ id: c.id, label: c.shortTitle })),
    ];

    container.innerHTML = tabs
      .map(
        (tab) => `
      <button type="button" class="filter-tab ${state.activeLine === tab.id ? 'active' : ''}" data-filter="${tab.id}">
        ${tab.label}
      </button>
    `
      )
      .join('');

    $$('.filter-tab').forEach((btn) => {
      btn.addEventListener('click', () => setActiveLine(btn.dataset.filter));
    });
  }

  function renderEnergyStrip() {
    const container = $('#energy-pills');
    if (!container) return;

    const energies = [
      { id: 'all', label: 'All Energies', color: '#B79555' },
      { id: 'sun', label: 'Surya · Radiance', color: '#C88A2B' },
      { id: 'moon', label: 'Chandra · Calm', color: '#7E8E9F' },
      { id: 'earth', label: 'Prithvi · Grounding', color: '#8C3B2B' },
      { id: 'heart', label: 'Anahata · Floral', color: '#5A7D62' },
      { id: 'saturn', label: 'Shani · Deep Rest', color: '#484B6A' },
    ];

    container.innerHTML = energies
      .map(
        (e) => `
      <button type="button" class="energy-pill ${state.activeEnergy === e.id ? 'active' : ''}" data-energy="${e.id}">
        <span class="chakra-dot" style="background:${e.color}"></span>
        ${e.label}
      </button>
    `
      )
      .join('');

    $$('[data-energy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeEnergy = btn.dataset.energy;
        renderEnergyStrip();
        renderProducts();
      });
    });
  }

  function setActiveLine(lineId) {
    state.activeLine = lineId;
    renderFilterTabs();
    renderProducts();
  }

  // 5. Photographic Product Cards with Hover Aroma Notes Reveal
  function renderProducts() {
    const grid = $('#products-grid');
    const counter = $('#sku-counter');
    if (!grid) return;

    const filtered = products.filter((p) => {
      const matchLine = state.activeLine === 'all' || p.line === state.activeLine;
      const matchEnergy = state.activeEnergy === 'all' || p.energyKey === state.activeEnergy;
      return matchLine && matchEnergy;
    });

    if (counter) {
      const colInfo = collections.find((c) => c.id === state.activeLine);
      if (state.activeEnergy !== 'all') {
        counter.textContent = `Showing ${filtered.length} matching celestial blends`;
      } else {
        counter.textContent = colInfo
          ? `Showing ${filtered.length} featured previews of ${colInfo.skuCount} SKUs in ${colInfo.title}`
          : `Showing ${filtered.length} featured previews across 5 lines (28 SKUs planned)`;
      }
    }

    if (filtered.length === 0) {
      grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;padding:2.5rem 0;color:var(--mahogany-soft);">No preview blends match that exact combination. Try selecting "All Energies" or "All Lines".</p>`;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (p) => `
      <article class="product-card">
        <div class="product-accent-bar" style="background:${p.accentColor}"></div>
        <div class="product-visual" data-open-product="${p.id}">
          <span class="chakra-pill">
            <span class="chakra-dot" style="background:${p.accentColor}"></span>
            ${p.chakraOrPlanet}
          </span>
          <span class="sku-tag">${p.sku}</span>
          <img class="product-photo" src="${p.image}" alt="${p.name}" style="object-position:${p.objectPosition || 'center'}" loading="lazy" />
          <div class="product-hover-bar">
            <div class="aroma-mini-row">
              <span><strong>Top</strong>${p.aromaNotes.top}</span>
              <span><strong>Heart</strong>${p.aromaNotes.heart}</span>
              <span><strong>Base</strong>${p.aromaNotes.base}</span>
            </div>
          </div>
        </div>
        <div class="product-body">
          <span class="product-line-label">${p.lineLabel} · ${p.volume}</span>
          <h3 class="product-title" data-open-product="${p.id}">${p.name}</h3>
          <p class="product-sensory">“${p.sensoryProfile}”</p>
          <div class="product-footer">
            <div class="product-price">${formatINR(p.price)} <small>/ ${p.volume}</small></div>
            <div class="product-actions">
              <button type="button" class="btn btn-outline btn-sm" data-open-product="${p.id}">Details</button>
              <button type="button" class="btn btn-primary btn-sm" data-add-bag="${p.id}">Add</button>
            </div>
          </div>
        </div>
      </article>
    `
      )
      .join('');

    $$('[data-open-product]').forEach((el) => {
      el.addEventListener('click', () => openProductModal(el.dataset.openProduct));
    });

    $$('[data-add-bag]').forEach((btn) => {
      btn.addEventListener('click', () => {
        addToBag(btn.dataset.addBag);
        openBagDrawer();
      });
    });
  }

  // 6. Product Detail Modal
  function openProductModal(productId) {
    const p = products.find((item) => item.id === productId);
    if (!p) return;

    const body = $('#product-modal-body');
    body.innerHTML = `
      <div class="product-modal-grid">
        <div class="product-modal-media">
          <span class="chakra-pill">
            <span class="chakra-dot" style="background:${p.accentColor}"></span>
            ${p.chakraOrPlanet}
          </span>
          <img src="${p.image}" alt="${p.name}" style="object-position:${p.objectPosition || 'center'}" />
        </div>
        <div class="product-modal-info">
          <span class="eyebrow eyebrow--dark">${p.lineLabel} · ${p.sku}</span>
          <h2 style="font-family:var(--font-serif);font-size:2.2rem;line-height:1.12;margin-top:0.45rem;">${p.name}</h2>
          <p style="font-family:var(--font-serif);font-size:1.55rem;font-weight:600;margin-top:0.55rem;color:var(--mahogany);">
            ${formatINR(p.price)} <span style="font-family:var(--font-sans);font-size:0.78rem;font-weight:400;color:var(--mahogany-soft);">· ${p.volume} · Small-Batch Packaging</span>
          </p>

          <div class="detail-block">
            <h5>Aroma Pyramid</h5>
            <div class="aroma-mini-row" style="font-size:0.84rem;margin-top:0.4rem;">
              <span><strong>Top Note</strong>${p.aromaNotes.top}</span>
              <span><strong>Heart Note</strong>${p.aromaNotes.heart}</span>
              <span><strong>Base Note</strong>${p.aromaNotes.base}</span>
            </div>
          </div>
          <div class="detail-block">
            <h5>Sensory Profile</h5>
            <p>${p.sensoryProfile}</p>
          </div>
          <div class="detail-block">
            <h5>Key Botanicals &amp; Oils</h5>
            <p>${p.keyOils}</p>
          </div>
          <div class="detail-block">
            <h5>Ritual Usage</h5>
            <p>${p.ritualUsage}</p>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:0.75rem;margin-top:1.75rem;">
            <button type="button" class="btn btn-primary" id="modal-add-bag">Add to Ritual Bag</button>
            <a class="btn btn-outline" target="_blank" rel="noopener" href="https://wa.me/918838038576?text=${encodeURIComponent(
              `Hi Selvakumar! I saw ${p.name} (${p.sku} · ${p.volume}) on your Aaranya Botanicals D2C showcase and would love a custom store like this for my brand.`
            )}">Enquire on WhatsApp</a>
          </div>
        </div>
      </div>
    `;

    $('#modal-add-bag').addEventListener('click', () => {
      addToBag(p.id);
      closeModal('#product-modal');
      openBagDrawer();
    });

    openModal('#product-modal');
  }

  // 7. Standard Pages Modal
  function openStandardPage(pageKey) {
    const page = standardPages[pageKey];
    if (!page) return;
    $('#standard-modal-body').innerHTML = `
      <div class="standard-page-body">
        <span class="eyebrow eyebrow--dark">Aaranya Botanicals · Standard Page Preview</span>
        <h2 style="margin-top:0.5rem;">${page.title}</h2>
        <p style="font-family:var(--font-serif);font-style:italic;font-size:1.25rem;color:var(--gold);margin-bottom:1.5rem;">${page.subtitle}</p>
        ${page.html}
      </div>
    `;
    openModal('#standard-modal');
  }

  function openModal(selector) {
    $(selector).classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeModal(selector) {
    $(selector).classList.remove('open');
    document.body.style.overflow = '';
  }

  // 8. Ritual Bag / Enquiry Drawer
  function addToBag(productId) {
    const existing = state.bag.find((item) => item.productId === productId);
    if (existing) existing.qty += 1;
    else state.bag.push({ productId, qty: 1 });
    renderBag();
  }

  function updateQty(productId, delta) {
    const idx = state.bag.findIndex((item) => item.productId === productId);
    if (idx === -1) return;
    state.bag[idx].qty += delta;
    if (state.bag[idx].qty <= 0) state.bag.splice(idx, 1);
    renderBag();
  }

  function renderBag() {
    const countEl = $('#bag-count');
    const itemsEl = $('#bag-items');
    const totalEl = $('#bag-total');
    const waBtn = $('#wa-checkout-btn');

    const totalQty = state.bag.reduce((sum, item) => sum + item.qty, 0);
    if (countEl) countEl.textContent = totalQty;
    if (!itemsEl) return;

    if (state.bag.length === 0) {
      itemsEl.innerHTML = `<p style="color:var(--mahogany-soft);padding:2rem 0;text-align:center;">Your ritual bag is empty. Explore our 5 botanical lines to begin.</p>`;
      totalEl.textContent = formatINR(0);
      waBtn.setAttribute('href', '#discovery');
      return;
    }

    let grandTotal = 0;
    const linesForWa = [];

    itemsEl.innerHTML = state.bag
      .map((entry) => {
        const p = products.find((prod) => prod.id === entry.productId);
        if (!p) return '';
        const subtotal = p.price * entry.qty;
        grandTotal += subtotal;
        linesForWa.push(`• ${p.name} (${p.sku}) × ${entry.qty} = ${formatINR(subtotal)}`);
        return `
        <div class="bag-item">
          <div>
            <strong style="font-family:var(--font-serif);font-size:1.15rem;display:block;">${p.name}</strong>
            <small style="color:var(--olive);">${p.volume} · ${formatINR(p.price)}</small>
          </div>
          <div style="display:flex;align-items:center;gap:0.5rem;">
            <button type="button" class="choice-pill" style="padding:0.25rem 0.65rem;" data-qty-minus="${p.id}">-</button>
            <span style="min-width:18px;text-align:center;font-weight:600;">${entry.qty}</span>
            <button type="button" class="choice-pill" style="padding:0.25rem 0.65rem;" data-qty-plus="${p.id}">+</button>
          </div>
        </div>
      `;
      })
      .join('');

    totalEl.textContent = formatINR(grandTotal);

    const waMessage = `Hi Selvakumar! Testing the Aaranya Botanicals D2C bag flow:\n\n${linesForWa.join(
      '\n'
    )}\n\nEstimated Total: ${formatINR(grandTotal)}\nInterested in a custom D2C website like this!`;

    waBtn.setAttribute('href', `https://wa.me/918838038576?text=${encodeURIComponent(waMessage)}`);

    $$('[data-qty-minus]').forEach((b) => b.addEventListener('click', () => updateQty(b.dataset.qtyMinus, -1)));
    $$('[data-qty-plus]').forEach((b) => b.addEventListener('click', () => updateQty(b.dataset.qtyPlus, 1)));
  }

  function openBagDrawer() {
    $('#bag-drawer').classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeBagDrawer() {
    $('#bag-drawer').classList.remove('open');
    document.body.style.overflow = '';
  }

  // 9. Guided Discovery Form
  function initDiscovery() {
    $$('[data-skin]').forEach((btn) => {
      btn.addEventListener('click', () => {
        $$('[data-skin]').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        state.discovery.skin = btn.dataset.skin;
        state.discovery.skinLabel = btn.textContent.trim();
      });
    });

    $$('[data-mood]').forEach((btn) => {
      btn.addEventListener('click', () => {
        $$('[data-mood]').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        state.discovery.mood = btn.dataset.mood;
        state.discovery.moodLabel = btn.textContent.trim();
      });
    });

    const form = $('#discovery-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#visitor-name').value.trim() || 'Guest';
      const contact = $('#visitor-contact').value.trim() || 'Not specified';
      const channel = $('#visitor-channel').value;
      const notes = $('#visitor-notes').value.trim();

      const matches = products
        .filter((p) => p.tags.includes(state.discovery.mood) || p.tags.includes(state.discovery.skin))
        .slice(0, 3);

      const waText = `Hi Selvakumar! I'm ${name}.\nI tested the Aaranya Botanicals Guided Discovery flow:\n• Skin/Ritual Focus: ${state.discovery.skinLabel}\n• Mood/Intention: ${state.discovery.moodLabel}\n• Preferred Reply: ${channel} (${contact})\n${
        notes ? `• Notes: ${notes}\n` : ''
      }Suggested blends from preview: ${matches.map((m) => m.name).join(', ')}.`;

      const resultBox = $('#discovery-result');
      resultBox.style.display = 'block';
      resultBox.innerHTML = `
        <span class="eyebrow eyebrow--dark">Personal Ritual Match for ${name}</span>
        <h4 style="margin-top:0.35rem;">Recommended Starting Ritual</h4>
        <p style="font-size:0.88rem;color:var(--mahogany-soft);">
          Based on your preference for <strong>${state.discovery.skinLabel}</strong> and <strong>${state.discovery.moodLabel}</strong>, our founder recommends beginning with:
        </p>
        <div class="recommended-mini-list">
          ${matches
            .map(
              (m) => `
            <div class="recommended-mini-item">
              <div>
                <strong style="font-family:var(--font-serif);font-size:1.08rem;">${m.name}</strong>
                <div style="font-size:0.76rem;color:var(--olive);">${m.chakraOrPlanet} · ${formatINR(m.price)}</div>
              </div>
              <button type="button" class="btn btn-outline btn-sm" data-rec-add="${m.id}">Add</button>
            </div>
          `
            )
            .join('')}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
          <a class="btn btn-primary btn-sm" target="_blank" rel="noopener" href="https://wa.me/918838038576?text=${encodeURIComponent(
            waText
          )}">Send to Founder via WhatsApp</a>
          <a class="btn btn-outline btn-sm" href="mailto:selvakumarworkofficial@gmail.com?subject=${encodeURIComponent(
            'Aaranya Botanicals D2C Demo Enquiry — ' + name
          )}&body=${encodeURIComponent(waText)}">Send via Email</a>
        </div>
      `;

      $$('[data-rec-add]').forEach((b) =>
        b.addEventListener('click', () => {
          addToBag(b.dataset.recAdd);
          openBagDrawer();
        })
      );
    });
  }

  // 10. Scroll Progress Bar & Reveal Observer
  function initScrollEffects() {
    const bar = $('#scroll-progress-bar');
    if (bar) {
      window.addEventListener(
        'scroll',
        () => {
          const doc = document.documentElement;
          const scrollable = doc.scrollHeight - window.innerHeight;
          const pct = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
          bar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
        },
        { passive: true }
      );
    }

    const items = $$('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('in-view'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px 80px 0px' }
    );
    items.forEach((el) => observer.observe(el));
  }

  function init() {
    renderAlchemy();
    renderCollections();
    initCosmicRitualTabs();
    renderFilterTabs();
    renderEnergyStrip();
    renderProducts();
    renderBag();
    initDiscovery();
    initScrollEffects();

    // Founder letter toggle
    $('#founder-letter-toggle')?.addEventListener('click', () => {
      const box = $('#founder-letter-box');
      const btn = $('#founder-letter-toggle');
      if (!box) return;
      const isHidden = box.style.display === 'none';
      box.style.display = isHidden ? 'block' : 'none';
      btn.textContent = isHidden ? 'Close Founder’s Letter' : 'Read Founder’s Letter';
    });

    $('#mobile-menu-btn')?.addEventListener('click', () => $('#nav-links').classList.toggle('open'));
    $$('#nav-links a').forEach((link) => link.addEventListener('click', () => $('#nav-links').classList.remove('open')));

    $('#close-product-modal')?.addEventListener('click', () => closeModal('#product-modal'));
    $('#product-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'product-modal') closeModal('#product-modal');
    });

    $('#close-standard-modal')?.addEventListener('click', () => closeModal('#standard-modal'));
    $('#standard-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'standard-modal') closeModal('#standard-modal');
    });

    $$('[data-standard-page]').forEach((btn) => {
      btn.addEventListener('click', () => openStandardPage(btn.dataset.standardPage));
    });

    $('#open-bag-btn')?.addEventListener('click', openBagDrawer);
    $('#close-bag-btn')?.addEventListener('click', closeBagDrawer);
    $('#bag-drawer')?.addEventListener('click', (e) => {
      if (e.target.id === 'bag-drawer') closeBagDrawer();
    });

    $('#option-b-preview-btn')?.addEventListener('click', () => {
      alert(
        'Option B Preview: In the Full E-Commerce build, clicking here launches Razorpay / UPI Instant Checkout, generates a GST-compliant PDF invoice, triggers automated confirmation emails, and creates a shipping label.'
      );
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
