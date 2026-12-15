/* FORGE AI — application logic (vanilla JS, no dependencies) */
(() => {
  "use strict";

  /* ---------- Icons ---------- */
  const ICON_PATHS = {
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1L12 21l7.7-7.6 1.1-1a5.5 5.5 0 0 0 0-7.8Z"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    spark: '<path d="m12 3 1.9 5.8L20 10.7l-5.1 3.8L16.8 21 12 17.3 7.2 21l1.9-6.5L4 10.7l6.1-1.9L12 3Z"/>',
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
    video: '<rect x="2" y="5" width="14" height="14" rx="2"/><path d="m22 8-6 4 6 4V8Z"/>',
    motion: '<circle cx="12" cy="12" r="4"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',
    ui: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M9 21V9"/>',
    research: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3M8 11h6M11 8v6"/>',
    writing: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    audio: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    productivity: '<path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z"/>',
    threed: '<path d="m12 2 9 5v10l-9 5-9-5V7l9-5Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>'
  };

  const icon = (name, extra = "") =>
    `<svg class="icon ${extra}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name] || ""}</svg>`;

  /* ---------- Helpers / state ---------- */
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const categoryById = new Map(CATEGORIES.map((category) => [category.id, category]));
  const toolById = new Map(TOOLS.map((tool) => [tool.id, tool]));
  const PRICE_ORDER = { Free: 0, Freemium: 1, Paid: 2, Unknown: 3 };
  const DEFAULT_DIRECTORY_TITLE = "Discover your next advantage.";
  const PATHWAYS = {
    creative: {
      label: "Creative AI",
      icon: "spark",
      title: "Creative AI, <em>assembled.</em>",
      description: "Image, video, motion and interface tools for turning a brief into something you can see.",
      categories: ["image", "video", "motion", "uiux"]
    },
    developer: {
      label: "Developer AI",
      icon: "code",
      title: "Build with <em>developer AI.</em>",
      description: "Assistants and agents for writing, reviewing and shipping code in the environment you already use.",
      categories: ["coding"]
    },
    research: {
      label: "Research AI",
      icon: "research",
      title: "Research, <em>accelerated.</em>",
      description: "Search, reading and synthesis tools for finding the signal in a dense field of sources.",
      categories: ["research"]
    }
  };
  const STORAGE = {
    favorites: "forge.favorites.v1",
    compare: "forge.compare.v1",
    newsletter: "forge.newsletter.v1",
    suggestions: "forge.suggestions.v1"
  };

  const readStore = (key, fallback) => {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed == null ? fallback : parsed;
    } catch {
      return fallback;
    }
  };

  const writeStore = (key, value) => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage can be blocked; the UI still works for this session */
    }
  };

  const state = {
    query: "",
    category: "all",
    pathway: null,
    sort: "az",
    favorites: new Set(
      (Array.isArray(readStore(STORAGE.favorites, [])) ? readStore(STORAGE.favorites, []) : [])
        .filter((id) => toolById.has(id))
    ),
    compare: new Set(
      (Array.isArray(readStore(STORAGE.compare, [])) ? readStore(STORAGE.compare, []) : [])
        .filter((id) => toolById.has(id))
        .slice(0, 3)
    ),
    limit: 12,
    loading: true
  };

  const catOf = (tool) => categoryById.get(tool.category) || { id: "", name: "", short: "" };
  const priceClass = (tool) => `price-${String(tool.pricing).toLowerCase()}`;
  const priceBadge = (tool) => `<span class="price-badge ${priceClass(tool)}">${tool.pricing}</span>`;
  const escapeHtml = (value) =>
    String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]);

  const categoryCount = (id) => TOOLS.filter((tool) => tool.category === id).length;
  const pathwayTools = (key) => {
    const pathway = PATHWAYS[key];
    if (!pathway) return [];
    const categoryIds = new Set(pathway.categories);
    return TOOLS.filter((tool) => categoryIds.has(tool.category));
  };

  /* ---------- Card templates ---------- */
  function toolCard(tool, index = 0) {
    const fav = state.favorites.has(tool.id);
    const comp = state.compare.has(tool.id);
    return `
      <article class="tool-card" data-tool-card="${tool.id}" tabindex="0" aria-label="${tool.name} — open tool details" style="--i:${Math.min(index, 10)}">
        <div class="tool-card-top">
          <span class="tool-logo" aria-hidden="true">${tool.logo}</span>
          <div class="tool-card-actions">
            ${priceBadge(tool)}
            <button class="icon-btn fav-btn ${fav ? "is-on" : ""}" type="button" data-fav="${tool.id}" aria-pressed="${fav}" aria-label="${fav ? "Remove" : "Save"} ${tool.name} ${fav ? "from" : "to"} favorites">${icon("heart")}</button>
          </div>
        </div>
        <span class="tool-cat">${catOf(tool).short}</span>
        <h3>${tool.name}</h3>
        <p>${tool.description}</p>
        <div class="tool-tags">${tool.tags.slice(0, 3).map((tag) => `<span class="mini-tag">${tag}</span>`).join("")}</div>
        <div class="tool-card-foot">
          <button class="compare-toggle ${comp ? "is-on" : ""}" type="button" data-compare="${tool.id}" aria-pressed="${comp}">${icon(comp ? "check" : "plus")} ${comp ? "Added" : "Compare"}</button>
          <button class="details-link" type="button" data-detail="${tool.id}">Details ${icon("arrow")}</button>
        </div>
      </article>`;
  }

  function featureCard(tool, large = false) {
    const fav = state.favorites.has(tool.id);
    return `
      <article class="feature-card ${large ? "feature-card--large" : "feature-card--small"}" data-tool-card="${tool.id}" tabindex="0" aria-label="${tool.name} — open tool details">
        <div class="feature-top">
          <span class="feature-badge">Editor's pick</span>
          <button class="icon-btn fav-btn ${fav ? "is-on" : ""}" type="button" data-fav="${tool.id}" aria-pressed="${fav}" aria-label="${fav ? "Remove" : "Save"} ${tool.name} ${fav ? "from" : "to"} favorites">${icon("heart")}</button>
        </div>
        <span class="tool-logo" aria-hidden="true">${tool.logo}</span>
        <span class="tool-category">${catOf(tool).short}</span>
        <h3>${tool.name}</h3>
        <p class="feature-tagline">${tool.tagline || tool.bestFor}</p>
        <p class="feature-desc">${large ? tool.description : tool.bestFor}</p>
        <div class="feature-tags">${tool.capabilities.slice(0, large ? 4 : 2).map((item) => `<span class="mini-tag">${item}</span>`).join("")}</div>
        <div class="feature-foot">
          <button class="btn btn-ghost btn-sm" type="button" data-detail="${tool.id}">Open profile</button>
          <a class="feature-visit" href="${tool.url}" target="_blank" rel="noopener noreferrer">Official site ${icon("external")}</a>
        </div>
      </article>`;
  }

  const skeletonCard = () => `
    <div class="skeleton-card" aria-hidden="true">
      <div class="sk sk-logo"></div>
      <div class="sk sk-line w40"></div>
      <div class="sk sk-line w70"></div>
      <div class="sk sk-line w90"></div>
      <div class="sk sk-line w70"></div>
    </div>`;

  /* ---------- Render: categories, featured, trending, filters ---------- */
  function renderCategories() {
    const grid = $("#categoryGrid");
    if (!grid) return;
    const pathwayCategories = state.pathway ? PATHWAYS[state.pathway].categories : [];
    grid.innerHTML = CATEGORIES.map((category) => {
      const active = state.category === category.id;
      const inPathway = pathwayCategories.includes(category.id);
      return `
        <button class="category-card ${active ? "is-active" : ""} ${inPathway ? "is-pathway" : ""}" type="button" data-category="${category.id}" aria-pressed="${active}">
          <span class="category-icon">${icon(category.icon)}</span>
          <h3>${category.name}</h3>
          <p>${category.description}</p>
          <span class="category-meta">
            <span><b>${categoryCount(category.id)}</b> tools</span>
            <span class="arrow">${icon("arrow")}</span>
          </span>
        </button>`;
    }).join("");
  }

  function renderFeatured() {
    const grid = $("#featuredGrid");
    if (!grid) return;
    const featured = TOOLS.filter((tool) => tool.featured);
    if (!featured.length) {
      grid.innerHTML = `<div class="empty-state"><h3>No featured tools yet.</h3><p>Mark a tool as featured in the data file to show it here.</p></div>`;
      return;
    }
    const [first, ...rest] = featured;
    grid.innerHTML = featureCard(first, true) + rest.map((tool) => featureCard(tool, false)).join("");
  }

  function renderTrending() {
    const list = $("#trendingList");
    if (!list) return;
    const trending = TOOLS.filter((tool) => tool.trending).sort((a, b) => a.trending - b.trending);
    list.innerHTML = trending.map((tool, index) => `
      <button class="trending-row" type="button" data-detail="${tool.id}">
        <span class="trending-rank">${String(index + 1).padStart(2, "0")}</span>
        <span class="tool-logo" aria-hidden="true">${tool.logo}</span>
        <div class="trending-info">
          <h3>${tool.name}<span>${catOf(tool).short}</span></h3>
          <p>${tool.bestFor}</p>
        </div>
        <span class="trending-price">${priceBadge(tool)}</span>
        <span class="trending-arrow">${icon("arrow")}</span>
      </button>`).join("");
  }

  function renderFilterChips() {
    const wrap = $("#filterChips");
    if (!wrap) return;
    const items = [
      { id: "all", label: "All tools", count: TOOLS.length },
      ...CATEGORIES.map((category) => ({ id: category.id, label: category.short, count: categoryCount(category.id) })),
      { id: "favorites", label: "Favorites", count: state.favorites.size, icon: "heart" }
    ];
    wrap.innerHTML = items.map((item) => {
      const active = !state.pathway && state.category === item.id;
      return `
      <button class="chip ${active ? "is-active" : ""}" type="button" data-filter="${item.id}" aria-pressed="${active}">
        ${item.icon ? icon(item.icon) : ""}${item.label}<span class="chip-count">${item.count}</span>
      </button>`;
    }).join("");
  }

  function setDirectoryTitle(title, animate = false) {
    const target = $("#directoryTitle");
    if (!target) return;
    target.innerHTML = title;
    if (animate && window.gsap && !reduceMotion) {
      window.gsap.fromTo(target, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: "power3.out", overwrite: true });
    }
  }

  function renderPathwayBanner() {
    const banner = $("#pathwayBanner");
    if (!banner) return;
    const pathway = PATHWAYS[state.pathway];
    if (!pathway) {
      banner.hidden = true;
      return;
    }
    const tools = pathwayTools(state.pathway);
    $("#pathwayIcon").innerHTML = icon(pathway.icon);
    $("#pathwayTitle").textContent = pathway.label;
    $("#pathwayDesc").textContent = pathway.description;
    $("#pathwayCount").textContent = String(tools.length);
    $("#pathwayCats").innerHTML = pathway.categories.map((id) => {
      const category = categoryById.get(id);
      return category ? `<button class="pathway-cat" type="button" data-pathway-cat="${id}">${category.short}</button>` : "";
    }).join("");
    banner.hidden = false;
  }

  function animatePathwayView() {
    if (!window.gsap || reduceMotion) return;
    const banner = $("#pathwayBanner");
    if (banner) {
      window.gsap.fromTo(banner, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out", overwrite: true });
    }
    const cards = $$("#toolGrid .tool-card");
    if (cards.length) {
      window.gsap.fromTo(cards, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.035, ease: "power3.out", overwrite: true });
    }
  }

  function openPathway(key) {
    const pathway = PATHWAYS[key];
    if (!pathway) return;
    state.pathway = key;
    state.category = "all";
    state.query = "";
    state.limit = 12;
    state.sort = "az";
    const sort = $("#sortSelect");
    if (sort) sort.value = "az";
    syncSearchInputs("clear");
    closeSuggestions();
    renderCategories();
    renderPathwayBanner();
    setDirectoryTitle(pathway.title, true);
    renderDirectory();
    animatePathwayView();
    scrollToElement($("#directory"));
    const count = pathwayTools(key).length;
    showToast(`${pathway.label} pathway · ${count} tools in orbit`);
  }

  function clearPathway() {
    if (!state.pathway) return;
    state.pathway = null;
    state.category = "all";
    state.limit = 12;
    renderPathwayBanner();
    setDirectoryTitle(DEFAULT_DIRECTORY_TITLE, true);
    renderCategories();
    renderDirectory();
    showToast("Pathway closed. Showing all tools.");
  }

  /* ---------- Render: directory ---------- */
  function matchesQuery(tool, query) {
    if (!query) return true;
    const category = catOf(tool);
    const haystack = [
      tool.name,
      category.name,
      category.short,
      tool.description,
      tool.bestFor,
      tool.pricing,
      tool.tags.join(" "),
      tool.capabilities.join(" "),
      tool.useCases.join(" ")
    ].join(" ").toLowerCase();
    return query.toLowerCase().split(/\s+/).filter(Boolean).every((word) => haystack.includes(word));
  }

  function getFilteredTools() {
    let list = TOOLS.slice();
    if (state.pathway) {
      const categoryIds = new Set(PATHWAYS[state.pathway].categories);
      list = list.filter((tool) => categoryIds.has(tool.category));
    } else if (state.category === "favorites") {
      list = list.filter((tool) => state.favorites.has(tool.id));
    } else if (state.category !== "all") {
      list = list.filter((tool) => tool.category === state.category);
    }
    if (state.query) list = list.filter((tool) => matchesQuery(tool, state.query));

    switch (state.sort) {
      case "za":
        list.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case "category":
        list.sort((a, b) => catOf(a).name.localeCompare(catOf(b).name) || a.name.localeCompare(b.name));
        break;
      case "pricing":
        list.sort((a, b) => (PRICE_ORDER[a.pricing] ?? 9) - (PRICE_ORDER[b.pricing] ?? 9) || a.name.localeCompare(b.name));
        break;
      default:
        list.sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }

  function emptyState() {
    const favoritesView = state.category === "favorites";
    return `
      <div class="empty-state">
        <span class="empty-icon">${icon(favoritesView ? "heart" : "search")}</span>
        <h3>${favoritesView ? "Nothing saved yet." : "No tools match that search."}</h3>
        <p>${favoritesView
          ? "Tap the heart on any tool to keep it here. Your saved tools stay on this device."
          : "Try a broader task — “video”, “code”, “music” — or clear the filters to see the full directory."}</p>
        <button class="btn btn-ghost btn-sm" type="button" data-clear-filters>Clear filters</button>
      </div>`;
  }

  function renderActiveFilter(total) {
    const active = $("#activeFilter");
    if (!active) return;
    const parts = [];
    if (state.pathway) parts.push(PATHWAYS[state.pathway].label);
    else if (state.category === "favorites") parts.push("Favorites");
    else if (state.category !== "all" && categoryById.has(state.category)) parts.push(categoryById.get(state.category).name);
    if (state.query) parts.push(`“${escapeHtml(state.query)}”`);
    if (!parts.length) {
      active.hidden = true;
      active.innerHTML = "";
      return;
    }
    active.hidden = false;
    active.innerHTML = `
      <span>Showing <strong>${parts.join(" + ")}</strong> · ${total} result${total === 1 ? "" : "s"}</span>
      <button type="button" data-clear-filters>Clear filters</button>`;
  }

  function renderDirectory() {
    const grid = $("#toolGrid");
    if (!grid) return;

    if (state.loading) {
      grid.innerHTML = Array.from({ length: 6 }, skeletonCard).join("");
      const results = $("#resultsCount");
      if (results) results.textContent = "Loading tools…";
      const more = $("#loadMoreWrap");
      if (more) more.hidden = true;
      renderFilterChips();
      return;
    }

    const all = getFilteredTools();
    const visible = all.slice(0, state.limit);
    grid.innerHTML = visible.length ? visible.map((tool, index) => toolCard(tool, index)).join("") : emptyState();

    const more = $("#loadMoreWrap");
    if (more) more.hidden = all.length <= state.limit;

    const results = $("#resultsCount");
    if (results) {
      results.textContent = all.length
        ? `Showing ${visible.length} of ${all.length} matching tool${all.length === 1 ? "" : "s"}`
        : "No matching tools";
    }

    renderFilterChips();
    renderActiveFilter(all.length);
  }

  /* ---------- Render: favorites, comparison ---------- */
  function renderFavorites() {
    const grid = $("#favoritesGrid");
    if (!grid) return;
    const favorites = TOOLS.filter((tool) => state.favorites.has(tool.id)).sort((a, b) => a.name.localeCompare(b.name));
    const clear = $("#favoritesClear");
    if (clear) clear.disabled = favorites.length === 0;

    if (!favorites.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <span class="empty-icon">${icon("heart")}</span>
          <h3>Your forge is waiting.</h3>
          <p>Save tools with the heart icon and they will be waiting here next time you visit. Your collection is stored in this browser.</p>
          <a class="btn btn-ghost btn-sm" href="#directory">Browse the directory</a>
        </div>`;
      return;
    }
    grid.innerHTML = favorites.map((tool, index) => toolCard(tool, index)).join("");
  }

  function renderCompareSlots() {
    const wrap = $("#compareSlots");
    if (!wrap) return;
    const ids = [...state.compare];
    wrap.innerHTML = Array.from({ length: 3 }, (_, index) => {
      const tool = toolById.get(ids[index]);
      if (!tool) {
        return `
          <div class="compare-slot">
            <span class="slot-index">0${index + 1}</span>
            <button class="slot-add" type="button" data-slot-add>
              <span class="slot-plus">${icon("plus")}</span>
              <strong>Choose a tool</strong>
              <small>Add from the directory</small>
            </button>
          </div>`;
      }
      return `
        <div class="compare-slot is-filled">
          <span class="slot-index">0${index + 1}</span>
          <button class="slot-remove" type="button" data-remove-compare="${tool.id}" aria-label="Remove ${tool.name} from comparison">×</button>
          <div class="slot-filled-head">
            <span class="tool-logo" aria-hidden="true">${tool.logo}</span>
            <div>
              <h3>${tool.name}</h3>
              <span class="tool-cat">${catOf(tool).short}</span>
            </div>
          </div>
          ${priceBadge(tool)}
          <div class="slot-tags">${tool.capabilities.slice(0, 2).map((item) => `<span class="mini-tag">${item}</span>`).join("")}</div>
          <button class="slot-detail" type="button" data-detail="${tool.id}">View profile ${icon("arrow")}</button>
        </div>`;
    }).join("");
  }

  function renderDock() {
    const dock = $("#compareDock");
    if (!dock) return;
    const tools = [...state.compare].map((id) => toolById.get(id)).filter(Boolean);
    dock.hidden = tools.length === 0;
    $("#dockTools").innerHTML = tools.map((tool) => `<span class="dock-logo" title="${tool.name}">${tool.logo}</span>`).join("");
    if (tools.length && !reduceMotion) {
      requestAnimationFrame(() => dock.classList.add("is-visible"));
    } else if (tools.length) {
      dock.classList.add("is-visible");
    } else {
      dock.classList.remove("is-visible");
    }
    updateCompareUI();
  }

  function updateCompareUI() {
    const count = state.compare.size;
    $$("[data-compare]").forEach((button) => {
      const on = state.compare.has(button.dataset.compare);
      button.classList.toggle("is-on", on);
      button.setAttribute("aria-pressed", String(on));
      if (button.classList.contains("compare-toggle")) {
        button.innerHTML = `${icon(on ? "check" : "plus")} ${on ? "Added" : "Compare"}`;
      } else if (button.classList.contains("compare-detail-btn")) {
        button.innerHTML = `${icon("plus")} ${on ? "Added to compare" : "Add to compare"}`;
      }
    });

    const open = $("#compareOpenBtn");
    if (open) {
      open.disabled = count < 2;
      open.textContent = count ? `Compare ${count} tool${count === 1 ? "" : "s"}` : "Compare tools";
    }
    const clear = $("#compareClearBtn");
    if (clear) clear.disabled = count === 0;
    const hint = $("#compareHint");
    if (hint) {
      hint.textContent = count === 0
        ? "Select two or three tools to unlock the comparison."
        : count === 1
          ? "One tool selected. Add one more to compare."
          : `${count} tools ready to compare side by side.`;
    }
    const dockCompare = $("#dockCompare");
    if (dockCompare) {
      dockCompare.disabled = count < 2;
      dockCompare.textContent = count >= 2 ? `Compare ${count}` : "Compare";
    }
    const status = $("#dockStatus");
    if (status) status.textContent = `${count} of 3 selected`;
  }

  function updateFavoriteUI() {
    $$("[data-fav]").forEach((button) => {
      const on = state.favorites.has(button.dataset.fav);
      const tool = toolById.get(button.dataset.fav);
      button.classList.toggle("is-on", on);
      button.setAttribute("aria-pressed", String(on));
      if (tool) {
        button.setAttribute("aria-label", `${on ? "Remove" : "Save"} ${tool.name} ${on ? "from" : "to"} favorites`);
      }
      if (button.classList.contains("fav-detail-btn")) {
        button.innerHTML = `${icon("heart")} ${on ? "Saved to favorites" : "Save to favorites"}`;
      }
    });
    const count = $("#headerFavCount");
    if (count) count.textContent = state.favorites.size;
  }

  function syncSearchInputs(source = "") {
    const smart = $("#smartSearch");
    const directory = $("#directorySearch");
    if (smart && source !== "smart" && smart.value !== state.query) smart.value = state.query;
    if (directory && source !== "directory" && directory.value !== state.query) directory.value = state.query;
    const clear = $("#searchClear");
    if (clear) clear.hidden = !state.query;
  }

  /* ---------- Search suggestions ---------- */
  function closeSuggestions() {
    const panel = $("#searchResults");
    if (panel) panel.hidden = true;
  }

  function renderSuggestions() {
    const panel = $("#searchResults");
    const smart = $("#smartSearch");
    if (!panel || !smart) return;
    const query = state.query.trim();
    if (!query) {
      closeSuggestions();
      return;
    }
    const results = TOOLS.filter((tool) => matchesQuery(tool, query))
      .sort((a, b) => a.name.localeCompare(b.name))
      .slice(0, 5);
    const total = TOOLS.filter((tool) => matchesQuery(tool, query)).length;

    if (!results.length) {
      panel.innerHTML = `<div class="search-empty">No tools match “${escapeHtml(query)}”. Try a task like “video”, “code” or “music”.</div>`;
    } else {
      panel.innerHTML = results.map((tool) => `
        <button class="search-result" type="button" data-result="${tool.id}">
          <span class="tool-logo" aria-hidden="true">${tool.logo}</span>
          <span class="search-result-copy">
            <strong>${tool.name}</strong>
            <small>${catOf(tool).name} · ${tool.pricing}</small>
          </span>
          <span class="search-result-arrow" aria-hidden="true">↗</span>
        </button>`).join("") +
        `<button class="search-viewall" type="button" data-view-all>View all ${total} result${total === 1 ? "" : "s"} in the directory →</button>`;
    }
    panel.hidden = false;
  }

  function setQuery(value, source = "input") {
    state.query = value.trim();
    state.limit = 12;
    syncSearchInputs(source);
    renderDirectory();
    if (source === "smart") renderSuggestions();
    else if (source === "directory" || source === "chip" || source === "clear") closeSuggestions();
  }

  /* ---------- Actions ---------- */
  let toastTimer = null;
  function showToast(message) {
    const toast = $("#toast");
    const text = $("#toastMessage");
    if (!toast || !text) return;
    text.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2800);
  }

  function toggleFavorite(id) {
    const tool = toolById.get(id);
    if (!tool) return;
    const wasSaved = state.favorites.has(id);
    if (wasSaved) state.favorites.delete(id);
    else state.favorites.add(id);
    writeStore(STORAGE.favorites, [...state.favorites]);
    updateFavoriteUI();
    renderFavorites();
    if (state.category === "favorites") renderDirectory();
    else renderFilterChips();
    showToast(wasSaved ? `${tool.name} removed from favorites` : `${tool.name} saved to favorites`);
  }

  function clearFavorites() {
    if (!state.favorites.size) {
      showToast("No saved tools to clear.");
      return;
    }
    state.favorites.clear();
    writeStore(STORAGE.favorites, []);
    updateFavoriteUI();
    renderFavorites();
    renderDirectory();
    showToast("Saved tools cleared.");
  }

  function toggleCompare(id) {
    const tool = toolById.get(id);
    if (!tool) return;
    if (state.compare.has(id)) {
      state.compare.delete(id);
      showToast(`${tool.name} removed from comparison`);
    } else {
      if (state.compare.size >= 3) {
        showToast("Compare up to 3 tools — remove one first.");
        return;
      }
      state.compare.add(id);
      showToast(`${tool.name} added to comparison`);
    }
    writeStore(STORAGE.compare, [...state.compare]);
    renderCompareSlots();
    renderDock();
  }

  function removeCompare(id) {
    if (!state.compare.has(id)) return;
    state.compare.delete(id);
    writeStore(STORAGE.compare, [...state.compare]);
    renderCompareSlots();
    renderDock();
  }

  function clearCompare() {
    if (!state.compare.size) return;
    state.compare.clear();
    writeStore(STORAGE.compare, []);
    renderCompareSlots();
    renderDock();
    showToast("Comparison cleared.");
  }

  function openComparison() {
    const tools = [...state.compare].map((id) => toolById.get(id)).filter(Boolean);
    if (tools.length < 2) {
      showToast("Select at least two tools to compare.");
      return;
    }
    const rows = [
      ["Category", (tool) => catOf(tool).name],
      ["Pricing", (tool) => priceBadge(tool)],
      ["Best for", (tool) => tool.bestFor],
      ["Main capabilities", (tool) => `<ul>${tool.capabilities.map((item) => `<li>${item}</li>`).join("")}</ul>`],
      ["Advantages", (tool) => `<ul>${tool.pros.map((item) => `<li>${item}</li>`).join("")}</ul>`],
      ["Limitations", (tool) => `<ul>${tool.cons.map((item) => `<li>${item}</li>`).join("")}</ul>`],
      ["Official website", (tool) => `<a class="compare-link" href="${tool.url}" target="_blank" rel="noopener noreferrer">Visit ${tool.name} ↗</a>`]
    ];

    $("#compareContent").innerHTML = `
      <h2 id="compareTitle">Side by side.</h2>
      <p>${tools.length} tools compared on purpose, pricing and trade-offs.</p>
      <div class="compare-table-wrap">
        <table class="compare-table">
          <thead>
            <tr>
              <th scope="col">Feature</th>
              ${tools.map((tool) => `
                <th scope="col">
                  <div class="compare-tool-head">
                    <span class="tool-logo" aria-hidden="true">${tool.logo}</span>
                    <span><strong>${tool.name}</strong><small>${catOf(tool).short}</small></span>
                  </div>
                </th>`).join("")}
            </tr>
          </thead>
          <tbody>
            ${rows.map(([label, render]) => `
              <tr>
                <th scope="row">${label}</th>
                ${tools.map((tool) => `<td>${render(tool)}</td>`).join("")}
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
      <div class="compare-modal-actions">
        <button class="btn btn-ghost btn-sm" type="button" data-clear-compare>Clear comparison</button>
        <button class="btn btn-primary btn-sm" type="button" data-close-modal>Done</button>
      </div>
      <p class="compare-modal-note">Comparison is based on the information in the FORGE AI directory. Always confirm current features and pricing on the official website.</p>`;
    openModal($("#compareModal"));
  }

  /* ---------- Modals ---------- */
  let activeModal = null;
  let lastFocused = null;

  function openModal(modal) {
    if (!modal) return;
    if (activeModal && activeModal !== modal) closeModal(activeModal);
    lastFocused = document.activeElement;
    activeModal = modal;
    if (modal._timer) {
      clearTimeout(modal._timer);
      modal._timer = null;
    }
    modal.hidden = false;
    document.body.classList.add("no-scroll");
    closeSuggestions();
    requestAnimationFrame(() => {
      modal.classList.add("is-open");
      const close = modal.querySelector(".modal-close");
      if (close) close.focus({ preventScroll: true });
    });
  }

  function closeModal(modal = activeModal) {
    if (!modal) return;
    modal.classList.remove("is-open");
    if (modal === activeModal) activeModal = null;
    const navOpen = $("#mobileNav") && !$("#mobileNav").hidden;
    if (!navOpen) document.body.classList.remove("no-scroll");
    const restore = lastFocused && document.contains(lastFocused) ? lastFocused : null;
    if (modal._timer) clearTimeout(modal._timer);
    modal._timer = setTimeout(() => {
      modal.hidden = true;
      modal._timer = null;
    }, reduceMotion ? 0 : 280);
    if (restore) setTimeout(() => restore.focus({ preventScroll: true }), 0);
  }

  function openDetail(id) {
    const tool = toolById.get(id);
    if (!tool) return;
    const category = catOf(tool);
    const fav = state.favorites.has(tool.id);
    const comp = state.compare.has(tool.id);

    $("#detailContent").innerHTML = `
      <div class="detail-hero">
        <span class="tool-logo" aria-hidden="true">${tool.logo}</span>
        <div class="detail-title">
          <span class="tool-cat">${category.name}</span>
          <h2 id="detailTitle">${tool.name}</h2>
          <p class="detail-tagline">${tool.tagline || tool.bestFor}</p>
        </div>
        ${priceBadge(tool)}
      </div>
      <p class="detail-desc">${tool.description}</p>
      <div class="detail-meta">${tool.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>

      <section class="detail-section">
        <h3>Main capabilities</h3>
        <ul class="detail-list">${tool.capabilities.map((item) => `<li>${item}</li>`).join("")}</ul>
      </section>

      <section class="detail-section">
        <h3>Best use cases</h3>
        <div class="detail-chips">${tool.useCases.map((item) => `<span>${item}</span>`).join("")}</div>
      </section>

      <div class="detail-split">
        <div class="detail-box detail-box--pros">
          <h3>Advantages</h3>
          <ul>${tool.pros.map((item) => `<li>${item}</li>`).join("")}</ul>
        </div>
        <div class="detail-box detail-box--cons">
          <h3>Limitations</h3>
          <ul>${tool.cons.map((item) => `<li>${item}</li>`).join("")}</ul>
        </div>
      </div>

      <div class="detail-pricing">
        <h3>Pricing</h3>
        <div class="pricing-row">${priceBadge(tool)}<span>${tool.pricing}</span></div>
        <p>${tool.pricingNote}</p>
      </div>

      <div class="detail-actions">
        <button class="fav-detail-btn ${fav ? "is-on" : ""}" type="button" data-fav="${tool.id}" aria-pressed="${fav}">${icon("heart")} ${fav ? "Saved to favorites" : "Save to favorites"}</button>
        <button class="compare-detail-btn ${comp ? "is-on" : ""}" type="button" data-compare="${tool.id}" aria-pressed="${comp}">${icon("plus")} ${comp ? "Added to compare" : "Add to compare"}</button>
        <a class="btn btn-primary" href="${tool.url}" target="_blank" rel="noopener noreferrer">Visit official website ${icon("external")}</a>
      </div>
      <p class="detail-disclaimer">Details reflect general public product positioning and may change. Verify current capabilities and pricing with the provider. FORGE AI is independent and not affiliated with ${tool.name}.</p>`;

    openModal($("#detailModal"));
    updateFavoriteUI();
    updateCompareUI();
  }

  function openInfo(kind) {
    const templates = {
      about: () => `
        <span class="info-kicker">The platform</span>
        <h2 id="infoTitle">Intelligence, directed.</h2>
        <div class="info-body">
          <p>FORGE AI is an independent discovery guide for people who want to use AI deliberately. We organize tools by the work they help you do — not by hype cycles or leaderboard noise.</p>
          <p>Every profile links to the official product so you can verify current features, availability and pricing before you commit.</p>
        </div>
        <div class="info-grid">
          <div class="info-card"><h3>Curated</h3><p>Ten disciplines, each with a considered set of tools and clear use cases.</p></div>
          <div class="info-card"><h3>Independent</h3><p>No affiliation with the products listed and no sponsored placement.</p></div>
          <div class="info-card"><h3>Comparable</h3><p>Pricing labels, capabilities and trade-offs in one consistent format.</p></div>
          <div class="info-card"><h3>Local-first</h3><p>Favorites and comparisons are saved in your browser, not on a server.</p></div>
        </div>`,
      curation: () => `
        <span class="info-kicker">Editorial approach</span>
        <h2 id="infoTitle">How we curate.</h2>
        <div class="info-body">
          <p>Each tool is described from publicly available product information. We focus on what a product is generally used for, its main capabilities and the trade-offs a new user should know.</p>
          <p><strong>We do not publish invented ratings, usage numbers or prices.</strong> Pricing is reduced to four honest labels: Free, Freemium, Paid and Unknown. Where details change often, the profile points you to the provider.</p>
          <p>“Editor's pick” and “Trending” are editorial selections, not live popularity metrics. They highlight tools worth a closer look — not a guarantee that a tool is right for your workflow.</p>
        </div>`,
      pricing: () => `
        <span class="info-kicker">Pricing guide</span>
        <h2 id="infoTitle">Four honest labels.</h2>
        <div class="info-body"><p>Pricing in AI moves quickly, so we keep the labels deliberately simple and ask you to confirm the current terms with each provider.</p></div>
        <div class="info-grid">
          <div class="info-card"><h3>Free</h3><p>No-cost access to the core product, or an open model you can run yourself.</p></div>
          <div class="info-card"><h3>Freemium</h3><p>A usable free tier with paid plans for more capacity, features or commercial use.</p></div>
          <div class="info-card"><h3>Paid</h3><p>A paid plan or subscription is required to use the product meaningfully.</p></div>
          <div class="info-card"><h3>Unknown</h3><p>Pricing is not consistently published or depends heavily on the provider or plan.</p></div>
        </div>
        <div class="info-body"><p>Plan limits, credits, licensing and regional availability can change without notice. Always check the official website before purchasing.</p></div>`,
      suggest: () => `
        <span class="info-kicker">Contribute</span>
        <h2 id="infoTitle">Suggest a tool.</h2>
        <div class="info-body"><p>Know a tool that belongs in the forge? Add it below. In this demo, suggestions are stored locally on your device.</p></div>
        <form class="info-form" id="suggestForm">
          <div class="field">
            <label for="suggestName">Tool name</label>
            <input id="suggestName" name="name" type="text" required maxlength="80" placeholder="e.g. A new AI studio">
          </div>
          <div class="field">
            <label for="suggestCategory">Category</label>
            <select id="suggestCategory" name="category">${CATEGORIES.map((category) => `<option value="${category.id}">${category.name}</option>`).join("")}</select>
          </div>
          <div class="field full">
            <label for="suggestUrl">Official website</label>
            <input id="suggestUrl" name="url" type="url" required placeholder="https://example.com">
          </div>
          <div class="field full">
            <label for="suggestNote">Why it belongs</label>
            <textarea id="suggestNote" name="note" required maxlength="500" placeholder="A short note on what makes it useful…"></textarea>
          </div>
          <button class="btn btn-primary btn-sm" type="submit" style="grid-column:1/-1;justify-self:start">Submit suggestion</button>
        </form>`
    };
    const template = templates[kind];
    if (!template) return;
    $("#infoContent").innerHTML = template();
    openModal($("#infoModal"));
  }

  /* ---------- Navigation / scrolling ---------- */
  function scrollToElement(element) {
    if (!element) return;
    const top = element.getBoundingClientRect().top + window.scrollY - 74;
    window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
  }

  let navOpen = false;

  function openNav() {
    const nav = $("#mobileNav");
    const toggle = $("#menuToggle");
    if (!nav) return;
    navOpen = true;
    nav.hidden = false;
    toggle?.setAttribute("aria-expanded", "true");
    toggle?.setAttribute("aria-label", "Close menu");
    document.body.classList.add("no-scroll");
    nav.querySelector("a,button")?.focus({ preventScroll: true });
  }

  function closeNav(restoreFocus = true) {
    const nav = $("#mobileNav");
    const toggle = $("#menuToggle");
    navOpen = false;
    if (nav) nav.hidden = true;
    toggle?.setAttribute("aria-expanded", "false");
    toggle?.setAttribute("aria-label", "Open menu");
    if (!activeModal) document.body.classList.remove("no-scroll");
    if (restoreFocus) toggle?.focus({ preventScroll: true });
  }

  function setCategory(category, options = {}) {
    const allowed = category === "all" || category === "favorites" || categoryById.has(category);
    if (!allowed) return;
    const hadPathway = Boolean(state.pathway);
    state.pathway = null;
    if (hadPathway) {
      renderPathwayBanner();
      setDirectoryTitle(DEFAULT_DIRECTORY_TITLE);
    }
    state.category = category;
    state.limit = 12;
    if (options.resetQuery) {
      state.query = "";
      syncSearchInputs("");
      closeSuggestions();
    }
    renderCategories();
    renderDirectory();
    if (options.scroll) scrollToElement($("#directory"));
  }

  function resetFilters() {
    state.query = "";
    state.category = "all";
    state.pathway = null;
    state.sort = "az";
    state.limit = 12;
    const sort = $("#sortSelect");
    if (sort) sort.value = "az";
    syncSearchInputs("");
    closeSuggestions();
    renderPathwayBanner();
    setDirectoryTitle(DEFAULT_DIRECTORY_TITLE);
    renderCategories();
    renderDirectory();
  }

  function openRandomTool() {
    const tool = TOOLS[Math.floor(Math.random() * TOOLS.length)];
    if (tool) openDetail(tool.id);
  }

  /* ---------- Events ---------- */
  function bindEvents() {
    const smart = $("#smartSearch");
    const directorySearch = $("#directorySearch");
    const smartForm = $("#smartSearchForm");
    const searchClear = $("#searchClear");
    const sort = $("#sortSelect");

    smart?.addEventListener("input", () => {
      if (state.category !== "all" && smart.value.trim()) {
        state.category = "all";
        renderCategories();
      }
      setQuery(smart.value, "smart");
    });
    smart?.addEventListener("focus", () => {
      if (state.query.trim()) renderSuggestions();
    });
    smart?.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeSuggestions();
    });
    smartForm?.addEventListener("submit", (event) => {
      event.preventDefault();
      setQuery(smart ? smart.value : state.query, "chip");
      closeSuggestions();
      scrollToElement($("#directory"));
      smart?.blur();
    });
    directorySearch?.addEventListener("input", () => setQuery(directorySearch.value, "directory"));
    searchClear?.addEventListener("click", () => {
      setQuery("", "clear");
      smart?.focus();
    });
    sort?.addEventListener("change", () => {
      state.sort = sort.value;
      state.limit = 12;
      renderDirectory();
    });

    $("#loadMore")?.addEventListener("click", () => {
      state.limit += 12;
      renderDirectory();
    });
    $("#compareOpenBtn")?.addEventListener("click", openComparison);
    $("#dockCompare")?.addEventListener("click", openComparison);
    $("#compareClearBtn")?.addEventListener("click", clearCompare);
    $("#dockClear")?.addEventListener("click", clearCompare);
    $("#favoritesClear")?.addEventListener("click", clearFavorites);
    $("#ctaRandom")?.addEventListener("click", openRandomTool);
    $("#menuToggle")?.addEventListener("click", () => (navOpen ? closeNav() : openNav()));
    $("#headerFav")?.addEventListener("click", () => scrollToElement($("#favorites")));
    $$("#mobileNav a").forEach((link) => link.addEventListener("click", () => closeNav(false)));

    document.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const close = target.closest("[data-close-modal]");
      if (close) {
        closeModal(close.closest(".modal"));
        return;
      }
      if (target.closest("[data-close-nav]")) {
        closeNav();
        return;
      }

      const fav = target.closest("[data-fav]");
      if (fav) {
        event.preventDefault();
        toggleFavorite(fav.dataset.fav);
        return;
      }

      const compare = target.closest("[data-compare]");
      if (compare) {
        event.preventDefault();
        toggleCompare(compare.dataset.compare);
        return;
      }

      const remove = target.closest("[data-remove-compare]");
      if (remove) {
        event.preventDefault();
        removeCompare(remove.dataset.removeCompare);
        return;
      }

      if (target.closest("[data-clear-compare]")) {
        clearCompare();
        closeModal($("#compareModal"));
        return;
      }

      const info = target.closest("[data-info]");
      if (info) {
        openInfo(info.dataset.info);
        return;
      }

      const result = target.closest("[data-result]");
      if (result) {
        closeSuggestions();
        openDetail(result.dataset.result);
        return;
      }

      if (target.closest("[data-view-all]")) {
        closeSuggestions();
        scrollToElement($("#directory"));
        return;
      }

      const chip = target.closest("[data-search-chip]");
      if (chip) {
        if (state.category !== "all") {
          state.category = "all";
          renderCategories();
        }
        setQuery(chip.dataset.searchChip, "chip");
        scrollToElement($("#directory"));
        return;
      }

      const category = target.closest("[data-category]");
      if (category) {
        setCategory(category.dataset.category, { resetQuery: true, scroll: true });
        return;
      }

      const filter = target.closest("[data-filter]");
      if (filter) {
        const fromChips = Boolean(filter.closest("#filterChips"));
        setCategory(filter.dataset.filter, { resetQuery: !fromChips, scroll: !fromChips });
        return;
      }

      if (target.closest("#pathwayClear")) {
        clearPathway();
        return;
      }

      const pathwayCat = target.closest("[data-pathway-cat]");
      if (pathwayCat) {
        setCategory(pathwayCat.dataset.pathwayCat, { resetQuery: true, scroll: false });
        return;
      }

      if (target.closest("[data-clear-filters]")) {
        resetFilters();
        return;
      }

      const detail = target.closest("[data-detail]");
      if (detail) {
        event.preventDefault();
        openDetail(detail.dataset.detail);
        return;
      }

      if (target.closest("[data-slot-add]")) {
        showToast("Choose a tool below, then tap Compare.");
        scrollToElement($("#directory"));
        return;
      }

      const card = target.closest("[data-tool-card]");
      if (card && !target.closest("a, button, input, select, textarea, label")) {
        openDetail(card.dataset.toolCard);
      }
    });

    document.addEventListener("click", (event) => {
      if (!(event.target instanceof Element)) return;
      if (!event.target.closest(".search-interactive")) closeSuggestions();
    });

    document.addEventListener("forge:pathway", (event) => {
      const key = event.detail && event.detail.pathway;
      if (key) openPathway(key);
    });

    document.addEventListener("submit", (event) => {
      const form = event.target;
      if (!(form instanceof HTMLFormElement)) return;

      if (form.id === "newsletterForm") {
        event.preventDefault();
        const input = $("#newsletterEmail");
        const email = input ? input.value.trim() : "";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          showToast("Enter a valid email address.");
          input?.focus();
          return;
        }
        const stored = readStore(STORAGE.newsletter, []);
        const list = Array.isArray(stored) ? stored : [];
        if (!list.includes(email)) list.push(email);
        writeStore(STORAGE.newsletter, list);
        form.reset();
        showToast("You're on the list — saved on this device.");
        return;
      }

      if (form.id === "suggestForm") {
        event.preventDefault();
        const data = new FormData(form);
        const name = String(data.get("name") || "").trim();
        const url = String(data.get("url") || "").trim();
        const note = String(data.get("note") || "").trim();
        let validUrl = true;
        try {
          new URL(url);
        } catch {
          validUrl = false;
        }
        if (!name || !validUrl) {
          showToast("Add a tool name and a valid website URL.");
          return;
        }
        const stored = readStore(STORAGE.suggestions, []);
        const list = Array.isArray(stored) ? stored : [];
        list.push({ name, url, note, category: String(data.get("category") || ""), submittedAt: new Date().toISOString() });
        writeStore(STORAGE.suggestions, list);
        $("#infoContent").innerHTML = `
          <div class="info-success">
            <span class="empty-icon">${icon("check")}</span>
            <h2 id="infoTitle">Suggestion noted.</h2>
            <p>Thanks — your suggestion was saved on this device. In a connected version it would go to the editorial queue for review.</p>
            <button class="btn btn-primary btn-sm" type="button" data-close-modal>Close</button>
          </div>`;
        showToast("Suggestion saved on this device.");
      }
    });

    document.addEventListener("keydown", (event) => {
      if (activeModal) {
        if (event.key === "Escape") {
          event.preventDefault();
          closeModal();
          return;
        }
        if (event.key === "Tab") {
          const focusables = $$('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', activeModal)
            .filter((element) => element.offsetParent !== null);
          if (!focusables.length) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
        return;
      }

      if (navOpen) {
        if (event.key === "Escape") {
          event.preventDefault();
          closeNav();
        }
        return;
      }

      if (event.key === "Escape") {
        closeSuggestions();
        return;
      }

      if (event.key === "/" && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || "")) {
        event.preventDefault();
        const search = $("#smartSearch");
        if (search) {
          search.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
          search.focus({ preventScroll: true });
        }
        return;
      }

      if ((event.key === "Enter" || event.key === " ") && event.target instanceof Element && event.target.matches("[data-tool-card]")) {
        event.preventDefault();
        openDetail(event.target.dataset.toolCard);
      }
    });
  }

  /* ---------- Header, reveal, counters ---------- */
  function initHeader() {
    const header = $("#siteHeader");
    const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const links = $$(".primary-nav a");
    const sections = links
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);
    if ("IntersectionObserver" in window && sections.length) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`));
        });
      }, { rootMargin: "-30% 0px -60% 0px" });
      sections.forEach((section) => observer.observe(section));
    }
  }

  let revealStarted = false;
  function initReveal() {
    if (revealStarted) return;
    revealStarted = true;
    const items = $$("[data-reveal]");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach((element) => element.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach((element) => observer.observe(element));
  }

  function animateCounters() {
    $$(".hero-stats [data-count]").forEach((element) => {
      const target = Number(element.dataset.count) || 0;
      if (reduceMotion) {
        element.textContent = String(target);
        return;
      }
      const start = performance.now();
      const duration = 1100;
      const tick = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = String(Math.round(target * eased));
        if (progress < 1) requestAnimationFrame(tick);
        else element.textContent = String(target);
      };
      element.textContent = "0";
      requestAnimationFrame(tick);
    });
  }

  /* ---------- Ambient particles ---------- */
  function initParticles() {
    const canvas = $("#particles");
    if (!canvas || reduceMotion) {
      if (canvas) canvas.hidden = true;
      return;
    }
    const context = canvas.getContext("2d");
    if (!context) return;
    let width = 0;
    let height = 0;
    let dots = [];
    let frame = null;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(48, Math.max(16, Math.round(width / 28)));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.4 + 0.4,
        vx: (Math.random() - 0.5) * 0.14,
        vy: (Math.random() - 0.5) * 0.14,
        alpha: Math.random() * 0.4 + 0.12
      }));
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      dots.forEach((dot) => {
        dot.x += dot.vx;
        dot.y += dot.vy;
        if (dot.x < -6) dot.x = width + 6;
        if (dot.x > width + 6) dot.x = -6;
        if (dot.y < -6) dot.y = height + 6;
        if (dot.y > height + 6) dot.y = -6;
        context.beginPath();
        context.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(243, 107, 50, ${dot.alpha})`;
        context.fill();
      });
      frame = requestAnimationFrame(draw);
    };

    resize();
    draw();

    let resizeTimer = null;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 180);
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        cancelAnimationFrame(frame);
        frame = null;
      } else if (!frame) {
        draw();
      }
    });
  }

  /* ---------- Loader / boot ---------- */
  let pageRevealed = false;
  function revealPage() {
    if (pageRevealed) return;
    pageRevealed = true;
    document.body.classList.remove("is-loading");
    document.body.classList.add("page-ready");
    requestAnimationFrame(initReveal);
    setTimeout(animateCounters, 220);
    setTimeout(() => {
      state.loading = false;
      renderDirectory();
    }, 420);
    setTimeout(() => {
      const loader = $("#pageLoader");
      if (loader) loader.remove();
    }, 1500);
  }

  function scheduleLoader() {
    const started = performance.now();
    const begin = () => {
      const wait = Math.max(0, 850 - (performance.now() - started));
      window.setTimeout(revealPage, wait);
    };
    if (document.readyState === "complete") begin();
    else window.addEventListener("load", begin, { once: true });
    window.setTimeout(revealPage, 3200);
  }

  function renderAll() {
    const toolStat = $(".hero-stats .stat:nth-child(1) strong");
    const categoryStat = $(".hero-stats .stat:nth-child(2) strong");
    if (toolStat) {
      toolStat.dataset.count = String(TOOLS.length);
      toolStat.textContent = String(TOOLS.length);
    }
    if (categoryStat) {
      categoryStat.dataset.count = String(CATEGORIES.length);
      categoryStat.textContent = String(CATEGORIES.length);
    }
    const directoryCount = $("#directoryCount");
    if (directoryCount) directoryCount.textContent = String(TOOLS.length);
    const year = $("#year");
    if (year) year.textContent = String(new Date().getFullYear());

    renderCategories();
    renderFeatured();
    renderTrending();
    renderFilterChips();
    renderPathwayBanner();
    renderFavorites();
    renderCompareSlots();
    renderDirectory();
    renderDock();
    updateFavoriteUI();
    updateCompareUI();
  }

  function init() {
    renderAll();
    bindEvents();
    initHeader();
    initParticles();
    scheduleLoader();
  }

  init();
})();

