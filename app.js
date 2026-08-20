(function () {
  "use strict";

  const CAT = CATALOGUE;
  const TOTAL_PAGES = 28;

  const ICONS = {
    pot: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1.6 11.2a2 2 0 0 1-2 1.8H8.6a2 2 0 0 1-2-1.8L5 8z"/><path d="M3 8h18M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    spray: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 9h6l2-3h3M14 6L11 3M14 22l-1-9H9l-1 9zM9 13h5"/></svg>',
    soil: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 15c3-2 6 1 9-1s6-3 9-1M3 19c3-2 6 1 9-1s6-3 9-1"/><path d="M12 12V4M9 7l3-3 3 3"/></svg>',
    tool: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 1 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.8 2.8-2-2z"/></svg>',
    stand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M4 13h16M4 19h16"/><path d="M4 7v12M20 7v12"/></svg>',
    seed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2C8 6 5 10.5 5 14a7 7 0 0 0 14 0c0-3.5-3-8-7-12z"/></svg>',
    all: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>'
  };

  const COLOUR_HEX = {
    "cotta": "#C1592F", "zen grey": "#5B5B58", "cement": "#9AA3A6", "zen brown": "#6E4A45",
    "brown": "#7A3B2E", "white": "#FFFFFF", "black": "#1C1C1C", "bronze": "#6B4A2A",
    "purple clay": "#5B3B4A", "vintage green": "#8AA65C", "classic blue": "#4E7C9B",
    "dark brown": "#4A2E1E", "autumn rock": "#8C7A63", "gold": "#C7A24A", "antique gold": "#A8823C",
    "silver": "#B9BCC0", "green": "#2F8F5B", "n/a": "#CFC9B8"
  };

  function colourDot(name) {
    const hex = COLOUR_HEX[(name || "").toLowerCase()] || "#CFC9B8";
    return `<span class="dot" style="background:${hex}" title="${esc(name)}"></span>`;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function prodImg(page, idx) {
    return `assets/products/page${String(page).padStart(2, "0")}-${idx}.jpg`;
  }
  function pageImg(n) {
    return `assets/pages/page-${String(n).padStart(2, "0")}.jpg`;
  }

  // ---------------- Favourites (localStorage) ----------------
  const FAV_KEY = "baba_catalogue_favs_v2";
  function loadFavs() { try { return JSON.parse(localStorage.getItem(FAV_KEY)) || []; } catch (e) { return []; } }
  function saveFavs(list) { try { localStorage.setItem(FAV_KEY, JSON.stringify(list)); } catch (e) {} }
  let favs = loadFavs();
  function isFav(id) { return favs.some(f => f.id === id); }
  function toggleFav(tile) {
    const idx = favs.findIndex(f => f.id === tile.id);
    if (idx >= 0) { favs.splice(idx, 1); showToast("Removed from Saved"); }
    else { favs.push(tile); showToast("Saved for later"); }
    saveFavs(favs);
    renderFavStars();
  }
  function renderFavStars() {
    document.querySelectorAll(".tile-star, .detail-fav-btn").forEach(btn => {
      btn.classList.toggle("active", isFav(btn.dataset.id));
    });
  }
  function starSvg(filled) {
    return `<svg viewBox="0 0 24 24" width="14" height="14" fill="${filled ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3.5l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17.4l-5.4 2.9 1-6.1L3.2 10l6.1-.9L12 3.5z"/></svg>`;
  }

  // ---------------- Build flat tile list ----------------
  const TILES = [];
  CAT.categories.forEach(cat => {
    (cat.groups || []).forEach(group => {
      const groupTiles = [];
      (group.series || []).forEach((s, i) => {
        groupTiles.push({
          id: `${cat.id}:${group.page}:${i}`, catId: cat.id, catName: cat.name, catColor: cat.color, catIcon: cat.icon,
          page: group.page, idx: i, title: s.name, badge: s.badge,
          subtitle: (s.items && s.items[0]) ? s.items[0].art : "",
          kind: "series", data: s, heading: group.heading,
          search: `${s.name} ${(s.items||[]).map(x=>x.art).join(" ")} ${group.heading}`.toLowerCase()
        });
      });
      (group.products || []).forEach((p, i) => {
        groupTiles.push({
          id: `${cat.id}:${group.page}:${i}`, catId: cat.id, catName: cat.name, catColor: cat.color, catIcon: cat.icon,
          page: group.page, idx: i, title: p.name, nameZh: p.nameZh, badge: p.badge,
          subtitle: (p.skus && p.skus[0]) || "",
          kind: "product", data: p, heading: group.heading,
          search: `${p.name} ${p.nameZh||""} ${(p.skus||[]).join(" ")} ${group.heading}`.toLowerCase()
        });
      });
      (group.items || []).forEach((it, i) => {
        groupTiles.push({
          id: `${cat.id}:${group.page}:${i}`, catId: cat.id, catName: cat.name, catColor: cat.color, catIcon: cat.icon,
          page: group.page, idx: i, title: it.name, badge: null,
          subtitle: it.art || "",
          kind: "item", data: it, heading: group.heading,
          search: `${it.name} ${it.art||""} ${group.heading}`.toLowerCase()
        });
      });
      TILES.push({ page: group.page, heading: group.heading, catId: cat.id, tiles: groupTiles });
    });
  });

  const TILE_BY_ID = {};
  TILES.forEach(g => g.tiles.forEach(t => { TILE_BY_ID[t.id] = t; }));

  // ---------------- Filter chips ----------------
  const chipRow = document.getElementById("chipRow");
  let activeFilter = "all";

  function buildChips() {
    const allChip = chipEl("all", "All", ICONS.all, "#2F8F5B");
    chipRow.appendChild(allChip);
    CAT.categories.forEach(cat => {
      chipRow.appendChild(chipEl(cat.id, cat.name, ICONS[cat.icon] || "", cat.color));
    });
    setActiveChip("all");
  }
  function chipEl(id, label, iconSvg, color) {
    const btn = document.createElement("button");
    btn.className = "chip";
    btn.dataset.filter = id;
    btn.style.setProperty("--chip-color", shade(color, -0.35));
    btn.style.setProperty("--chip-border", color);
    btn.style.setProperty("--chip-bg", tint(color));
    btn.innerHTML = `${iconSvg}<span>${esc(label)}</span>`;
    btn.addEventListener("click", () => {
      activeFilter = id;
      setActiveChip(id);
      renderTiles();
    });
    return btn;
  }
  function tint(hex) {
    const {r,g,b} = hexToRgb(hex);
    return `rgba(${r},${g},${b},0.13)`;
  }
  function shade(hex, amt) {
    const {r,g,b} = hexToRgb(hex);
    const f = v => Math.max(0, Math.min(255, Math.round(v + (amt<0 ? -v*Math.abs(amt) : (255-v)*amt))));
    return `rgb(${f(r)},${f(g)},${f(b)})`;
  }
  function hexToRgb(hex) {
    hex = hex.replace("#","");
    if (hex.length===3) hex = hex.split("").map(c=>c+c).join("");
    const num = parseInt(hex,16);
    return { r:(num>>16)&255, g:(num>>8)&255, b:num&255 };
  }
  function setActiveChip(id) {
    chipRow.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c.dataset.filter === id));
  }

  // ---------------- Tile rendering ----------------
  function tileHTML(t) {
    const fav = isFav(t.id);
    return `
    <div class="tile" data-tileid="${esc(t.id)}" role="button" tabindex="0">
      <div class="tile-photo" style="--fb-bg:${tint(t.catColor)}; --fb-fg:${t.catColor}">
        <img src="${prodImg(t.page, t.idx)}" alt="${esc(t.title)}" loading="lazy"
             onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
        <div class="tile-fallback" style="display:none;">${ICONS[t.catIcon] || ""}</div>
        ${t.badge ? `<span class="tile-badge">${esc(t.badge)}</span>` : ""}
        <button class="tile-star${fav ? ' active' : ''}" data-id="${esc(t.id)}" aria-label="Save">${starSvg(fav)}</button>
      </div>
      <div class="tile-text">
        <div class="tile-name">${esc(t.title)}</div>
        ${t.subtitle ? `<div class="tile-sub">${esc(t.subtitle)}</div>` : ""}
      </div>
    </div>`;
  }

  function renderTiles() {
    const q = searchInput.value.trim().toLowerCase();
    const container = document.getElementById("tileSections");
    const emptyState = document.getElementById("emptyState");
    container.innerHTML = "";

    let groups = TILES;
    if (activeFilter !== "all") groups = groups.filter(g => g.catId === activeFilter);

    if (q) {
      // flat filtered results, no section headers
      let matches = [];
      groups.forEach(g => g.tiles.forEach(t => { if (t.search.includes(q)) matches.push(t); }));
      if (!matches.length) {
        emptyState.hidden = false;
        return;
      }
      emptyState.hidden = true;
      const wrap = document.createElement("div");
      wrap.className = "tile-section";
      wrap.innerHTML = `<div class="tile-section-head"><h3>${matches.length} result${matches.length===1?"":"s"}</h3></div><div class="tile-grid">${matches.map(tileHTML).join("")}</div>`;
      container.appendChild(wrap);
      return;
    }

    emptyState.hidden = true;
    groups.forEach(g => {
      const wrap = document.createElement("div");
      wrap.className = "tile-section";
      wrap.innerHTML = `
        <div class="tile-section-head">
          <h3>${esc(g.heading)}</h3>
          <button class="tsh-page" data-openpage="${g.page}">p.${g.page} →</button>
        </div>
        <div class="tile-grid">${g.tiles.map(tileHTML).join("")}</div>`;
      container.appendChild(wrap);
    });
  }

  // ---------------- Detail sheet ----------------
  const detailSheet = document.getElementById("detailSheet");
  const detailBody = document.getElementById("detailBody");

  function openDetail(tile) {
    const t = tile;
    let inner = "";
    if (t.kind === "series") {
      const s = t.data;
      inner = `
        <table class="spec-table"><thead><tr><th>Art No.</th><th>Ø/Size mm</th><th>H mm</th><th>Saucer</th></tr></thead><tbody>
        ${(s.items||[]).map(it => `<tr><td class="art-no">${esc(it.art)}</td><td>${esc(it.dia??"—")}</td><td>${esc(it.h??"—")}</td><td>${esc(it.saucer??"—")}</td></tr>`).join("")}
        </tbody></table>
        ${s.colours ? `<div class="colour-row">${s.colours.map(colourDot).join("")}<span class="colour-label">${s.colours.join(" · ")}</span></div>` : ""}
      `;
    } else if (t.kind === "product") {
      const p = t.data;
      inner = `
        ${p.desc ? `<p class="detail-desc">${esc(p.desc)}</p>` : ""}
        <div class="sku-row">${(p.skus||[]).map(sk => `<span class="sku-chip">${esc(sk)}</span>`).join("")}</div>
      `;
    } else {
      const it = t.data;
      inner = `
        ${it.dims ? `<p class="fits-row"><strong>Size:</strong> ${esc(it.dims)}</p>` : ""}
        ${it.fits ? `<p class="fits-row"><strong>Fits:</strong> ${esc(it.fits)}</p>` : ""}
        ${it.desc ? `<p class="detail-desc">${esc(it.desc)}</p>` : ""}
        ${it.pack ? `<p class="fits-row"><strong>Pack:</strong> ${esc(it.pack)}</p>` : ""}
        ${it.colours ? `<div class="colour-row">${it.colours.map(colourDot).join("")}</div>` : ""}
      `;
    }
    const fav = isFav(t.id);
    detailBody.innerHTML = `
      <div class="detail-photo">
        <img src="${prodImg(t.page, t.idx)}" alt="${esc(t.title)}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
        <div class="tile-fallback" style="display:none; --fb-bg:${tint(t.catColor)}; --fb-fg:${t.catColor}">${ICONS[t.catIcon]||""}</div>
      </div>
      <div class="detail-cat">${esc(t.catName)} · p.${t.page}</div>
      <h2 class="detail-title">${esc(t.title)}</h2>
      ${t.nameZh ? `<p class="detail-zh">${esc(t.nameZh)}</p>` : ""}
      ${inner}
      <div class="detail-actions">
        <button class="detail-fav-btn${fav ? ' active' : ''}" data-id="${esc(t.id)}">${starSvg(fav)} ${fav ? "Saved" : "Save"}</button>
        <button class="detail-page-btn" data-openpage="${t.page}">View catalogue page →</button>
      </div>
    `;
    detailSheet.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeDetail() {
    detailSheet.hidden = true;
    document.body.style.overflow = "";
  }
  document.getElementById("detailClose").addEventListener("click", closeDetail);
  document.getElementById("detailBackdrop").addEventListener("click", closeDetail);

  // ---------------- Global click delegation ----------------
  document.addEventListener("click", (e) => {
    const star = e.target.closest(".tile-star");
    if (star) {
      e.stopPropagation();
      const t = TILE_BY_ID[star.dataset.id];
      if (t) toggleFav(t);
      return;
    }
    const favBtn = e.target.closest(".detail-fav-btn");
    if (favBtn) {
      const t = TILE_BY_ID[favBtn.dataset.id];
      if (t) {
        toggleFav(t);
        const nowFav = isFav(t.id);
        favBtn.classList.toggle("active", nowFav);
        favBtn.innerHTML = `${starSvg(nowFav)} ${nowFav ? "Saved" : "Save"}`;
      }
      return;
    }
    const tileBtn = e.target.closest(".tile[data-tileid]");
    if (tileBtn) {
      const t = TILE_BY_ID[tileBtn.dataset.tileid];
      if (t) openDetail(t);
      return;
    }
    const pageBtn = e.target.closest("[data-openpage]");
    if (pageBtn) { openPageViewer(parseInt(pageBtn.dataset.openpage, 10)); return; }
  });

  // ---------------- Search ----------------
  const searchInput = document.getElementById("searchInput");
  const clearSearch = document.getElementById("clearSearch");
  searchInput.addEventListener("input", () => {
    clearSearch.hidden = !searchInput.value;
    renderTiles();
  });
  clearSearch.addEventListener("click", () => {
    searchInput.value = ""; clearSearch.hidden = true; renderTiles(); searchInput.focus();
  });

  // ---------------- Favourites view ----------------
  function renderFavourites() {
    const grid = document.getElementById("favTiles");
    const empty = document.getElementById("favEmpty");
    if (!favs.length) { grid.innerHTML = ""; empty.hidden = false; return; }
    empty.hidden = true;
    grid.innerHTML = favs.map(f => {
      const t = TILE_BY_ID[f.id] || f;
      return tileHTML(t);
    }).join("");
  }

  // ---------------- About ----------------
  document.getElementById("aboutCompany").textContent = CAT.contact.company;
  document.getElementById("aboutAddress").textContent = CAT.contact.address;
  document.getElementById("aboutContact").textContent = `Tel ${CAT.contact.tel}  ·  Fax ${CAT.contact.fax}`;
  document.getElementById("aboutWeb").innerHTML = `${esc(CAT.contact.facebook)} &nbsp;·&nbsp; ${esc(CAT.contact.website)}`;
  document.getElementById("aboutFlipbook").addEventListener("click", () => openPageViewer(1));

  // ---------------- Page viewer (flipbook) ----------------
  const pv = document.getElementById("pageViewer");
  const pvImage = document.getElementById("pvImage");
  const pvCounter = document.getElementById("pvCounter");
  const pvLabel = document.getElementById("pvLabel");
  let pvPage = 1, zoomed = false;

  function openPageViewer(n) {
    pvPage = Math.min(Math.max(n, 1), TOTAL_PAGES);
    pv.hidden = false;
    document.body.style.overflow = "hidden";
    renderPvPage();
  }
  function closePageViewer() { pv.hidden = true; document.body.style.overflow = ""; }
  function renderPvPage() {
    zoomed = false;
    pvImage.style.width = "";
    pvImage.src = pageImg(pvPage);
    pvCounter.textContent = `${pvPage} / ${TOTAL_PAGES}`;
    const cat = CAT.categories.find(c => c.pages.includes(pvPage));
    pvLabel.textContent = cat ? cat.name : "Baba Catalogue";
    document.getElementById("pvStage").scrollTop = 0;
  }
  document.getElementById("pvClose").addEventListener("click", closePageViewer);
  document.getElementById("pvPrev").addEventListener("click", () => { if (pvPage > 1) { pvPage--; renderPvPage(); } });
  document.getElementById("pvNext").addEventListener("click", () => { if (pvPage < TOTAL_PAGES) { pvPage++; renderPvPage(); } });
  pvImage.addEventListener("click", () => { zoomed = !zoomed; pvImage.style.width = zoomed ? "220%" : ""; });
  document.getElementById("openFlipbook").addEventListener("click", () => openPageViewer(1));

  let touchX = null;
  document.getElementById("pvStage").addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  document.getElementById("pvStage").addEventListener("touchend", (e) => {
    if (touchX == null || zoomed) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 60) {
      if (dx < 0 && pvPage < TOTAL_PAGES) { pvPage++; renderPvPage(); }
      else if (dx > 0 && pvPage > 1) { pvPage--; renderPvPage(); }
    }
    touchX = null;
  });

  // ---------------- View routing ----------------
  let currentView = "home";
  function navigateTo(view) {
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    document.getElementById(`view-${view}`).classList.add("active");
    document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.view === view));
    if (view === "favourites") renderFavourites();
    currentView = view;
    document.getElementById("main").scrollTop = 0;
    window.scrollTo(0, 0);
  }
  document.querySelectorAll(".nav-btn").forEach(btn => btn.addEventListener("click", () => navigateTo(btn.dataset.view)));
  document.getElementById("homeBtn").addEventListener("click", () => navigateTo("home"));

  // ---------------- PWA install prompt ----------------
  let deferredPrompt = null;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault(); deferredPrompt = e;
    document.getElementById("installBanner").hidden = false;
  });
  document.getElementById("installBtn").addEventListener("click", async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null;
    document.getElementById("installBanner").hidden = true;
  });
  window.addEventListener("appinstalled", () => {
    document.getElementById("installBanner").hidden = true;
    showToast("Baba Catalogue installed");
  });

  // ---------------- Toast ----------------
  let toastTimer = null;
  function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.hidden = true; }, 1800);
  }

  // ---------------- Service worker ----------------
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => { navigator.serviceWorker.register("sw.js").catch(() => {}); });
  }

  // ---------------- init ----------------
  buildChips();
  renderTiles();
  navigateTo("home");
})();
