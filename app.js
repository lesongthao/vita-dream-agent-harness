(function () {
  "use strict";

  const state = {
    lang: "en",
    selectedNodeId: "orchestrator",
    layer: "all",
    conf: "all",
    hypQuery: "",
    probeView: "both",
    colorMode: "monochromatic",
    paletteName: "blue",
    openHyps: new Set(["H-02", "H-04", "H-09"])
  };

  const SVG_NS = "http://www.w3.org/2000/svg";

  function getActivePalette() {
    const list = window.NEO_PALETTES[state.colorMode] || window.NEO_PALETTES.monochromatic;
    return list.find((p) => p.name === state.paletteName) || list[0];
  }

  function statusColor(status) {
    const pal = getActivePalette();
    if (status === "observed") return { fill: "#d1fae5", header: pal.c4, stroke: "#000000", badge: "nb-badge-green" };
    if (status === "risk") return { fill: "#fee2e2", header: pal.c2, stroke: "#000000", badge: "nb-badge-red" };
    return { fill: "#dbeafe", header: pal.c1, stroke: "#000000", badge: "nb-badge-blue" };
  }

  function el(tag, attrs, text) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    }
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function svgEl(tag, attrs, text) {
    const node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, String(v)));
    }
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function t(obj) {
    return typeof obj === "string" ? obj : obj[state.lang] || obj.en;
  }

  function showToast(msg) {
    const box = document.getElementById("nbToast");
    box.textContent = msg;
    box.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => { box.hidden = true; }, 1900);
  }

  function applyPalette() {
    const pal = getActivePalette();
    const r = document.documentElement.style;
    r.setProperty("--main", pal.main);
    r.setProperty("--background", pal.bg);
    r.setProperty("--chart-1", pal.c1);
    r.setProperty("--chart-2", pal.c2);
    r.setProperty("--chart-3", pal.c3);
    r.setProperty("--chart-4", pal.c4);
    r.setProperty("--chart-5", pal.c5);
    renderPaletteGrid();
    renderArchitecture();
  }

  function applyStaticI18n() {
    const base = window.HARNESS_DATA.i18n[state.lang];
    const extra = state.lang === "vi" ? {
      bannerText: "Bài nộp Ngày 2 Phương án A: 5 probe thật (677 / 1.200 cr), 14 giả thuyết gắn chứng cứ, 12 ảnh chụp.",
      brandTitle: "Vita Dream Harness", btnSearch: "Tìm kiếm", btnTheme: "Màu sắc",
      ctaDiagram: "Xem sơ đồ kiến trúc", ctaHyps: "Duyệt 14 giả thuyết", ctaProbes: "Xem log P1 đến P5",
      secTag1: "Phần 01", secTag2: "Phần 02", secTag3: "Phần 03", secTag4: "Phần 04", secTag5: "Phần 05",
      lblExpandAll: "Mở tất cả", viewBoth: "Tất cả", viewTable: "Bảng tóm tắt", viewCards: "Thẻ trace",
      stylingTitle: "Bảng màu Neobrutalism",
      searchPh: "Lọc giả thuyết theo từ khóa, công cụ hoặc probe...",
      cmdPh: "Nhảy tới giả thuyết, khối sơ đồ, probe hoặc thao tác..."
    } : {
      bannerText: "Day 2 Option A submission: 5 live probes (677 / 1,200 cr), 14 tagged hypotheses, 12 evidence screenshots.",
      brandTitle: "Vita Dream Harness", btnSearch: "Search", btnTheme: "Styling",
      ctaDiagram: "Inspect architecture", ctaHyps: "Browse 14 hypotheses", ctaProbes: "See P1 to P5 traces",
      secTag1: "Section 01", secTag2: "Section 02", secTag3: "Section 03", secTag4: "Section 04", secTag5: "Section 05",
      lblExpandAll: "Expand all", viewBoth: "All views", viewTable: "Summary table", viewCards: "Trace cards",
      stylingTitle: "Neobrutalism Styling",
      searchPh: "Filter hypotheses by keyword, tool, or probe...",
      cmdPh: "Jump to hypothesis, diagram node, probe, or action..."
    };
    const dict = Object.assign({}, base, extra);
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (dict[key]) node.textContent = dict[key];
    });
    document.getElementById("hypSearch").placeholder = dict.searchPh;
    document.getElementById("cmdInput").placeholder = dict.cmdPh;
    document.querySelectorAll(".nb-mini-tab").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.lang === state.lang);
    });
  }

  function renderMarquee() {
    const items = state.lang === "vi"
      ? ["69 MODEL (48 BẬT)", "11 LOẠI NODE DAG", "677 / 1.200 CREDIT", "SHELL 2 TẦNG", "TTS GẤP 35,8X", "ẢNH +26,7% PHỤ PHÍ", "LỆNH > GHI NHỚ > BRAND", "P1 ĐẾN P5 ĐÃ XÁC MINH"]
      : ["69 MODELS (48 ON)", "11 DAG NODE TYPES", "677 / 1,200 CREDITS", "TWO-TIER SHELL", "35.8X TTS LOOP", "+26.7% IMAGE OVERHEAD", "USER > MEMORY > BRAND", "P1 TO P5 VERIFIED"];
    const fill = (id) => {
      const track = document.getElementById(id);
      track.replaceChildren();
      items.forEach((txt, i) => {
        const badgeCls = i % 3 === 0 ? "nb-badge-yellow" : (i % 3 === 1 ? "nb-badge-green" : "nb-badge-blue");
        const span = el("span", { class: "nb-marquee-item" });
        span.append(el("span", { class: `nb-badge ${badgeCls}` }, txt));
        track.append(span);
      });
    };
    fill("marqueeTrack1");
    fill("marqueeTrack2");
  }

  function renderKpis() {
    const wrap = document.getElementById("kpiGrid");
    wrap.replaceChildren();
    const tints = ["nb-card-white", "nb-badge-yellow", "nb-badge-green", "nb-badge-red", "nb-badge-blue", "nb-badge-purple"];
    window.HARNESS_DATA.kpis.forEach((k, i) => {
      const card = el("div", { class: "nb-card nb-kpi-card nb-card-white" });
      card.style.background = i === 0 ? "#ffffff" : (i === 1 ? "var(--chart-3)" : (i === 2 ? "var(--chart-4)" : (i === 3 ? "var(--chart-2)" : (i === 4 ? "var(--chart-1)" : "var(--chart-5)"))));
      card.dataset.tint = tints[i];
      card.append(
        el("span", { class: "nb-kpi-val" }, k.val),
        el("span", { class: "nb-kpi-lbl" }, t(k.lbl)),
        el("span", { class: "nb-kpi-note" }, t(k.note))
      );
      wrap.append(card);
    });
  }

  function edgeAnchor(src, dst) {
    const sx = src.x + src.w / 2, sy = src.y + src.h / 2;
    const dx = dst.x + dst.w / 2, dy = dst.y + dst.h / 2;
    if (Math.abs(dy - sy) > Math.abs(dx - sx) * 0.55) {
      return dy > sy ? [sx, src.y + src.h + 4, dx, dst.y] : [sx, src.y, dx, dst.y + dst.h + 4];
    }
    return dx > sx ? [src.x + src.w + 4, sy, dst.x, dy] : [src.x, sy, dst.x + dst.w + 4, dy];
  }

  function renderArchitecture() {
    const svg = document.getElementById("harnessSvg");
    svg.replaceChildren();
    const defs = svgEl("defs");
    [["solid", "#000000"], ["dashed", "#1e3a8a"]].forEach(([id, color]) => {
      const m = svgEl("marker", { id: `nb-arr-${id}`, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 6.5, markerHeight: 6.5, orient: "auto-start-reverse" });
      m.append(svgEl("path", { d: "M 0 1 L 10 5 L 0 9 z", fill: color }));
      defs.append(m);
    });
    svg.append(defs);

    const bands = [
      { y: 21, text: state.lang === "vi" ? "TẦNG 1 · CỬA VÀO & ĐIỂM DUYỆT" : "LAYER 1 · ENTRY SURFACES & HUMAN GATES" },
      { y: 143, text: state.lang === "vi" ? "TẦNG 2 · NGỮ CẢNH, VÒNG LẶP & AN TOÀN" : "LAYER 2 · CONTEXT, ORCHESTRATOR & GUARDRAILS" },
      { y: 283, text: state.lang === "vi" ? "TẦNG 3 · SHELL 2 TẦNG & ĐỊNH TUYẾN MODEL" : "LAYER 3 · TWO-TIER SHELL & MODEL ROUTER" },
      { y: 423, text: state.lang === "vi" ? "TẦNG 4 · TỰ QC, ARTIFACT & HẠCH TOÁN" : "LAYER 4 · SELF-QC, ARTIFACT STORE & METERING" }
    ];
    bands.forEach((b) => {
      svg.append(svgEl("text", { x: 30, y: b.y, fill: "#000000", "font-size": 10.5, "font-weight": 800, "letter-spacing": "0.05em" }, b.text));
    });

    const byId = Object.fromEntries(window.HARNESS_ARCH.nodes.map((n) => [n.id, n]));
    window.HARNESS_ARCH.edges.forEach((e) => {
      const [x1, y1, x2, y2] = edgeAnchor(byId[e.from], byId[e.to]);
      const midY = (y1 + y2) / 2;
      const d = Math.abs(x1 - x2) > 40 && Math.abs(y1 - y2) > 20
        ? `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`
        : `M ${x1} ${y1} L ${x2} ${y2}`;
      svg.append(svgEl("path", {
        d, fill: "none", stroke: e.dashed ? "#1e3a8a" : "#000000",
        "stroke-width": e.dashed ? 1.8 : 2,
        "stroke-dasharray": e.dashed ? "6 4" : "",
        "marker-end": `url(#nb-arr-${e.dashed ? "dashed" : "solid"})`
      }));
    });

    window.HARNESS_ARCH.nodes.forEach((n) => {
      const c = statusColor(n.status);
      const isSel = state.selectedNodeId === n.id;
      const g = svgEl("g", { class: `svg-node${isSel ? " is-selected" : ""}`, tabindex: "0", role: "button", "aria-label": t(n.title) });
      // Hard offset shadow (exact Neo-Brutalism 4px 4px 0 #000)
      g.append(svgEl("rect", { class: "node-shadow", x: n.x + 4, y: n.y + 4, width: n.w, height: n.h, rx: 5, fill: "#000000" }));
      g.append(svgEl("rect", { class: "node-box", x: n.x, y: n.y, width: n.w, height: n.h, rx: 5, fill: c.header, stroke: "#000000", "stroke-width": isSel ? 3.2 : 2 }));
      g.append(svgEl("text", { x: n.x + 11, y: n.y + 25, fill: "#000000", "font-size": 12.6, "font-weight": 800 }, t(n.title)));
      g.append(svgEl("text", { x: n.x + 11, y: n.y + 45, fill: "#000000", "font-size": 10.4, "font-weight": 600 }, t(n.sub)));
      g.append(svgEl("text", { x: n.x + 11, y: n.y + n.h - 9, fill: "#000000", "font-size": 9.8, "font-weight": 800 }, n.hyps.join(", ")));
      const pick = () => { state.selectedNodeId = n.id; renderArchitecture(); renderInspector(); };
      g.addEventListener("click", pick);
      g.addEventListener("keydown", (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); pick(); } });
      svg.append(g);
    });
    renderInspector();
  }

  function renderInspector() {
    const box = document.getElementById("archInspector");
    const node = window.HARNESS_ARCH.nodes.find((n) => n.id === state.selectedNodeId);
    if (!node) return;
    box.replaceChildren();
    const badgeCls = statusColor(node.status).badge;
    const statusText = {
      observed: state.lang === "vi" ? "Xác minh trực tiếp" : "Directly observed",
      inferred: state.lang === "vi" ? "Suy luận mạnh" : "Strong inference",
      risk: state.lang === "vi" ? "Rủi ro / lỗ hổng" : "Gap / failure point"
    }[node.status];
    const head = el("div", { class: "inspector-head" });
    head.append(el("span", { class: `nb-badge ${badgeCls}` }, statusText), el("h3", {}, t(node.title)), el("p", { class: "nb-panel-note" }, t(node.sub)));
    const evWrap = el("div");
    evWrap.append(el("div", { class: "inspector-section-lbl" }, state.lang === "vi" ? "Loại bằng chứng" : "Evidence tags"));
    const evRow = el("div", { class: "tag-row" });
    node.evidence.forEach((tag) => evRow.append(el("span", { class: "nb-badge nb-badge-neutral" }, tag)));
    evWrap.append(evRow);
    const hWrap = el("div");
    hWrap.append(el("div", { class: "inspector-section-lbl" }, state.lang === "vi" ? "Giả thuyết liên kết" : "Linked hypotheses"));
    const hRow = el("div", { class: "tag-row" });
    node.hyps.forEach((hid) => {
      const b = el("button", { type: "button", class: "nb-btn nb-btn-default nb-btn-xs" }, hid);
      b.addEventListener("click", () => jumpToHypothesis(hid));
      hRow.append(b);
    });
    hWrap.append(hRow);
    box.append(head, el("p", { class: "inspector-body" }, t(node.detail)), evWrap, hWrap);
  }

  function jumpToHypothesis(hid) {
    state.layer = "all";
    state.conf = "all";
    state.hypQuery = "";
    document.getElementById("hypSearch").value = "";
    state.openHyps.add(hid);
    renderFilters();
    renderHypotheses();
    const target = document.getElementById(`hyp-${hid}`);
    if (target) {
      target.classList.add("is-highlighted");
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => target.classList.remove("is-highlighted"), 2000);
    }
  }

  function renderFilters() {
    const lBar = document.getElementById("layerFilters");
    const cBar = document.getElementById("confFilters");
    lBar.replaceChildren();
    cBar.replaceChildren();
    window.HARNESS_DATA.layers.forEach((item) => {
      const b = el("button", { type: "button", class: `nb-tab-trigger${state.layer === item.id ? " is-active" : ""}` }, t(item.label));
      b.addEventListener("click", () => { state.layer = item.id; renderFilters(); renderHypotheses(); });
      lBar.append(b);
    });
    window.HARNESS_DATA.confLevels.forEach((item) => {
      const b = el("button", { type: "button", class: `nb-filter-pill${state.conf === item.id ? " is-active" : ""}` }, t(item.label));
      b.addEventListener("click", () => { state.conf = item.id; renderFilters(); renderHypotheses(); });
      cBar.append(b);
    });
  }

  function filteredHypotheses() {
    const q = state.hypQuery.trim().toLowerCase();
    return window.HARNESS_DATA.hypotheses.filter((h) => {
      if (state.layer !== "all" && h.layer !== state.layer) return false;
      if (state.conf !== "all" && h.conf !== state.conf) return false;
      if (!q) return true;
      const hay = `${h.id} ${t(h.title)} ${t(h.claim)} ${t(h.evidence)} ${h.tags.join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }

  function renderHypotheses() {
    const list = document.getElementById("hypList");
    const counter = document.getElementById("hypCount");
    list.replaceChildren();
    const rows = filteredHypotheses();
    counter.textContent = state.lang === "vi" ? `${rows.length} / 14 giả thuyết` : `${rows.length} / 14 hypotheses`;
    if (!rows.length) {
      list.append(el("div", { class: "nb-card nb-card-white nb-panel" }, state.lang === "vi" ? "Không tìm thấy giả thuyết phù hợp." : "No matching hypotheses."));
      return;
    }

    rows.forEach((h) => {
      const isOpen = state.openHyps.has(h.id);
      const item = el("article", { class: "nb-acc-item", id: `hyp-${h.id}` });
      const trigger = el("button", { type: "button", class: "nb-acc-trigger", "data-conf": h.conf, "aria-expanded": String(isOpen) });
      const top = el("div", { class: "nb-acc-top" });
      const left = el("div", { class: "nb-acc-left" });
      const confLabel = h.conf === "observed" ? (state.lang === "vi" ? "Trực tiếp" : "Observed") : (state.lang === "vi" ? "Suy luận" : "Inferred");
      left.append(el("span", { class: "nb-acc-id" }, h.id), el("span", { class: "nb-badge nb-badge-neutral" }, confLabel));
      const chev = svgEl("svg", { class: "nb-acc-chevron", width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2.8, "stroke-linecap": "round", "stroke-linejoin": "round" });
      chev.append(svgEl("path", { d: "m6 9 6 6 6-6" }));
      top.append(left, chev);

      const tags = el("div", { class: "tag-row" });
      h.tags.forEach((tag) => tags.append(el("span", { class: "nb-badge nb-badge-neutral" }, tag)));
      trigger.append(top, el("div", { class: "nb-acc-title" }, t(h.title)), tags);

      const content = el("div", { class: "nb-acc-content" });
      if (!isOpen) content.hidden = true;
      const addBlk = (lbl, txt) => {
        const b = el("div", { class: "nb-hyp-block" });
        b.append(el("strong", {}, lbl), el("span", {}, txt));
        content.append(b);
      };
      addBlk(state.lang === "vi" ? "Giả thuyết" : "Claim", t(h.claim));
      addBlk(state.lang === "vi" ? "Bằng chứng hỗ trợ" : "Supporting evidence", t(h.evidence));
      addBlk(state.lang === "vi" ? "Cách kiểm chứng ngược" : "Falsification test", t(h.falsify));
      if (h.shots.length) {
        const row = el("div", { class: "tag-row" });
        h.shots.forEach((s) => {
          const btn = el("button", { type: "button", class: "nb-btn nb-btn-neutral nb-btn-xs" }, `${state.lang === "vi" ? "Mở ảnh" : "Screenshot"}: ${s.cap}`);
          btn.addEventListener("click", () => openLightbox(s.file, s.cap));
          row.append(btn);
        });
        content.append(row);
      }
      trigger.addEventListener("click", () => {
        const next = !state.openHyps.has(h.id);
        if (next) state.openHyps.add(h.id); else state.openHyps.delete(h.id);
        content.hidden = !next;
        trigger.setAttribute("aria-expanded", String(next));
      });
      item.append(trigger, content);
      list.append(item);
    });
  }

  function renderProbes() {
    document.getElementById("probeTableWrap").hidden = state.probeView === "cards";
    document.getElementById("probeCards").hidden = state.probeView === "table";
    document.querySelectorAll("[data-probe-view]").forEach((b) => b.classList.toggle("is-active", b.dataset.probeView === state.probeView));

    const tbl = document.getElementById("probeTable");
    tbl.replaceChildren();
    const thead = el("thead");
    const hRow = el("tr");
    (state.lang === "vi" ? ["Mã", "Chế độ", "Ước tính UI", "Thực thu", "Độ trễ", "Trạng thái"] : ["ID", "Mode", "UI estimate", "Billed", "Latency", "Result"])
      .forEach((c, i) => hRow.append(el("th", { class: i >= 2 && i <= 4 ? "num" : "" }, c)));
    thead.append(hRow);
    const tbody = el("tbody");
    window.HARNESS_DATA.probes.forEach((p) => {
      const tr = el("tr");
      const badgeCls = p.status === "risk" ? "nb-badge-red" : "nb-badge-green";
      const label = p.status === "risk" ? (state.lang === "vi" ? "Phụ phí ẩn" : "Overhead finding") : (state.lang === "vi" ? "Xác minh" : "Verified");
      tr.append(el("td", {}, p.id), el("td", {}, p.mode), el("td", { class: "num" }, p.est), el("td", { class: "num" }, p.billed), el("td", { class: "num" }, p.latency));
      const td = el("td");
      td.append(el("span", { class: `nb-badge ${badgeCls}` }, label));
      tr.append(td);
      tbody.append(tr);
    });
    tbl.append(thead, tbody);

    const cards = document.getElementById("probeCards");
    cards.replaceChildren();
    window.HARNESS_DATA.probes.forEach((p) => {
      const card = el("article", { class: "nb-card nb-card-white nb-probe-card" });
      const head = el("div", { class: "nb-probe-head" });
      head.append(el("h3", {}, `${p.id}: ${p.mode}`), el("span", { class: `nb-badge ${p.status === "risk" ? "nb-badge-red" : "nb-badge-yellow"}` }, `${p.billed} | ${p.latency}`));
      const btn = el("button", { type: "button", class: "nb-btn nb-btn-neutral nb-btn-sm" }, state.lang === "vi" ? "Mở ảnh chụp bằng chứng" : "Open evidence screenshot");
      btn.addEventListener("click", () => openLightbox(p.shot, `${p.id}: ${p.mode}`));
      card.append(head, el("p", {}, t(p.summary)), el("pre", { class: "nb-code" }, p.trace), btn);
      cards.append(card);
    });
  }

  function renderEconomics() {
    const wrap = document.getElementById("overheadChartWrap");
    wrap.replaceChildren();
    const bars = [
      { label: state.lang === "vi" ? "P2 TTS (204 cr)" : "P2 TTS (204 cr)", rawPct: 2.8, rawTxt: "5.7 cr (2.8%)", ovhTxt: "198.3 cr (97.2%)" },
      { label: state.lang === "vi" ? "P5 Tab Ảnh (380 cr)" : "P5 Image Tab (380 cr)", rawPct: 78.9, rawTxt: "300 cr (78.9%)", ovhTxt: "80 cr (21.1%)" },
      { label: state.lang === "vi" ? "Lịch sử 11:55 (19.5k)" : "11:55 Total (19.5k)", rawPct: 72.9, rawTxt: "14,236.6 cr (72.9%)", ovhTxt: "5,300.8 cr (27.1%)" }
    ];
    bars.forEach((b) => {
      const item = el("div", { class: "nb-prog-item" });
      const head = el("div", { class: "nb-prog-head" });
      head.append(el("span", {}, b.label), el("span", { class: "nb-badge nb-badge-red" }, b.ovhTxt));
      const track = el("div", { class: "nb-prog-track" });
      const raw = el("div", { class: "nb-prog-raw" }); raw.style.width = `${b.rawPct}%`;
      const ovh = el("div", { class: "nb-prog-ovh" }); ovh.style.width = `${100 - b.rawPct}%`;
      track.append(raw, ovh);
      const meta = el("div", { class: "nb-prog-meta" });
      meta.append(el("span", {}, `${state.lang === "vi" ? "Media gốc" : "Raw media"}: ${b.rawTxt}`), el("span", {}, `${state.lang === "vi" ? "Điều phối/QC" : "Orchestration/QC"}: ${b.ovhTxt}`));
      item.append(head, track, meta);
      wrap.append(item);
    });
    const legend = el("div", { class: "nb-legend-inline" });
    const l1 = el("span"); const s1 = el("span", { class: "nb-swatch" }); s1.style.background = "var(--chart-4)";
    l1.append(s1, state.lang === "vi" ? "Sinh media gốc" : "Raw media render");
    const l2 = el("span"); const s2 = el("span", { class: "nb-swatch" }); s2.style.background = "var(--chart-2)";
    l2.append(s2, state.lang === "vi" ? "Điều phối / STT / QC" : "Orchestration / STT / QC");
    legend.append(l1, l2);
    wrap.append(legend);

    const tbl = document.getElementById("unitCostTable");
    tbl.replaceChildren();
    const thead = el("thead");
    const hRow = el("tr");
    (state.lang === "vi" ? ["Nhóm / Model", "Tổng cr", "Sản lượng", "Đơn giá"] : ["Group / Model", "Total cr", "Output", "Unit cost"])
      .forEach((c, i) => hRow.append(el("th", { class: i === 1 || i === 3 ? "num" : "" }, c)));
    thead.append(hRow);
    const tbody = el("tbody");
    window.HARNESS_DATA.unitCosts.forEach((u) => {
      const tr = el("tr");
      tr.append(el("td", {}, t(u.group)), el("td", { class: "num" }, u.total), el("td", {}, u.qty), el("td", { class: "num" }, u.unit));
      tbody.append(tr);
    });
    tbl.append(thead, tbody);

    const mGrid = document.getElementById("modelGrid");
    mGrid.replaceChildren();
    window.HARNESS_ARCH.modelGroups.forEach((g) => {
      const box = el("div", { class: "nb-model-box" });
      const head = el("div", { class: "nb-model-box-head" });
      head.append(el("h4", {}, t(g.name)), el("span", { class: "nb-badge nb-badge-neutral" }, `${g.on}/${g.total}`));
      box.append(head, el("p", {}, `${state.lang === "vi" ? "Bật:" : "On:"} ${g.enabled}`));
      if (g.disabled) box.append(el("p", { class: "nb-model-off" }, `${state.lang === "vi" ? "Tắt:" : "Off:"} ${g.disabled}`));
      mGrid.append(box);
    });
  }

  function renderGapsAndLimits() {
    const tbl = document.getElementById("gapsTable");
    tbl.replaceChildren();
    const thead = el("thead");
    const hRow = el("tr");
    (state.lang === "vi" ? ["Khu vực", "Phát hiện thực tế", "Đề xuất nâng cấp"] : ["Area", "Observed gap", "Recommended upgrade"])
      .forEach((c) => hRow.append(el("th", {}, c)));
    thead.append(hRow);
    const tbody = el("tbody");
    window.HARNESS_DATA.gaps.forEach((g) => {
      const tr = el("tr");
      const badgeCls = g.sev === "risk" ? "nb-badge-red" : (g.sev === "unverified" ? "nb-badge-yellow" : "nb-badge-blue");
      const areaTd = el("td");
      areaTd.append(el("span", { class: `nb-badge ${badgeCls}` }, t(g.area)));
      tr.append(areaTd, el("td", {}, t(g.issue)), el("td", {}, t(g.fix)));
      tbody.append(tr);
    });
    tbl.append(thead, tbody);

    const ul = document.getElementById("limitsList");
    ul.replaceChildren();
    window.HARNESS_DATA.limits[state.lang].forEach((txt) => ul.append(el("li", {}, txt)));
  }

  function renderPaletteGrid() {
    const grid = document.getElementById("paletteGrid");
    grid.replaceChildren();
    document.querySelectorAll("[data-color-mode]").forEach((b) => b.classList.toggle("is-active", b.dataset.colorMode === state.colorMode));
    const list = window.NEO_PALETTES[state.colorMode] || [];
    list.forEach((p) => {
      const btn = el("button", { type: "button", class: `nb-palette-btn${state.paletteName === p.name ? " is-active" : ""}` });
      const sw = el("div", { class: "nb-palette-swatches" });
      [p.main, p.bg, p.c3, p.c4].forEach((col) => { const s = el("span"); s.style.background = col; sw.append(s); });
      btn.append(sw, el("span", {}, p.label));
      btn.addEventListener("click", () => { state.paletteName = p.name; applyPalette(); });
      grid.append(btn);
    });
  }

  function buildCmdItems(q) {
    const items = [];
    window.HARNESS_ARCH.nodes.forEach((n) => items.push({
      label: `[Node] ${t(n.title)}`, tag: n.hyps.join(","),
      run: () => { state.selectedNodeId = n.id; renderArchitecture(); document.getElementById("architecture").scrollIntoView({ behavior: "smooth" }); }
    }));
    window.HARNESS_DATA.hypotheses.forEach((h) => items.push({
      label: `[${h.id}] ${t(h.title)}`, tag: h.layer,
      run: () => jumpToHypothesis(h.id)
    }));
    window.HARNESS_DATA.probes.forEach((p) => items.push({
      label: `[${p.id}] ${p.mode} (${p.billed})`, tag: p.latency,
      run: () => document.getElementById("probes").scrollIntoView({ behavior: "smooth" })
    }));
    items.push({ label: state.lang === "vi" ? "Đổi ngôn ngữ -> English" : "Switch language -> Tiếng Việt", tag: "EN/VI", run: () => { state.lang = state.lang === "vi" ? "en" : "vi"; renderAll(); } });
    items.push({ label: state.lang === "vi" ? "Mở bảng màu Neobrutalism" : "Open Neobrutalism Styling", tag: "Theme", run: () => openDialog("stylingDialog") });
    items.push({ label: state.lang === "vi" ? "Xuất JSON báo cáo" : "Export audit JSON", tag: "JSON", run: exportJson });
    const needle = q.trim().toLowerCase();
    return needle ? items.filter((i) => `${i.label} ${i.tag}`.toLowerCase().includes(needle)) : items.slice(0, 12);
  }

  function renderCmdList() {
    const list = document.getElementById("cmdList");
    list.replaceChildren();
    const items = buildCmdItems(document.getElementById("cmdInput").value);
    if (!items.length) { list.append(el("div", { class: "nb-panel-note" }, "No matching commands.")); return; }
    items.forEach((it) => {
      const b = el("button", { type: "button", class: "nb-cmd-item" });
      b.append(el("span", {}, it.label), el("span", { class: "nb-badge nb-badge-neutral" }, it.tag));
      b.addEventListener("click", () => { closeDialog("cmdDialog"); it.run(); });
      list.append(b);
    });
  }

  function openDialog(id) {
    document.getElementById(id).hidden = false;
    if (id === "cmdDialog") {
      document.getElementById("cmdInput").value = "";
      renderCmdList();
      setTimeout(() => document.getElementById("cmdInput").focus(), 20);
    }
    if (id === "stylingDialog") document.getElementById("btnOpenStyling").setAttribute("aria-expanded", "true");
  }
  function closeDialog(id) {
    document.getElementById(id).hidden = true;
    if (id === "lightbox") document.getElementById("lightboxImg").src = "";
    if (id === "stylingDialog") document.getElementById("btnOpenStyling").setAttribute("aria-expanded", "false");
  }
  function openLightbox(src, caption) {
    document.getElementById("lightboxImg").src = src;
    document.getElementById("lightboxImg").alt = caption;
    document.getElementById("lightboxCaption").textContent = caption;
    openDialog("lightbox");
  }

  function exportJson() {
    const payload = {
      target: "dream.vita.day", option: "A", audited_date: "2026-12-22",
      credit_accounting: { before: 49958, after: 49281, total_spent: 677, cap: 1200 },
      architecture_nodes: window.HARNESS_ARCH.nodes.length,
      model_catalog: { total: 69, enabled: 48, org_disabled: 21 },
      hypotheses: window.HARNESS_DATA.hypotheses, probes: window.HARNESS_DATA.probes, gaps: window.HARNESS_DATA.gaps
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = el("a", { href: url, download: "vita-dream-harness-audit-day2.json" });
    document.body.append(a); a.click(); a.remove(); URL.revokeObjectURL(url);
    showToast(state.lang === "vi" ? "Đã xuất JSON báo cáo." : "Exported audit JSON.");
  }

  function copyOneLiner() {
    const txt = document.getElementById("submissionCommentText").textContent;
    navigator.clipboard?.writeText(txt).then(() => {
      showToast(state.lang === "vi" ? "Đã sao chép dòng tóm tắt nộp bài." : "Copied submission one-liner.");
    }).catch(() => {});
  }

  function renderAll() {
    applyStaticI18n();
    renderMarquee();
    renderKpis();
    renderArchitecture();
    renderFilters();
    renderHypotheses();
    renderProbes();
    renderEconomics();
    renderGapsAndLimits();
    renderPaletteGrid();
  }

  // Event bindings
  document.querySelectorAll(".nb-mini-tab").forEach((b) => b.addEventListener("click", () => { state.lang = b.dataset.lang; renderAll(); }));
  document.querySelectorAll("[data-probe-view]").forEach((b) => b.addEventListener("click", () => { state.probeView = b.dataset.probeView; renderProbes(); }));
  document.querySelectorAll("[data-color-mode]").forEach((b) => b.addEventListener("click", () => {
    state.colorMode = b.dataset.colorMode;
    state.paletteName = window.NEO_PALETTES[state.colorMode][0].name;
    applyPalette();
  }));
  document.getElementById("hypSearch").addEventListener("input", (ev) => { state.hypQuery = ev.target.value; renderHypotheses(); });
  document.getElementById("toggleExpandAll").addEventListener("change", (ev) => {
    if (ev.target.checked) window.HARNESS_DATA.hypotheses.forEach((h) => state.openHyps.add(h.id));
    else state.openHyps.clear();
    renderHypotheses();
  });
  document.getElementById("btnExportJson").addEventListener("click", exportJson);
  document.getElementById("btnCopyComment").addEventListener("click", copyOneLiner);
  document.getElementById("btnCopyBanner").addEventListener("click", copyOneLiner);
  document.getElementById("btnOpenStyling").addEventListener("click", () => openDialog("stylingDialog"));
  document.getElementById("btnOpenCmd").addEventListener("click", () => openDialog("cmdDialog"));
  document.getElementById("cmdInput").addEventListener("input", renderCmdList);
  document.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => closeDialog(b.dataset.close)));
  document.addEventListener("keydown", (ev) => {
    if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "k") { ev.preventDefault(); openDialog("cmdDialog"); }
    if (ev.key === "Escape") { ["stylingDialog", "cmdDialog", "lightbox"].forEach(closeDialog); }
  });

  renderAll();
})();
