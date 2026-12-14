const menu = document.querySelector("[data-mobile-menu]");

document.querySelectorAll("[data-language-link]").forEach(link =>
  link.addEventListener("click", () => {
    if (window.location.hash) link.hash = window.location.hash;
  })
);

if (window.location.protocol === "file:") {
  document.querySelectorAll("a[href]").forEach(link => {
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#") || /^[a-z]+:/i.test(href)) return;
    const [path, hash] = href.split("#");
    if (path.endsWith("/")) link.setAttribute("href", `${path}index.html${hash ? `#${hash}` : ""}`);
  });
}

function closeMenu(returnFocus = false) {
  if (!menu?.open) return;
  menu.open = false;
  if (returnFocus) menu.querySelector("summary")?.focus();
}
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMenu(true);
});
document.addEventListener("click", event => {
  if (menu?.open && !menu.contains(event.target)) closeMenu();
});
menu?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => closeMenu()));
window.matchMedia("(min-width: 1001px)").addEventListener("change", event => {
  if (event.matches) closeMenu();
});

// Keep the poster and ordinary film link usable without scripting.
document.querySelectorAll("[data-film]").forEach(link => {
  const dialog = link.nextElementSibling;
  if (!dialog?.showModal) return;
  const video = dialog.querySelector("video");
  link.setAttribute("aria-haspopup","dialog");
  link.addEventListener("click",event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    video.src = matchMedia("(orientation: portrait)").matches ? link.dataset.portrait : link.href;
    dialog.showModal();
    video.play().catch(()=>{}); // Native controls remain available when autoplay is blocked.
  });
  dialog.querySelector("[data-close-film]").onclick = () => dialog.close();
  dialog.addEventListener("click",event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close",()=>{
    video.pause();
    video.removeAttribute("src");
    video.load();
    link.focus({preventScroll:true});
  });
});

document.querySelectorAll("[data-scenes]").forEach(section => {
  const frames = [...section.querySelectorAll("[data-scene]")];
  const controls = section.querySelector(".scene-controls");
  let index = 0;
  function step(direction) {
    index = (index + direction + frames.length) % frames.length;
    const next = frames[index];
    const template = next.querySelector("template");
    if (template) template.replaceWith(template.content);
    frames.forEach(frame => frame.hidden = frame !== next);
    controls.querySelector("b").textContent = String(index + 1).padStart(2,"0");
    controls.querySelector(".sr-only").textContent = next.querySelector("a").textContent;
  }
  controls.hidden=false;
  controls.querySelectorAll("[data-step]").forEach(btn=>btn.onclick=()=>step(Number(btn.dataset.step)));
  controls.addEventListener("keydown",event=>{
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      step(event.key === "ArrowRight" ? 1 : -1);
    }
  });
  let start;
  section.addEventListener("touchstart",e=>{
    start = e.touches.length===1 && !e.target.closest("button, a, dialog") ? e.touches[0] : null;
  },{passive:true});
  section.addEventListener("touchend",e=>{
    if(!start)return;
    const dx=e.changedTouches[0].clientX-start.clientX, dy=e.changedTouches[0].clientY-start.clientY;
    if(Math.abs(dx)>50 && Math.abs(dx)>Math.abs(dy)*1.6) step(dx<0?1:-1);
    start=null;
  },{passive:true});
});

// Viewport-triggered Katakana/Hex Decode
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const glyphs = "ｱﾗｻｶ0123456789ABCDEF";
function scrambleLock(node) {
  if (reducedMotion.matches || node.dataset.scrambled) return;
  node.dataset.scrambled = "1";
  const target = node.textContent;
  const started = performance.now();
  function frame(now) {
    if (reducedMotion.matches) {
      node.textContent = target;
      return;
    }
    const progress = Math.min(1, (now - started) / 320);
    const locked = Math.floor(progress * target.length);
    node.textContent = [...target]
      .map((char, index) => (index < locked || /\W/.test(char) ? char : glyphs[Math.floor(Math.random() * glyphs.length)]))
      .join("");
    if (progress < 1) requestAnimationFrame(frame);
    else node.textContent = target;
  }
  requestAnimationFrame(frame);
}

const scrambleNodes = [...document.querySelectorAll("[data-scramble]")];
if (scrambleNodes.length && "IntersectionObserver" in window && !reducedMotion.matches) {
  const io = new IntersectionObserver(
    entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          scrambleLock(entry.target);
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.2 }
  );
  scrambleNodes.forEach(node => io.observe(node));
}

// Shared Accessible Tablist Engine
function initTablist(rootEl, { tablistSelector, panelSelector, initialIndex = 0, onSelect = null }) {
  const list = rootEl.querySelector(tablistSelector);
  const panels = [...rootEl.querySelectorAll(panelSelector)];
  if (!list || !panels.length) return null;
  const tabs = [...list.querySelectorAll("[role=tab]")];

  function select(index, focus = false) {
    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      if (panels[i]) panels[i].hidden = !active;
    });
    if (focus) tabs[index]?.focus();
    if (onSelect) onSelect(index, tabs[index], panels[index]);
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => select(index));
    tab.addEventListener("keydown", event => {
      const next =
        event.key === "ArrowRight"
          ? (index + 1) % tabs.length
          : event.key === "ArrowLeft"
          ? (index + tabs.length - 1) % tabs.length
          : event.key === "Home"
          ? 0
          : event.key === "End"
          ? tabs.length - 1
          : null;
      if (next !== null) {
        event.preventDefault();
        select(next, true);
      }
    });
  });

  list.hidden = false;
  select(initialIndex);
  return { select, tabs, panels };
}

// Product Hardware Inspector + Schematic Overlay + Pin Selection
document.querySelectorAll("[data-inspection]").forEach(section => {
  initTablist(section, {
    tablistSelector: "[role=tablist]",
    panelSelector: ".inspection-view",
    onSelect(index,tab,panel) {
      section.querySelector("[data-schematic-toggle]").disabled = !panel.querySelector(".schematic-layer");
    },
  });
  section.querySelectorAll(".inspection-view").forEach((view, i) => {
    const tab = section.querySelector(`#view-tab-${i}`);
    view.setAttribute("role", "tabpanel");
    if (tab) view.setAttribute("aria-labelledby", tab.id);
    view.tabIndex = 0;
  });

  const toggle = section.querySelector("[data-schematic-toggle]");
  if (toggle) {
    toggle.hidden = false;
    toggle.addEventListener("click", () => {
      const next = toggle.getAttribute("aria-pressed") !== "true";
      if (!next && section.querySelector(".callout-pin:focus")) toggle.focus();
      toggle.setAttribute("aria-pressed", String(next));
      section.classList.toggle("is-schematic", next);
      section.querySelectorAll(".schematic-layer").forEach(layer => layer.hidden = !next);
    });
  }

  section.querySelectorAll("[data-pin]").forEach(pinBtn => {
    pinBtn.addEventListener("click", () => {
      const key = pinBtn.dataset.pin;
      const view = pinBtn.closest(".inspection-view");
      if (!view) return;
      view.querySelectorAll("[data-pin]").forEach(b => { b.classList.toggle("is-active", b.dataset.pin === key); b.setAttribute("aria-pressed",String(b.dataset.pin===key)); });
      view.querySelectorAll("[data-pin-target]").forEach(li => li.classList.toggle("is-active", li.dataset.pinTarget === key));
    });
  });
});

// Tokyo Authority Directory
document.querySelectorAll("[data-authority]").forEach(section => {
  initTablist(section, {
    tablistSelector: ".authority-tabs",
    panelSelector: ".authority-panel",
  });
});

// Global Operations SVG Command Map
document.querySelectorAll("[data-ops-map]").forEach(section => {
  const mapHubs = [...section.querySelectorAll("[data-map-hub]")];
  const controller = initTablist(section, {
    tablistSelector: ".ops-hub-buttons",
    panelSelector: ".ops-hub-card",
    onSelect(index, tab) {
      const id = tab?.dataset.hubId;
      mapHubs.forEach(g => g.classList.toggle("is-active", g.dataset.mapHub === id));
    },
  });
  mapHubs.forEach(g =>
    g.addEventListener("click", () => {
      const idx = controller?.tabs.findIndex(t => t.dataset.hubId === g.dataset.mapHub) ?? -1;
      if (idx >= 0) controller.select(idx, false);
    })
  );
});

// Night City Day +0 / +1 / +7 Regional Bulletin
document.querySelectorAll("[data-bulletin]").forEach(section => {
  const panels = section.querySelectorAll("[data-bulletin-row]");
  panels.forEach((row, index) => {
    row.setAttribute("role", "tabpanel");
    row.setAttribute("aria-labelledby", "bulletin-tab-" + index);
    row.tabIndex = 0;
  });
  initTablist(section, {
    tablistSelector: ".bulletin-controls",
    panelSelector: "[data-bulletin-row]",
    initialIndex: panels.length - 1,
  });
});

// Product Catalog Filtering & Side-by-Side Comparison
document.querySelectorAll("[data-catalog]").forEach(section => {
  const filterBtns = [...section.querySelectorAll("[data-filter]")];
  const cards = [...section.querySelectorAll(".catalog-grid .product-card")];
  const compareBtns = [...section.querySelectorAll("[data-compare-btn]")];
  const tray = section.querySelector("[data-compare-tray]");
  const body = section.querySelector("[data-compare-body]");
  const clearBtn = section.querySelector("[data-compare-clear]");
  const ja = document.documentElement.lang === "ja";
  const dock = section.querySelector("[data-dock]");
  let trayVisible = false;
  const open = section.querySelector("[data-compare-open]");
  section.querySelector(".catalog-toolbar").hidden = false;
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(([entry]) => {
      trayVisible = entry.isIntersecting;
      dock.hidden = trayVisible || !selected.length;
    });
    observer.observe(tray);
  }
  open.onclick = () => {
    tray.focus({preventScroll:true});
    tray.scrollIntoView({block:"start"});
  };
  dock.querySelector("[data-reset]").onclick=()=>clearBtn.click();
  let selected = [];
  const replacement = section.querySelector(".replacement");
  const nameFor = id => cards.find(c => c.dataset.compareId === id).querySelector(".product-title").textContent.trim();
  replacement.addEventListener("close", () => {
    if (["0", "1"].includes(replacement.returnValue)) {
      selected[Number(replacement.returnValue)] = replacement.dataset.pending;
      renderCompare();
    }
  });
  filterBtns.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.filter==="all")));
  compareBtns.forEach(b => b.hidden=false);

  filterBtns.forEach(btn =>
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach(b => { b.classList.toggle("is-active", b === btn); b.setAttribute("aria-pressed", String(b===btn)); });
      cards.forEach(card => {
        card.hidden = filter !== "all" && card.dataset.domain !== filter;
      });
    })
  );

  function renderCompare() {
    compareBtns.forEach(btn => {
      const isOn = selected.includes(btn.dataset.compareBtn);
      btn.setAttribute("aria-pressed", String(isOn));
      btn.textContent = isOn ? (ja ? "✓ 比較中" : "✓ Selected") : ja ? "+ 比較追加" : "+ Compare";
    });
    dock.hidden = trayVisible || !selected.length;
    dock.querySelector("[role=status]").textContent = ja ? selected.length+" / 2 件選択中" : selected.length+" of 2 selected";
    open.disabled = selected.length !== 2;
    if (selected.length < 2) {
      tray.hidden = true;
      body.replaceChildren();
      return;
    }
    const items = selected.map(id => {
      const card = cards.find(c => c.dataset.compareId === id);
      return {
        id,
        name: nameFor(id),
        category: card?.querySelector(".product-info .eyebrow")?.textContent?.trim() || "",
        code: card?.querySelector(".product-meta span")?.textContent?.trim() || "",
        division: card.dataset.division,
        photo: card.querySelector("img").cloneNode(true),
        href: card.querySelector("a").href,
      };
    });

    const table = document.createElement("table");
    table.className = "compare-table";
    table.setAttribute("aria-label",ja ? "製品比較" : "Product comparison");
    const thead = document.createElement("thead");
    const hr = document.createElement("tr");
    ["", ...items].forEach(item => {
      const th = document.createElement("th");
      if (item) {
        const profile = document.createElement("a");
        profile.href=item.href;
        item.photo.alt="";
        profile.append(item.photo,item.name);
        th.append(profile);
      }
      hr.append(th);
    });
    thead.append(hr);

    const tbody = document.createElement("tbody");
    const rows = [
      [ja ? "型式番号" : "Designation", items[0].code, items[1].code],
      [ja ? "分類" : "Class", items[0].category, items[1].category],
      [ja ? "担当事業" : "Division", items[0].division, items[1].division],
    ];
    rows.forEach(([k, v1, v2]) => {
      const tr = document.createElement("tr");
      const th = document.createElement("th");
      th.textContent = k;
      const td1 = document.createElement("td");
      td1.textContent = v1;
      const td2 = document.createElement("td");
      td2.textContent = v2;
      tr.append(th, td1, td2);
      tbody.append(tr);
    });
    table.append(thead, tbody);
    body.replaceChildren(table);
    tray.hidden = false;
  }

  compareBtns.forEach(btn =>
    btn.addEventListener("click", () => {
      const id = btn.dataset.compareBtn;
      if (selected.includes(id)) selected = selected.filter(x => x !== id);
      else if (selected.length < 2) selected = [...selected, id];
      else {
        replacement.dataset.pending = id;
        replacement.returnValue = "cancel";
        selected.forEach((key,i) => replacement.querySelectorAll("button")[i].textContent = nameFor(key));
        replacement.showModal();
        return;
      }
      renderCompare();
    })
  );

  clearBtn?.addEventListener("click", () => {
    selected = [];
    renderCompare();
    filterBtns.find(btn=>btn.classList.contains("is-active"))?.focus();
  });
});

// Dark Net-Index Search Console (Tokenized multi-word + category filters + all results)
const searchDialog = document.querySelector("#site-search");
const searchOpen = document.querySelector("[data-search-open]");
if (searchDialog && searchOpen) {
  const input = searchDialog.querySelector("#search-query");
  const results = searchDialog.querySelector("#search-results");
  const status = searchDialog.querySelector(".search-status");
  const filterButtons = [...searchDialog.querySelectorAll("[data-search-filter]")];
  const japanese = document.documentElement.lang === "ja";
  let entries = null;
  let pending = null;
  let active = -1;
  let activeFilter = "all";

  const normalize = value =>
    String(value || "")
      .normalize("NFKC")
      .toLocaleLowerCase()
      .replace(/[\s\p{P}]+/gu, "");

  const tokenize = value =>
    String(value || "")
      .normalize("NFKC")
      .toLocaleLowerCase()
      .trim()
      .split(/\s+/)
      .map(tok => tok.replace(/[\p{P}]+/gu, ""))
      .filter(Boolean);

  function render() {
    results.replaceChildren();
    active = -1;
    if (!entries) return;

    const raw = input.value.trim();
    const compact = normalize(raw);
    const tokens = tokenize(raw);

    const scoped = entries.filter(e => activeFilter === "all" || e.section === activeFilter);
    const scored = scoped
      .map(entry => {
        if (!compact) return { entry, score: 1 };
        const nCode = normalize(entry.code);
        const nName = normalize(entry.name);
        const nTitle = normalize(entry.title);
        const nDesc = normalize(entry.description);
        const nAlias = normalize(entry.aliases);
        const nText = normalize(entry.text);
        const combined = `${nCode} ${nName} ${nTitle} ${nDesc} ${nAlias} ${nText}`;

        const exactPhrase =
          nCode === compact
            ? 8
            : nName.includes(compact)
            ? 6
            : nTitle.includes(compact)
            ? 5
            : nCode.includes(compact)
            ? 4
            : nDesc.includes(compact)
            ? 3
            : nText.includes(compact)
            ? 2
            : 0;

        if (exactPhrase > 0) return { entry, score: exactPhrase };
        if (tokens.length > 1 && tokens.every(tok => combined.includes(tok))) {
          return { entry, score: 1.5 };
        }
        return { entry, score: 0 };
      })
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score);

    status.textContent = compact
      ? japanese
        ? `${scored.length}件一致`
        : `${scored.length} ${scored.length === 1 ? "result" : "results"}`
      : japanese
      ? `全${scored.length}件の索引を表示中`
      : `Showing all ${scored.length} indexed records`;

    const exact = compact && scored[0]?.score === 8;
    for (const [i, {entry,score}] of scored.entries()) {
      if(exact && (i===0 || (score<8 && scored[i-1].score===8))){
        const sub=document.createElement("li");
        sub.className="search-group";
        sub.textContent=i===0 ? (japanese?"完全一致":"Exact match") : (japanese?"関連する検索結果":"Related matches");
        results.append(sub);
      }
      const li = document.createElement("li");
      const linkEl = document.createElement("a");
      const top = document.createElement("div");
      const catSpan = document.createElement("span");
      const codeSpan = document.createElement("span");
      const headingEl = document.createElement("strong");
      const copyEl = document.createElement("span");

      linkEl.href =
        window.location.protocol === "file:"
          ? new URL(`.${entry.url}index.html`, new URL(document.querySelector(".site-brand").href)).href
          : entry.url;
      top.className = "search-res-top";
      catSpan.textContent = entry.category;
      codeSpan.textContent = `// ${entry.code}`;
      top.append(catSpan, codeSpan);

      headingEl.textContent = entry.name;
      copyEl.className = "search-res-desc";
      copyEl.textContent = entry.description;

      linkEl.append(top, headingEl, copyEl);
      li.append(linkEl);
      results.append(li);
    }

    if (compact && !scored.length) {
      status.textContent = japanese ? "該当する記録はありません" : "No matching records in public index";
    }
  }

  async function load() {
    if (entries) return;
    if (!pending) {
      pending = fetch(searchDialog.dataset.searchIndex)
        .then(response => {
          if (!response.ok) throw new Error("Search index unavailable");
          return response.json();
        })
        .then(data => {
          entries = data;
        })
        .catch(() => {
          pending = null;
          status.textContent = japanese ? "検索を利用できません" : "Search index unavailable";
        });
    }
    await pending;
  }

  async function openSearch() {
    closeMenu();
    searchDialog.showModal();
    input.focus();
    status.textContent = japanese ? "検索中..." : "Loading index...";
    await load();
    if (searchDialog.open) render();
  }

  searchOpen.hidden = false;
  searchOpen.addEventListener("click", openSearch);
  document.addEventListener("keydown", event => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (document.querySelector(".cinema[open]")) return;
      if (searchDialog.open) searchDialog.close();
      else openSearch();
    }
  });

  filterButtons.forEach(btn=>btn.setAttribute("aria-pressed",String(btn.dataset.searchFilter===activeFilter)));
  filterButtons.forEach(btn =>
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.searchFilter || "all";
      filterButtons.forEach(b => {b.classList.toggle("is-active", b === btn); b.setAttribute("aria-pressed",String(b===btn));});
      render();
      input.focus();
    })
  );

  searchDialog.querySelector("[data-search-close]").addEventListener("click", () => searchDialog.close());
  searchDialog.addEventListener("click", event => {
    if (event.target === searchDialog) {
      const bounds = searchDialog.getBoundingClientRect();
      if (
        event.clientX < bounds.left ||
        event.clientX > bounds.right ||
        event.clientY < bounds.top ||
        event.clientY > bounds.bottom
      ) {
        searchDialog.close();
      }
    }
  });
  searchDialog.addEventListener("close", () => searchOpen.focus());
  input.addEventListener("input", render);
  searchDialog.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      event.preventDefault();
      searchDialog.close();
      return;
    }
    if (!["ArrowDown", "ArrowUp", "Enter"].includes(event.key) || !entries) return;
    const links = [...results.querySelectorAll("a")];
    if (!links.length) return;
    if (event.key === "Enter" && document.activeElement === input) {
      event.preventDefault();
      links[Math.max(0, active)].click();
      return;
    }
    if (event.key === "Enter") return;
    event.preventDefault();
    active = (active + (event.key === "ArrowDown" ? 1 : -1) + links.length) % links.length;
    links[active].focus();
  });
}
