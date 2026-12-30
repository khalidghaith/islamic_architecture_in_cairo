/* ==========================================================================
   Islamic Architecture in Cairo — Architectural Dropdown System (CAIRO_DROPDOWN)
   Sharp 0px custom dropdowns with consistent rendering across all browsers,
   full EN LTR / AR RTL support, keyboard navigation, and optional <select> sync.
   ========================================================================== */

(function () {
  const CHEV_SVG = '<svg class="arch-dd-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>';
  const CHECK_SVG = '<svg class="arch-dd-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="square" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>';
  const FILTER_SVG = '<svg class="arch-dd-lead" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"></line><line x1="7" y1="12" x2="17" y2="12"></line><line x1="10" y1="17" x2="14" y2="17"></line></svg>';

  let globalWired = false;
  const enhancedMap = new WeakMap();

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function closeAll(exceptEl) {
    document.querySelectorAll(".arch-dd.is-open").forEach(dd => {
      if (dd === exceptEl) return;
      dd.classList.remove("is-open");
      const btn = dd.querySelector(".arch-dd-btn");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  }

  function ensureGlobalListeners() {
    if (globalWired) return;
    globalWired = true;

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".arch-dd")) closeAll();
    });

    document.addEventListener("keydown", (e) => {
      const openDd = document.querySelector(".arch-dd.is-open");
      if (!openDd) return;

      if (e.key === "Escape") {
        e.preventDefault();
        closeAll();
        const btn = openDd.querySelector(".arch-dd-btn");
        if (btn) btn.focus();
        return;
      }

      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        const items = [...openDd.querySelectorAll(".arch-dd-item")];
        if (!items.length) return;
        const idx = items.indexOf(document.activeElement);
        let next = 0;
        if (e.key === "ArrowDown") next = idx >= 0 ? (idx + 1) % items.length : 0;
        else next = idx > 0 ? idx - 1 : items.length - 1;
        items[next].focus();
      }
    });
  }

  function wireInstance(dd, onSelect) {
    ensureGlobalListeners();
    const btn = dd.querySelector(".arch-dd-btn");
    const menu = dd.querySelector(".arch-dd-menu");
    if (!btn || !menu) return;

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !dd.classList.contains("is-open");
      closeAll(dd);
      dd.classList.toggle("is-open", willOpen);
      btn.setAttribute("aria-expanded", String(willOpen));
      if (willOpen) {
        const sel = menu.querySelector(".arch-dd-item.is-selected");
        if (sel && e.detail === 0) sel.focus();
      }
    });

    menu.querySelectorAll(".arch-dd-item").forEach(item => {
      item.addEventListener("click", (e) => {
        e.stopPropagation();
        const value = item.getAttribute("data-value");
        closeAll();
        if (typeof onSelect === "function") onSelect(value);
      });
    });
  }

  function renderHtml(opts) {
    const o = opts || {};
    const cls = ["arch-dd"];
    if (o.compact) cls.push("is-compact");
    if (o.alignStart) cls.push("align-start");
    if (o.className) cls.push(o.className);

    const activeClass = o.hasValue ? " has-value" : "";
    const leadHtml = o.leadIcon || "";
    const itemsHtml = (o.items || []).map(it => {
      const sel = Boolean(it.selected);
      const subHtml = it.sub ? `<span class="arch-dd-item-sub">${escapeHtml(it.sub)}</span>` : "";
      const countHtml = it.count !== undefined && it.count !== null && it.count !== ""
        ? `<span class="arch-dd-count">${escapeHtml(it.count)}</span>`
        : "";
      return `
        <button type="button" class="arch-dd-item${sel ? " is-selected" : ""}" role="option" aria-selected="${String(sel)}" data-value="${escapeHtml(it.value)}">
          <span class="arch-dd-item-main">
            <span class="arch-dd-item-label">${escapeHtml(it.label)}</span>
            ${subHtml}
          </span>
          <span class="arch-dd-item-meta">${countHtml}${CHECK_SVG}</span>
        </button>`;
    }).join("");

    return `
      <div class="${cls.join(" ")}"${o.id ? ` data-dd="${escapeHtml(o.id)}"` : ""}>
        <button type="button" class="arch-dd-btn${activeClass}" aria-haspopup="listbox" aria-expanded="false"${o.ariaLabel ? ` aria-label="${escapeHtml(o.ariaLabel)}"` : ""}>
          <span class="arch-dd-trigger-content">${leadHtml}<span class="arch-dd-label">${escapeHtml(o.triggerLabel || "")}</span></span>
          ${CHEV_SVG}
        </button>
        <div class="arch-dd-menu" role="listbox"${o.ariaLabel ? ` aria-label="${escapeHtml(o.ariaLabel)}"` : ""}>
          ${itemsHtml}
        </div>
      </div>`;
  }

  function enhance(selectEl, opts) {
    if (!selectEl) return;
    ensureGlobalListeners();
    const options = opts || {};

    let dd = enhancedMap.get(selectEl);
    if (!dd) {
      const wrap = selectEl.closest(".select-wrap");
      if (wrap) {
        wrap.classList.add("is-enhanced");
        const oldChev = wrap.querySelector(".select-chevron");
        if (oldChev) oldChev.classList.add("hidden");
      }
      selectEl.classList.add("arch-dd-native");
      selectEl.setAttribute("tabindex", "-1");
      selectEl.setAttribute("aria-hidden", "true");

      dd = document.createElement("div");
      dd.className = "arch-dd";
      if (options.compact) dd.classList.add("is-compact");
      if (options.alignStart) dd.classList.add("align-start");
      selectEl.insertAdjacentElement("afterend", dd);
      enhancedMap.set(selectEl, dd);
    }

    sync(selectEl, options);
  }

  function sync(selectEl, opts) {
    if (!selectEl) return;
    const dd = enhancedMap.get(selectEl);
    if (!dd) {
      enhance(selectEl, opts);
      return;
    }

    const defaultValue = opts && opts.defaultValue !== undefined ? opts.defaultValue : "all";
    const leadIcon = opts && opts.leadIcon !== undefined ? opts.leadIcon : FILTER_SVG;
    const nativeOpts = [...selectEl.options];
    const currentVal = selectEl.value;
    const selectedOpt = nativeOpts.find(o => o.value === currentVal) || nativeOpts[0];
    const ariaLabel = selectEl.getAttribute("aria-label") || "";
    const hasValue = Boolean(currentVal && currentVal !== defaultValue);

    const items = nativeOpts.map(o => ({
      value: o.value,
      label: o.textContent,
      selected: selectedOpt && o.value === selectedOpt.value
    }));

    dd.innerHTML = `
      <button type="button" class="arch-dd-btn${hasValue ? " has-value" : ""}" aria-haspopup="listbox" aria-expanded="false" aria-label="${escapeHtml(ariaLabel)}">
        <span class="arch-dd-trigger-content">${leadIcon}<span class="arch-dd-label">${escapeHtml(selectedOpt ? selectedOpt.textContent : "")}</span></span>
        ${CHEV_SVG}
      </button>
      <div class="arch-dd-menu" role="listbox" aria-label="${escapeHtml(ariaLabel)}">
        ${items.map(it => `
          <button type="button" class="arch-dd-item${it.selected ? " is-selected" : ""}" role="option" aria-selected="${String(it.selected)}" data-value="${escapeHtml(it.value)}">
            <span class="arch-dd-item-main">
              <span class="arch-dd-item-label">${escapeHtml(it.label)}</span>
            </span>
            <span class="arch-dd-item-meta">${CHECK_SVG}</span>
          </button>`).join("")}
      </div>`;

    wireInstance(dd, (val) => {
      if (selectEl.value !== val) {
        selectEl.value = val;
        selectEl.dispatchEvent(new Event("change", { bubbles: true }));
      }
      const trigger = dd.querySelector(".arch-dd-btn");
      if (trigger) trigger.focus();
    });
  }

  window.CAIRO_DROPDOWN = {
    CHEV_SVG,
    CHECK_SVG,
    FILTER_SVG,
    renderHtml,
    wireInstance,
    enhance,
    sync,
    closeAll
  };
})();
