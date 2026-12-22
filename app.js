(function () {
  "use strict";

  const state = {
    lang: "en",
    selectedNodeId: "orchestrator",
    layer: "all",
    conf: "all",
    openHyps: new Set(["H-02", "H-04", "H-09"])
  };

  const SVG_NS = "http://www.w3.org/2000/svg";
  const COLORS = {
    observed: { fill: "#ecfdf5", stroke: "#065f46", badge: "#065f46" },
    inferred: { fill: "#eff6ff", stroke: "#1e40af", badge: "#1e40af" },
    risk: { fill: "#fef2f2", stroke: "#991b1b", badge: "#991b1b" }
  };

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

  function applyStaticI18n() {
    const dict = window.HARNESS_DATA.i18n[state.lang];
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (dict[key]) node.textContent = dict[key];
    });
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === state.lang);
    });
  }

  function renderKpis() {
    const wrap = document.getElementById("kpiGrid");
    wrap.replaceChildren();
    window.HARNESS_DATA.kpis.forEach((k) => {
      const card = el("div", { class: "kpi-card" });
      card.append(
        el("span", { class: "kpi-val" }, k.val),
        el("span", { class: "kpi-lbl" }, t(k.lbl)),
        el("span", { class: "kpi-note" }, t(k.note))
      );
      wrap.append(card);
    });
  }

  function edgeAnchor(src, dst) {
    const sx = src.x + src.w / 2;
    const sy = src.y + src.h / 2;
    const dx = dst.x + dst.w / 2;
    const dy = dst.y + dst.h / 2;
    if (Math.abs(dy - sy) > Math.abs(dx - sx) * 0.55) {
      return dy > sy
        ? [sx, src.y + src.h, dx, dst.y]
        : [sx, src.y, dx, dst.y + dst.h];
    }
    return dx > sx
      ? [src.x + src.w, sy, dst.x, dy]
      : [src.x, sy, dst.x + dst.w, dy];
  }

  function drawBandLabels(svg) {
    const bands = [
      { y: 20, text: state.lang === "vi" ? "TẦNG 1: CỬA VÀO & ĐIỀU PHỐI ĐỒ THỊ" : "LAYER 1: ENTRY SURFACES & HUMAN GATES" },
      { y: 142, text: state.lang === "vi" ? "TẦNG 2: NGỮ CẢNH, VÒNG LẶP & AN TOÀN" : "LAYER 2: CONTEXT, ORCHESTRATOR & GUARDRAILS" },
      { y: 282, text: state.lang === "vi" ? "TẦNG 3: SHELL 2 CẤP & ĐỊNH TUYẾN MODEL" : "LAYER 3: TWO-TIER EXECUTION & MODEL ROUTER" },
      { y: 422, text: state.lang === "vi" ? "TẦNG 4: TỰ QC, KHO ARTIFACT & ĐO LƯỜNG CREDIT" : "LAYER 4: SELF-QC, ARTIFACT STORE & METERING" }
    ];
    bands.forEach((b) => {
      svg.append(svgEl("text", {
        x: 30, y: b.y, fill: "#6b7280",
        "font-size": 10.5, "font-weight": 700, "letter-spacing": "0.06em"
      }, b.text));
    });
  }

  function renderArchitecture() {
    const svg = document.getElementById("harnessSvg");
    svg.replaceChildren();
    const defs = svgEl("defs");
    [["solid", "#4b5563"], ["dashed", "#1e40af"]].forEach(([id, color]) => {
      const m = svgEl("marker", { id: `arr-${id}`, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: "auto-start-reverse" });
      m.append(svgEl("path", { d: "M 0 1 L 10 5 L 0 9 z", fill: color }));
      defs.append(m);
    });
    svg.append(defs);
    drawBandLabels(svg);

    const byId = Object.fromEntries(window.HARNESS_ARCH.nodes.map((n) => [n.id, n]));
    window.HARNESS_ARCH.edges.forEach((e) => {
      const [x1, y1, x2, y2] = edgeAnchor(byId[e.from], byId[e.to]);
      const midY = (y1 + y2) / 2;
      const d = Math.abs(x1 - x2) > 40 && Math.abs(y1 - y2) > 20
        ? `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`
        : `M ${x1} ${y1} L ${x2} ${y2}`;
      svg.append(svgEl("path", {
        d, fill: "none",
        stroke: e.dashed ? "#1e40af" : "#6b7280",
        "stroke-width": e.dashed ? 1.4 : 1.5,
        "stroke-dasharray": e.dashed ? "5 4" : "",
        "marker-end": `url(#arr-${e.dashed ? "dashed" : "solid"})`,
        opacity: 0.78
      }));
    });

    window.HARNESS_ARCH.nodes.forEach((n) => {
      const palette = COLORS[n.status];
      const g = svgEl("g", {
        class: `svg-node${state.selectedNodeId === n.id ? " is-selected" : ""}`,
        tabindex: "0", role: "button", "aria-label": t(n.title)
      });
      g.append(svgEl("rect", {
        class: "node-box", x: n.x, y: n.y, width: n.w, height: n.h, rx: 8,
        fill: palette.fill, stroke: palette.stroke, "stroke-width": state.selectedNodeId === n.id ? 2.4 : 1.4
      }));
      g.append(svgEl("text", {
        x: n.x + 12, y: n.y + 27, fill: "#111827", "font-size": 12.8, "font-weight": 700
      }, t(n.title)));
      g.append(svgEl("text", {
        x: n.x + 12, y: n.y + 47, fill: "#4b5563", "font-size": 10.6, "font-weight": 500
      }, t(n.sub)));
      g.append(svgEl("text", {
        x: n.x + 12, y: n.y + n.h - 9, fill: palette.badge, "font-size": 9.8, "font-weight": 700
      }, n.hyps.join(", ")));

      const pick = () => {
        state.selectedNodeId = n.id;
        renderArchitecture();
        renderInspector();
      };
      g.addEventListener("click", pick);
      g.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); pick(); }
      });
      svg.append(g);
    });
    renderInspector();
  }

  function renderInspector() {
    const box = document.getElementById("archInspector");
    const node = window.HARNESS_ARCH.nodes.find((n) => n.id === state.selectedNodeId);
    if (!node) return;
    box.replaceChildren();
    const head = el("div", { class: "inspector-head" });
    const statusMap = {
      observed: state.lang === "vi" ? "Xác minh trực tiếp" : "Directly observed",
      inferred: state.lang === "vi" ? "Suy luận mạnh" : "Strong inference",
      risk: state.lang === "vi" ? "Rủi ro / khoảng trống" : "Gap / failure point"
    };
    const meta = el("div", { class: "inspector-meta" });
    meta.append(el("span", { class: `chip chip-${node.status}` }, statusMap[node.status]));
    head.append(meta, el("h3", {}, t(node.title)), el("p", { class: "panel-note" }, t(node.sub)));
    const detail = el("p", { class: "inspector-body" }, t(node.detail));

    const evWrap = el("div");
    evWrap.append(el("div", { class: "inspector-section-lbl" }, state.lang === "vi" ? "Loại bằng chứng" : "Evidence tags"));
    const evRow = el("div", { class: "tag-row" });
    node.evidence.forEach((tag) => evRow.append(el("span", { class: "chip" }, tag)));
    evWrap.append(evRow);

    const hWrap = el("div");
    hWrap.append(el("div", { class: "inspector-section-lbl" }, state.lang === "vi" ? "Giả thuyết liên kết" : "Linked hypotheses"));
    const hRow = el("div", { class: "tag-row" });
    node.hyps.forEach((hid) => {
      const btn = el("button", { type: "button", class: "link-btn" }, hid);
      btn.addEventListener("click", () => jumpToHypothesis(hid));
      hRow.append(btn);
    });
    hWrap.append(hRow);
    box.append(head, detail, evWrap, hWrap);
  }

  function jumpToHypothesis(hid) {
    state.layer = "all";
    state.conf = "all";
    state.openHyps.add(hid);
    renderFilters();
    renderHypotheses();
    const target = document.getElementById(`hyp-${hid}`);
    if (target) {
      target.classList.add("is-highlighted");
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => target.classList.remove("is-highlighted"), 1800);
    }
  }

  function renderFilters() {
    const lBar = document.getElementById("layerFilters");
    const cBar = document.getElementById("confFilters");
    lBar.replaceChildren();
    cBar.replaceChildren();
    window.HARNESS_DATA.layers.forEach((item) => {
      const b = el("button", { type: "button", class: `filter-btn${state.layer === item.id ? " is-active" : ""}` }, t(item.label));
      b.addEventListener("click", () => { state.layer = item.id; renderFilters(); renderHypotheses(); });
      lBar.append(b);
    });
    window.HARNESS_DATA.confLevels.forEach((item) => {
      const b = el("button", { type: "button", class: `filter-btn${state.conf === item.id ? " is-active" : ""}` }, t(item.label));
      b.addEventListener("click", () => { state.conf = item.id; renderFilters(); renderHypotheses(); });
      cBar.append(b);
    });
  }

  function renderHypotheses() {
    const list = document.getElementById("hypList");
    const counter = document.getElementById("hypCount");
    list.replaceChildren();
    const rows = window.HARNESS_DATA.hypotheses.filter((h) =>
      (state.layer === "all" || h.layer === state.layer) &&
      (state.conf === "all" || h.conf === state.conf)
    );
    counter.textContent = state.lang === "vi" ? `Hiển thị ${rows.length} / 14 giả thuyết` : `Showing ${rows.length} / 14 hypotheses`;

    rows.forEach((h) => {
      const isOpen = state.openHyps.has(h.id);
      const card = el("article", { class: "hyp-card", id: `hyp-${h.id}` });
      const toggle = el("button", { type: "button", class: "hyp-toggle", "aria-expanded": String(isOpen) });
      const top = el("div", { class: "hyp-top" });
      const confLabel = h.conf === "observed"
        ? (state.lang === "vi" ? "Xác minh trực tiếp" : "Observed")
        : (state.lang === "vi" ? "Suy luận mạnh" : "Strong inference");
      top.append(el("span", { class: "hyp-id" }, h.id), el("span", { class: `chip chip-${h.conf}` }, confLabel));
      const tags = el("div", { class: "hyp-tags" });
      h.tags.forEach((tag) => tags.append(el("span", { class: "chip" }, tag)));
      toggle.append(top, el("div", { class: "hyp-title" }, t(h.title)), tags);

      const details = el("div", { class: "hyp-details" });
      if (!isOpen) details.hidden = true;
      const mkBlock = (lbl, txt) => {
        const b = el("div", { class: "hyp-block" });
        b.append(el("strong", {}, lbl), el("span", {}, txt));
        return b;
      };
      details.append(
        mkBlock(state.lang === "vi" ? "Giả thuyết" : "Claim", t(h.claim)),
        mkBlock(state.lang === "vi" ? "Bằng chứng hỗ trợ" : "Supporting evidence", t(h.evidence)),
        mkBlock(state.lang === "vi" ? "Cách kiểm chứng ngược" : "Falsification test", t(h.falsify))
      );
      if (h.shots.length) {
        const tRow = el("div", { class: "thumb-row" });
        h.shots.forEach((s) => {
          const btn = el("button", { type: "button", class: "thumb-btn" }, `${state.lang === "vi" ? "Xem ảnh" : "View screenshot"}: ${s.cap}`);
          btn.addEventListener("click", () => openLightbox(s.file, s.cap));
          tRow.append(btn);
        });
        details.append(tRow);
      }
      toggle.addEventListener("click", () => {
        const nowOpen = !state.openHyps.has(h.id);
        if (nowOpen) state.openHyps.add(h.id); else state.openHyps.delete(h.id);
        details.hidden = !nowOpen;
        toggle.setAttribute("aria-expanded", String(nowOpen));
      });
      card.append(toggle, details);
      list.append(card);
    });
  }

  function renderProbes() {
    const tbl = document.getElementById("probeTable");
    tbl.replaceChildren();
    const thead = el("thead");
    const hRow = el("tr");
    const cols = state.lang === "vi"
      ? ["Mã", "Chế độ", "Ước tính UI", "Thực thu", "Độ trễ", "Trạng thái"]
      : ["ID", "Mode", "UI estimate", "Billed", "Latency", "Result"];
    cols.forEach((c, idx) => hRow.append(el("th", { class: idx >= 2 && idx <= 4 ? "num" : "" }, c)));
    thead.append(hRow);
    const tbody = el("tbody");
    window.HARNESS_DATA.probes.forEach((p) => {
      const tr = el("tr");
      const statusTxt = p.status === "risk"
        ? (state.lang === "vi" ? "Phát hiện phụ phí" : "Overhead finding")
        : (state.lang === "vi" ? "Đạt / xác minh" : "Verified");
      tr.append(
        el("td", {}, p.id), el("td", {}, p.mode),
        el("td", { class: "num" }, p.est), el("td", { class: "num" }, p.billed),
        el("td", { class: "num" }, p.latency)
      );
      const stTd = el("td");
      stTd.append(el("span", { class: `chip chip-${p.status}` }, statusTxt));
      tr.append(stTd);
      tbody.append(tr);
    });
    tbl.append(thead, tbody);

    const cards = document.getElementById("probeCards");
    cards.replaceChildren();
    window.HARNESS_DATA.probes.forEach((p) => {
      const card = el("article", { class: "probe-card" });
      const head = el("div", { class: "probe-card-head" });
      head.append(el("h3", {}, `${p.id}: ${p.mode}`), el("span", { class: "chip" }, `${p.billed} | ${p.latency}`));
      const shotBtn = el("button", { type: "button", class: "thumb-btn" }, state.lang === "vi" ? "Mở ảnh chụp bằng chứng" : "Open evidence screenshot");
      shotBtn.addEventListener("click", () => openLightbox(p.shot, `${p.id}: ${p.mode}`));
      card.append(head, el("p", {}, t(p.summary)), el("pre", { class: "code-block" }, p.trace), shotBtn);
      cards.append(card);
    });
  }

  function renderEconomics() {
    const wrap = document.getElementById("overheadChartWrap");
    wrap.replaceChildren();
    const bars = [
      { label: state.lang === "vi" ? "P2 TTS (204 cr)" : "P2 TTS (204 cr)", raw: 5.7, ovh: 198.3, ovhTxt: state.lang === "vi" ? "198,3 cr (97,2%)" : "198.3 cr (97.2%)" },
      { label: state.lang === "vi" ? "P5 Tab Ảnh (380 cr)" : "P5 Image Tab (380 cr)", raw: 300, ovh: 80, ovhTxt: state.lang === "vi" ? "80 cr (21,1%)" : "80 cr (21.1%)" },
      { label: state.lang === "vi" ? "Lịch sử 11:55 (19,5k)" : "11:55 Total (19.5k)", raw: 14236.6, ovh: 5300.8, ovhTxt: state.lang === "vi" ? "5.301 cr (27,1%)" : "5,301 cr (27.1%)" }
    ];
    const svg = svgEl("svg", { viewBox: "0 0 580 176", role: "img", "aria-label": "Raw media cost vs orchestration overhead chart" });
    bars.forEach((b, idx) => {
      const y = 26 + idx * 50;
      const total = b.raw + b.ovh;
      const rawW = (b.raw / total) * 305;
      const ovhW = (b.ovh / total) * 305;
      svg.append(svgEl("text", { x: 0, y: y + 15, fill: "#111827", "font-size": 12, "font-weight": 600 }, b.label));
      svg.append(svgEl("rect", { x: 160, y, width: Math.max(4, rawW), height: 22, rx: 3, fill: "#065f46" }));
      svg.append(svgEl("rect", { x: 160 + Math.max(4, rawW), y, width: Math.max(4, ovhW), height: 22, rx: 3, fill: "#991b1b" }));
      svg.append(svgEl("text", { x: 475, y: y + 15, fill: "#991b1b", "font-size": 11, "font-weight": 700 }, b.ovhTxt));
    });
    svg.append(
      svgEl("rect", { x: 160, y: 158, width: 10, height: 10, rx: 2, fill: "#065f46" }),
      svgEl("text", { x: 175, y: 167, fill: "#4b5563", "font-size": 10.5 }, state.lang === "vi" ? "Sinh media gốc" : "Raw media render"),
      svgEl("rect", { x: 295, y: 158, width: 10, height: 10, rx: 2, fill: "#991b1b" }),
      svgEl("text", { x: 310, y: 167, fill: "#4b5563", "font-size": 10.5 }, state.lang === "vi" ? "Điều phối / STT / QC" : "Orchestration / STT / QC")
    );
    wrap.append(svg);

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
      const box = el("div", { class: "model-group" });
      const head = el("div", { class: "model-group-head" });
      head.append(el("h4", {}, t(g.name)), el("span", { class: "model-group-count" }, `${g.on}/${g.total}`));
      box.append(head, el("p", {}, `${state.lang === "vi" ? "Bật:" : "On:"} ${g.enabled}`));
      if (g.disabled) box.append(el("p", { class: "model-off" }, `${state.lang === "vi" ? "Tắt:" : "Off:"} ${g.disabled}`));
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
      const areaTd = el("td");
      areaTd.append(el("span", { class: `chip chip-${g.sev}` }, t(g.area)));
      tr.append(areaTd, el("td", {}, t(g.issue)), el("td", {}, t(g.fix)));
      tbody.append(tr);
    });
    tbl.append(thead, tbody);

    const ul = document.getElementById("limitsList");
    ul.replaceChildren();
    window.HARNESS_DATA.limits[state.lang].forEach((txt) => ul.append(el("li", {}, txt)));
  }

  function openLightbox(src, caption) {
    const lb = document.getElementById("lightbox");
    document.getElementById("lightboxImg").src = src;
    document.getElementById("lightboxImg").alt = caption;
    document.getElementById("lightboxCaption").textContent = caption;
    lb.hidden = false;
  }

  function closeLightbox() {
    document.getElementById("lightbox").hidden = true;
    document.getElementById("lightboxImg").src = "";
  }

  function exportJson() {
    const payload = {
      target: "dream.vita.day",
      option: "A",
      audited_date: "2026-12-22",
      credit_accounting: { before: 49958, after: 49281, total_spent: 677, cap: 1200 },
      architecture_nodes: window.HARNESS_ARCH.nodes.length,
      model_catalog: { total: 69, enabled: 48, org_disabled: 21 },
      hypotheses: window.HARNESS_DATA.hypotheses,
      probes: window.HARNESS_DATA.probes,
      gaps: window.HARNESS_DATA.gaps
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = el("a", { href: url, download: "vita-dream-harness-audit-day2.json" });
    document.body.append(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function renderAll() {
    applyStaticI18n();
    renderKpis();
    renderArchitecture();
    renderFilters();
    renderHypotheses();
    renderProbes();
    renderEconomics();
    renderGapsAndLimits();
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lang = btn.dataset.lang;
      renderAll();
    });
  });
  document.getElementById("btnExportJson").addEventListener("click", exportJson);
  document.getElementById("btnCopyComment").addEventListener("click", () => {
    const txt = document.getElementById("submissionCommentText").textContent;
    const btn = document.getElementById("btnCopyComment");
    navigator.clipboard?.writeText(txt).then(() => {
      const old = btn.textContent;
      btn.textContent = state.lang === "vi" ? "Đã sao chép" : "Copied";
      setTimeout(() => { btn.textContent = old; }, 1400);
    }).catch(() => {});
  });
  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  document.getElementById("lightboxBackdrop").addEventListener("click", closeLightbox);
  document.addEventListener("keydown", (ev) => { if (ev.key === "Escape") closeLightbox(); });

  renderAll();
})();
