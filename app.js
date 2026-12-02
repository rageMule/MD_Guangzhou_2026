(function () {
  "use strict";

  const DATA = window.GZMD_DATA;
  const STORAGE_KEY = "gzmd2026_progress_v1";

  const MODE_META = {
    metro: { label: "🚇 地铁", navLabel: "高德公交/地铁 ↗", color: "#00629B", dash: "10 6" },
    bike: { label: "🚲 共享单车", navLabel: "高德骑行 ↗", color: "#168A5B", dash: "6 5" },
    walk: { label: "🚶 步行", navLabel: "高德步行 ↗", color: "#2F6B4F", dash: "3 5" },
    taxi: { label: "🚕 打车/机场高速", navLabel: "高德打车 ↗", color: "#D95D39", dash: "12 5" }
  };

  const NAV_BUTTON_LABEL = {
    bus: "🚌 高德公交/地铁 ↗",
    ride: "🚲 高德骑行 ↗",
    walk: "🚶 高德步行 ↗",
    car: "🚕 高德驾车/打车 ↗"
  };

  let state = {
    activeTab: "full24_atlas",
    checkedPortals: {}, // key: "01-0" .. "24-5" => boolean
    expandedCards: {}, // key: "step-0" => boolean
    showPortals: true,
    showTransfers: true,
    showVenues: true,
    showShops: true,
    showIfs: true,
    shopCat: "ALL",
    shopHighScoreOnly: false,
    nightOnly: false
  };

  let map = null;
  let layerMissions = null;
  let layerTransfers = null;
  let layerVenues = null;
  let layerShops = null;
  let layerIfs = null;
  let shopsRenderer = null;
  let layerUserLoc = null;
  let activeRouteBounds = null;
  let ifsMeetMarker = null;

  // --- Coordinate & URL Helpers ---
  function haversineMeters(a, b) {
    const R = 6371000;
    const lat1 = (a[0] * Math.PI) / 180;
    const lat2 = (b[0] * Math.PI) / 180;
    const dLat = lat2 - lat1;
    const dLng = ((b[1] - a[1]) * Math.PI) / 180;
    const h =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return Math.round(2 * R * Math.asin(Math.sqrt(h)));
  }

  function getMetroLineColor(lineId) {
    const ml = DATA.METRO_LINES && DATA.METRO_LINES[lineId];
    if (!ml) return "#00629B";
    return ml.color === "#F3D03E" ? "#CA8A04" : ml.color;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Standard WGS-84 to GCJ-02 conversion for browser GPS geolocation
  function wgs84ToGcj02(lat, lng) {
    const a = 6378245.0;
    const ee = 0.00669342162296594323;
    if (lng < 72.004 || lng > 137.8347 || lat < 0.8293 || lat > 55.8271) {
      return [lat, lng];
    }
    function transformLat(x, y) {
      let ret = -100.0 + 2.0 * x + 3.0 * y + 0.2 * y * y + 0.1 * x * y + 0.2 * Math.sqrt(Math.abs(x));
      ret += ((20.0 * Math.sin(6.0 * x * Math.PI) + 20.0 * Math.sin(2.0 * x * Math.PI)) * 2.0) / 3.0;
      ret += ((20.0 * Math.sin(y * Math.PI) + 40.0 * Math.sin((y / 3.0) * Math.PI)) * 2.0) / 3.0;
      ret += ((160.0 * Math.sin((y / 12.0) * Math.PI) + 320 * Math.sin((y * Math.PI) / 30.0)) * 2.0) / 3.0;
      return ret;
    }
    function transformLng(x, y) {
      let ret = 300.0 + x + 2.0 * y + 0.1 * x * x + 0.1 * x * y + 0.1 * Math.sqrt(Math.abs(x));
      ret += ((20.0 * Math.sin(6.0 * x * Math.PI) + 20.0 * Math.sin(2.0 * x * Math.PI)) * 2.0) / 3.0;
      ret += ((20.0 * Math.sin(x * Math.PI) + 40.0 * Math.sin((x / 3.0) * Math.PI)) * 2.0) / 3.0;
      ret += ((150.0 * Math.sin((x / 12.0) * Math.PI) + 300.0 * Math.sin((x / 30.0) * Math.PI)) * 2.0) / 3.0;
      return ret;
    }
    let dLat = transformLat(lng - 105.0, lat - 35.0);
    let dLng = transformLng(lng - 105.0, lat - 35.0);
    const radLat = (lat / 180.0) * Math.PI;
    let magic = Math.sin(radLat);
    magic = 1 - ee * magic * magic;
    const sqrtMagic = Math.sqrt(magic);
    dLat = (dLat * 180.0) / (((a * (1 - ee)) / (magic * sqrtMagic)) * Math.PI);
    dLng = (dLng * 180.0) / ((a / sqrtMagic) * Math.cos(radLat) * Math.PI);
    return [lat + dLat, lng + dLng];
  }

  function amapMarkerUrl(gcjLat, gcjLng, name) {
    return (
      "https://uri.amap.com/marker?position=" +
      gcjLng.toFixed(6) +
      "," +
      gcjLat.toFixed(6) +
      "&name=" +
      encodeURIComponent(name) +
      "&coordinate=gaode&callnative=1"
    );
  }

  function amapNavUrl(fromGcj, fromName, toGcj, toName, mode) {
    return (
      "https://uri.amap.com/navigation?from=" +
      fromGcj[1].toFixed(6) +
      "," +
      fromGcj[0].toFixed(6) +
      "," +
      encodeURIComponent(fromName) +
      "&to=" +
      toGcj[1].toFixed(6) +
      "," +
      toGcj[0].toFixed(6) +
      "," +
      encodeURIComponent(toName) +
      "&mode=" +
      encodeURIComponent(mode) +
      "&policy=1&src=gzmd2026&coordinate=gaode&callnative=1"
    );
  }

  function intelUrl(wgsLat, wgsLng) {
    return (
      "https://intel.ingress.com/intel?ll=" +
      wgsLat.toFixed(6) +
      "," +
      wgsLng.toFixed(6) +
      "&z=17&pll=" +
      wgsLat.toFixed(6) +
      "," +
      wgsLng.toFixed(6)
    );
  }

  function getOrderedPortals(step) {
    const m = DATA.MISSIONS[step.refId];
    if (!m) return [];
    const order =
      Array.isArray(step.portalOrder) && step.portalOrder.length === m.portals.length
        ? step.portalOrder
        : m.portals.map((_, i) => i);
    return order.map((origIdx, seqIdx) => ({
      portal: m.portals[origIdx],
      origIdx: origIdx,
      seqIdx: seqIdx
    }));
  }

  function getStepEntity(step) {
    if (step.refType === "venue") {
      return DATA.VENUES[step.refId];
    }
    return DATA.MISSIONS[step.refId];
  }

  function getStepAnchorGcj(step, preferEnd) {
    if (step.refType === "venue") {
      return DATA.VENUES[step.refId].gcj;
    }
    const ordered = getOrderedPortals(step);
    const item = preferEnd ? ordered[ordered.length - 1] : ordered[0];
    return item.portal.gcj;
  }

  function getStepAnchorName(step, preferEnd) {
    if (step.refType === "venue") {
      return DATA.VENUES[step.refId].shortName || DATA.VENUES[step.refId].name;
    }
    const m = DATA.MISSIONS[step.refId];
    const ordered = getOrderedPortals(step);
    const item = preferEnd ? ordered[ordered.length - 1] : ordered[0];
    return m.name + " · " + m.id + "." + (item.origIdx + 1) + " " + item.portal.name;
  }

  // --- Persistence ---
  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.checkedPortals === "object") {
        state.checkedPortals = parsed.checkedPortals;
      }
    } catch (e) {
      // Ignore storage errors
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          activeTab: state.activeTab,
          checkedPortals: state.checkedPortals
        })
      );
    } catch (e) {
      // Ignore storage errors
    }
  }

  function isMissionComplete(missionId) {
    const m = DATA.MISSIONS[missionId];
    if (!m) return false;
    for (let i = 0; i < m.portals.length; i++) {
      if (!state.checkedPortals[missionId + "-" + i]) return false;
    }
    return true;
  }

  function getMissionCheckedCount(missionId) {
    const m = DATA.MISSIONS[missionId];
    if (!m) return 0;
    let count = 0;
    for (let i = 0; i < m.portals.length; i++) {
      if (state.checkedPortals[missionId + "-" + i]) count++;
    }
    return count;
  }

  function toggleMissionComplete(missionId) {
    const m = DATA.MISSIONS[missionId];
    if (!m) return;
    const nextVal = !isMissionComplete(missionId);
    for (let i = 0; i < m.portals.length; i++) {
      const k = missionId + "-" + i;
      if (nextVal) {
        state.checkedPortals[k] = true;
      } else {
        delete state.checkedPortals[k];
      }
    }
    saveProgress();
    renderAll(false);
  }

  function togglePortal(missionId, idx) {
    const k = missionId + "-" + idx;
    if (state.checkedPortals[k]) {
      delete state.checkedPortals[k];
    } else {
      state.checkedPortals[k] = true;
    }
    saveProgress();
    renderAll(false);
  }

  // --- Map Setup ---
  function initMap() {
    map = L.map("gz-map", {
      center: [23.129, 113.268],
      zoom: 13,
      zoomControl: true
    });

    L.tileLayer(
      "https://wprd0{s}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&style=7&x={x}&y={y}&z={z}",
      {
        subdomains: ["1", "2", "3", "4"],
        maxZoom: 18,
        attribution: "© 高德地图 AutoNavi (GCJ-02)"
      }
    ).addTo(map);

    L.control.scale({ imperial: false }).addTo(map);

    map.createPane("shopsPane");
    map.getPane("shopsPane").style.zIndex = 380;
    shopsRenderer = L.canvas({ pane: "shopsPane", padding: 0.5 });

    layerShops = L.layerGroup().addTo(map);
    layerTransfers = L.layerGroup().addTo(map);
    layerMissions = L.layerGroup().addTo(map);
    layerIfs = L.layerGroup().addTo(map);
    layerVenues = L.layerGroup().addTo(map);
    layerUserLoc = L.layerGroup().addTo(map);
  }

  function buildIfsPopupHtml(pt, isPortal) {
    const ifs = DATA.IFS;
    const schedHtml = ifs.schedule
      .map((item) => "<div><b>" + escapeHtml(item.time) + "</b> " + escapeHtml(item.text) + "</div>")
      .join("");
    let links =
      '<a class="btn btn-sm" href="' +
      amapMarkerUrl(pt.gcj[0], pt.gcj[1], pt.name) +
      '" target="_blank" rel="noopener">高德点位 ↗</a>';
    if (pt.intelUrl) {
      links +=
        '<a class="btn btn-sm" href="' +
        escapeHtml(pt.intelUrl) +
        '" target="_blank" rel="noopener">Intel ↗</a>';
    }
    links +=
      '<a class="btn btn-sm" href="' +
      escapeHtml(ifs.eventUrl) +
      '" target="_blank" rel="noopener">活动页面 ↗</a>' +
      '<a class="btn btn-sm" href="' +
      escapeHtml(ifs.rsvpUrl) +
      '" target="_blank" rel="noopener">RSVP 报名 ↗</a>' +
      '<a class="btn btn-sm" href="' +
      escapeHtml(ifs.bannerUrl) +
      '" target="_blank" rel="noopener">纪念任务 ↗</a>';

    return (
      '<div class="ifs-popup">' +
      '<div class="ifs-popup-title">' +
      escapeHtml(pt.icon + " " + pt.name) +
      "</div>" +
      "<div><small>🕒 " +
      escapeHtml(ifs.startTime + " · " + ifs.metro) +
      "</small></div>" +
      '<div style="margin-top:4px;">' +
      escapeHtml(pt.note) +
      "</div>" +
      (isPortal
        ? '<div class="ifs-popup-rule">' +
          escapeHtml(ifs.newRule) +
          '<div style="margin-top:4px;">' +
          schedHtml +
          "</div></div>"
        : "") +
      '<div class="ifs-popup-links">' +
      links +
      "</div>" +
      "</div>"
    );
  }

  function renderIfs() {
    if (!map || !layerIfs) return;
    layerIfs.clearLayers();
    ifsMeetMarker = null;

    const ifs = DATA.IFS;
    if (!state.showIfs || !ifs || !ifs.points) return;

    const pts = ifs.points;
    const walkChain = [
      { from: pts.metro, to: pts.checkin, label: "沙园站 → PENTA Coffee" },
      { from: pts.checkin, to: pts.meet, label: "PENTA Coffee → 集合 Po" },
      { from: pts.meet, to: pts.restock, label: "集合 Po → 补仓 Po" }
    ];

    walkChain.forEach((seg) => {
      const dist = haversineMeters(seg.from.gcj, seg.to.gcj);
      L.polyline([seg.from.gcj, seg.to.gcj], {
        color: "#7c3aed",
        weight: 3,
        dashArray: "4 6",
        opacity: 0.9
      })
        .addTo(layerIfs)
        .bindTooltip(escapeHtml("🚶 " + seg.label + "（约 " + dist + "m）"), {
          sticky: true,
          className: "transfer-tooltip"
        });
    });

    const markersSpec = [
      { pt: pts.metro, cls: "is-metro", isPortal: false, anchor: [42, 10] },
      { pt: pts.meet, cls: "", isPortal: true, anchor: [46, 12], saveMeet: true },
      { pt: pts.restock, cls: "is-restock", isPortal: true, anchor: [46, 12] }
    ];
    if (!state.showVenues) {
      markersSpec.push({ pt: pts.checkin, cls: "", isPortal: false, anchor: [48, 12] });
    }

    markersSpec.forEach((spec) => {
      const icon = L.divIcon({
        className: "",
        html:
          '<div class="gz-ifs-marker ' +
          spec.cls +
          '">' +
          escapeHtml(spec.pt.icon + " " + spec.pt.shortName) +
          "</div>",
        iconSize: null,
        iconAnchor: spec.anchor
      });
      const marker = L.marker(spec.pt.gcj, { icon: icon })
        .addTo(layerIfs)
        .bindPopup(() => buildIfsPopupHtml(spec.pt, spec.isPortal));
      if (spec.saveMeet) ifsMeetMarker = marker;
    });
  }

  function focusIfs() {
    if (!map || !DATA.IFS || !DATA.IFS.points) return;
    if (!state.showIfs) {
      state.showIfs = true;
      const chk = document.getElementById("chk-show-ifs");
      if (chk) chk.checked = true;
      renderIfs();
    }
    const pts = Object.values(DATA.IFS.points).map((p) => p.gcj);
    map.fitBounds(L.latLngBounds(pts), { padding: [55, 55], maxZoom: 16 });
    if (ifsMeetMarker) {
      ifsMeetMarker.openPopup();
    }
  }

  const MAIN_SHOP_CATS = new Set(["粤菜", "小吃快餐", "甜品糖水", "面粥粉面", "火锅烧烤", "咖啡"]);

  function buildShopPopupHtml(s) {
    const badges = ['<span class="shop-popup-pill">' + escapeHtml(s.cat) + "</span>"];
    if (s.score) badges.push('<span class="shop-popup-pill">⭐ ' + escapeHtml(s.score) + "</span>");
    if (s.price) badges.push('<span class="shop-popup-pill">' + escapeHtml(s.price) + "</span>");

    let meta = "";
    if (s.addr) meta += "<div>📍 " + escapeHtml(s.addr) + "</div>";
    if (s.hours) meta += "<div>🕒 " + escapeHtml(s.hours) + "</div>";
    if (s.note) meta += "<div>📝 " + escapeHtml(s.note) + "</div>";

    let links =
      '<a class="btn btn-sm" href="' +
      amapMarkerUrl(s.gcj[0], s.gcj[1], s.n) +
      '" target="_blank" rel="noopener">高德导航 ↗</a>';
    if (s.dp) {
      links +=
        '<a class="btn btn-sm" href="' +
        escapeHtml(s.dp) +
        '" target="_blank" rel="noopener">大众点评 ↗</a>';
    }

    return (
      '<div class="shop-popup">' +
      '<div class="shop-popup-title">🍜 ' +
      escapeHtml(s.n) +
      "</div>" +
      '<div class="shop-popup-badges">' +
      badges.join("") +
      "</div>" +
      '<div class="shop-popup-meta">' +
      meta +
      "</div>" +
      '<div class="shop-popup-links">' +
      links +
      "</div>" +
      "</div>"
    );
  }

  function renderShops() {
    if (!map || !layerShops) return;
    layerShops.clearLayers();

    const filterBar = document.getElementById("shop-filter-bar");
    if (filterBar) {
      if (state.showShops) filterBar.removeAttribute("hidden");
      else filterBar.setAttribute("hidden", "");
    }

    if (!state.showShops) return;

    const shops = Array.isArray(window.GZMD_SHOPS) ? window.GZMD_SHOPS : [];
    let visibleCount = 0;

    shops.forEach((s) => {
      if (state.shopCat === "OTHER") {
        if (MAIN_SHOP_CATS.has(s.cat)) return;
      } else if (state.shopCat !== "ALL" && s.cat !== state.shopCat) {
        return;
      }
      if (state.shopHighScoreOnly && (!s.score || Number(s.score) < 4.5)) {
        return;
      }

      visibleCount++;
      const isTop = s.score && Number(s.score) >= 4.6;
      const marker = L.circleMarker(s.gcj, {
        pane: "shopsPane",
        renderer: shopsRenderer,
        radius: isTop ? 5 : 4.2,
        color: "#ffffff",
        weight: 1.2,
        fillColor: isTop ? "#ea580c" : "#f97316",
        fillOpacity: 0.85
      }).addTo(layerShops);

      marker.bindPopup(() => buildShopPopupHtml(s));
    });

    const badge = document.getElementById("shop-count-badge");
    if (badge) {
      badge.textContent = "当前显示 " + visibleCount + " 家";
    }
  }

  function renderMap() {
    if (!map) return;
    layerMissions.clearLayers();
    layerTransfers.clearLayers();
    layerVenues.clearLayers();

    const route = DATA.ROUTES[state.activeTab];
    const boundsPoints = [];
    const seenMissionIds = {};
    const stepsForMap =
      route.steps && route.steps.length > 0 ? route.steps : DATA.ROUTES.night6_owcs.steps;

    // 1. Render missions included in current route (or all 24 in full24_atlas / night6)
    stepsForMap.forEach((step, stepIdx) => {
      if (step.refType === "mission") {
        const m = DATA.MISSIONS[step.refId];
        if (!m) return;
        seenMissionIds[m.id] = true;
        const dimmed = state.nightOnly && !m.nightOk;

        const ordered = getOrderedPortals(step);
        const entryItem = ordered[0];
        const latlngs = ordered.map((x) => x.portal.gcj);
        latlngs.forEach((pt) => boundsPoints.push(pt));

        // Mission polyline
        L.polyline(latlngs, {
          color: m.color,
          weight: dimmed ? 2 : 4,
          opacity: dimmed ? 0.28 : 0.9
        }).addTo(layerMissions);

        // Numbered mission badge at actual entry portal
        const badgeIcon = L.divIcon({
          className: "",
          html:
            '<div class="gz-num-marker" style="width:28px;height:28px;background:' +
            (dimmed ? "#94a3b8" : m.color) +
            ';opacity:' +
            (dimmed ? "0.5" : "1") +
            ';">' +
            escapeHtml(m.id) +
            "</div>",
          iconSize: [28, 28],
          iconAnchor: [14, 14]
        });

        const badgeMarker = L.marker(entryItem.portal.gcj, { icon: badgeIcon }).addTo(layerMissions);
        badgeMarker.bindPopup(
          "<strong>" +
            escapeHtml(m.id + " · " + m.name) +
            "</strong><br/>" +
            "<small>" +
            escapeHtml(m.officialName) +
            "</small><br/>" +
            "<small>入口：" +
            escapeHtml(m.id + "." + (entryItem.origIdx + 1) + " " + entryItem.portal.name) +
            "</small><br/>" +
            "<small>" +
            escapeHtml(m.metro) +
            "</small><br/>" +
            '<a href="' +
            amapMarkerUrl(entryItem.portal.gcj[0], entryItem.portal.gcj[1], m.name + " 入口") +
            '" target="_blank" rel="noopener">高德入口导航 ↗</a>'
        );
        badgeMarker.on("click", () => {
          const cardEl = document.getElementById("card-" + stepIdx);
          if (cardEl) {
            cardEl.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        });

        // Individual portal circles
        if (state.showPortals && !dimmed) {
          ordered.forEach((item) => {
            const p = item.portal;
            const pIdx = item.origIdx;
            const done = !!state.checkedPortals[m.id + "-" + pIdx];
            const circle = L.circleMarker(p.gcj, {
              radius: 5.5,
              color: "#1b3b2b",
              weight: 1.5,
              fillColor: done ? "#16a34a" : m.color,
              fillOpacity: 0.92
            }).addTo(layerMissions);

            circle.bindPopup(
              "<strong>" +
                escapeHtml(m.id + "." + (pIdx + 1) + " " + p.name) +
                "</strong><br/>" +
                "<small>" +
                escapeHtml(m.name + " · 推荐第 " + (item.seqIdx + 1) + "/6 站") +
                "</small><br/>" +
                '<a href="' +
                amapMarkerUrl(p.gcj[0], p.gcj[1], p.name) +
                '" target="_blank" rel="noopener">高德点位 ↗</a> · ' +
                '<a href="' +
                intelUrl(p.wgs[0], p.wgs[1]) +
                '" target="_blank" rel="noopener">Intel ↗</a>'
            );
          });
        }
      }
    });

    // 2. Render inter-step Transit Transfer Polylines (with 3-part Metro Exit connectors)
    if (state.showTransfers) {
      const shownExits = {};
      const VENUE_OVERLAP_EXITS = new Set(["baiyunpark_c", "jiahewanggang", "airportnorth"]);

      for (let i = 0; i < stepsForMap.length - 1; i++) {
        const curr = stepsForMap[i];
        const next = stepsForMap[i + 1];
        const tr = curr.transferToNext;
        if (!tr) continue;

        const fromPt = getStepAnchorGcj(curr, true);
        const toPt = getStepAnchorGcj(next, false);
        boundsPoints.push(fromPt, toPt);

        const mr = tr.metroRoute;
        const exitsMap = DATA.METRO_EXITS || {};

        if (mr && exitsMap[mr.board] && exitsMap[mr.alight] && Array.isArray(mr.segments) && mr.segments.length) {
          const boardEx = exitsMap[mr.board];
          const alightEx = exitsMap[mr.alight];
          const walkInM = haversineMeters(fromPt, boardEx.gcj);
          const walkOutM = haversineMeters(alightEx.gcj, toPt);

          boundsPoints.push(boardEx.gcj, alightEx.gcj);

          // Part 1: Walk from mission exit to nearest boarding metro exit
          if (walkInM > 25) {
            L.polyline([fromPt, boardEx.gcj], {
              color: "#2f6b4f",
              weight: 2.8,
              dashArray: "3 5",
              opacity: 0.9
            })
              .addTo(layerTransfers)
              .bindTooltip(escapeHtml("🚶 步行至 " + boardEx.name + "（约 " + walkInM + "m）"), {
                sticky: true,
                className: "transfer-tooltip"
              });
          }

          // Part 2: Official-color Metro rail segments
          mr.segments.forEach((seg) => {
            const stFrom = exitsMap[seg.from];
            const stTo = exitsMap[seg.to];
            if (!stFrom || !stTo) return;
            boundsPoints.push(stFrom.gcj, stTo.gcj);
            shownExits[stFrom.id] = stFrom;
            shownExits[stTo.id] = stTo;

            const lineColor = getMetroLineColor(seg.line);
            const ml = DATA.METRO_LINES[seg.line];
            const lineLabel = ml ? ml.name : seg.line + "号线";
            L.polyline([stFrom.gcj, stTo.gcj], {
              color: lineColor,
              weight: 5,
              dashArray: "12 5",
              opacity: 0.92
            })
              .addTo(layerTransfers)
              .bindTooltip(
                escapeHtml(
                  "🚇 " + lineLabel + " · " + seg.stops + " 站（" + stFrom.shortName + " → " + stTo.shortName + "）"
                ),
                { sticky: true, className: "transfer-tooltip" }
              );
          });

          // Part 3: Walk from alighting metro exit to next mission entry
          if (walkOutM > 25) {
            L.polyline([alightEx.gcj, toPt], {
              color: "#2f6b4f",
              weight: 2.8,
              dashArray: "3 5",
              opacity: 0.9
            })
              .addTo(layerTransfers)
              .bindTooltip(escapeHtml("🚶 " + alightEx.name + " 步行至下站（约 " + walkOutM + "m）"), {
                sticky: true,
                className: "transfer-tooltip"
              });
          }

          shownExits[boardEx.id] = boardEx;
          shownExits[alightEx.id] = alightEx;
        } else {
          const polyPts = [fromPt];
          if (Array.isArray(tr.waypoints)) {
            tr.waypoints.forEach((wpId) => {
              if (DATA.VENUES[wpId]) {
                polyPts.push(DATA.VENUES[wpId].gcj);
                boundsPoints.push(DATA.VENUES[wpId].gcj);
              }
            });
          }
          polyPts.push(toPt);

          const modeInfo = MODE_META[tr.primaryMode] || MODE_META.walk;
          let lineColor = modeInfo.color;
          if (tr.primaryMode === "metro" && tr.metroLines && tr.metroLines.length > 0) {
            lineColor = getMetroLineColor(tr.metroLines[0]);
          }

          const line = L.polyline(polyPts, {
            color: lineColor,
            weight: tr.primaryMode === "metro" || tr.primaryMode === "taxi" ? 4.5 : 3.5,
            dashArray: modeInfo.dash,
            opacity: 0.88
          }).addTo(layerTransfers);

          const shortBadge =
            modeInfo.label +
            (tr.metroLines && tr.metroLines.length ? " " + tr.metroLines.join("→") + "号线" : "") +
            " · " +
            tr.duration;

          line.bindTooltip(escapeHtml(shortBadge), {
            sticky: true,
            className: "transfer-tooltip"
          });
        }
      }

      // Render deduplicated Metro Exit badge markers
      Object.values(shownExits).forEach((ex) => {
        if (state.showVenues && VENUE_OVERLAP_EXITS.has(ex.id)) return;
        const lineNames = (ex.lines || [])
          .map((ln) => (DATA.METRO_LINES[ln] ? DATA.METRO_LINES[ln].name : ln))
          .join(" / ");
        const exitIcon = L.divIcon({
          className: "",
          html:
            '<div class="gz-metro-exit-marker' +
            (ex.isTransfer ? " is-transfer" : "") +
            '">🚇 ' +
            escapeHtml(ex.shortName) +
            "</div>",
          iconSize: null,
          iconAnchor: [38, 10]
        });
        L.marker(ex.gcj, { icon: exitIcon })
          .addTo(layerTransfers)
          .bindPopup(
            "<strong>🚇 " +
              escapeHtml(ex.name) +
              "</strong><br/>" +
              "<small>线路：" +
              escapeHtml(lineNames) +
              "</small><br/>" +
              '<a href="' +
              amapMarkerUrl(ex.gcj[0], ex.gcj[1], "地铁" + ex.name) +
              '" target="_blank" rel="noopener">高德步行到此地铁口 ↗</a>'
          );
      });
    }

    // 3. Render Key Venues (airports, gymnasium, hotel hub, PENTA coffee, etc.)
    if (state.showVenues) {
      Object.values(DATA.VENUES).forEach((v) => {
        const icon = L.divIcon({
          className: "",
          html:
            '<div class="gz-venue-marker">' +
            escapeHtml(v.icon + " " + v.shortName) +
            "</div>",
          iconSize: null,
          iconAnchor: [48, 12]
        });
        const marker = L.marker(v.gcj, { icon: icon }).addTo(layerVenues);
        marker.bindPopup(
          "<strong>" +
            escapeHtml(v.icon + " " + v.name) +
            "</strong><br/>" +
            "<small>" +
            escapeHtml(v.metro) +
            "</small><br/>" +
            "<p style='margin:4px 0;font-size:12px;'>" +
            escapeHtml(v.note) +
            "</p>" +
            '<a href="' +
            amapMarkerUrl(v.gcj[0], v.gcj[1], v.name) +
            '" target="_blank" rel="noopener">高德打开定位 ↗</a>'
        );
      });
    }

    if (boundsPoints.length > 0) {
      activeRouteBounds = L.latLngBounds(boundsPoints);
    }
  }

  function fitActiveRoute(onlyCityCore) {
    if (!map) return;
    if (onlyCityCore) {
      map.fitBounds(
        L.latLngBounds([
          [23.105, 113.235],
          [23.195, 113.33]
        ]),
        { padding: [26, 26] }
      );
      return;
    }
    if (activeRouteBounds && activeRouteBounds.isValid()) {
      map.fitBounds(activeRouteBounds, { padding: [32, 32] });
    }
  }

  function focusGymToAirport() {
    if (!map) return;
    const gym = DATA.VENUES.owcs_gym.gcj;
    const t2 = DATA.VENUES.airport_t2.gcj;
    const t3 = DATA.VENUES.airport_t3.gcj;
    map.fitBounds(L.latLngBounds([gym, t2, t3]), { padding: [45, 45] });
  }

  // --- UI Rendering ---
  function renderTabs() {
    const tabsEl = document.getElementById("tabs-bar");
    tabsEl.innerHTML = Object.values(DATA.ROUTES)
      .map((r) => {
        const active = r.id === state.activeTab ? " active" : "";
        return (
          '<button class="tab-btn' +
          active +
          '" data-tab="' +
          escapeHtml(r.id) +
          '">' +
          escapeHtml(r.tabLabel) +
          "</button>"
        );
      })
      .join("");

    tabsEl.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeTab = btn.getAttribute("data-tab");
        saveProgress();
        renderAll(true);
      });
    });
  }

  function renderProgress() {
    const route = DATA.ROUTES[state.activeTab];
    const missionIds =
      route.steps && route.steps.length > 0
        ? route.steps.filter((s) => s.refType === "mission").map((s) => s.refId)
        : DATA.ROUTES.night6_owcs.steps.filter((s) => s.refType === "mission").map((s) => s.refId);

    let doneMissionsInRoute = 0;
    let donePortalsInRoute = 0;
    let totalPortalsInRoute = 0;

    missionIds.forEach((id) => {
      const m = DATA.MISSIONS[id];
      totalPortalsInRoute += m.portals.length;
      const c = getMissionCheckedCount(id);
      donePortalsInRoute += c;
      if (c === m.portals.length) doneMissionsInRoute++;
    });

    let globalDoneMissions = 0;
    Object.keys(DATA.MISSIONS).forEach((id) => {
      if (isMissionComplete(id)) globalDoneMissions++;
    });

    const pct = totalPortalsInRoute ? Math.round((donePortalsInRoute / totalPortalsInRoute) * 100) : 0;
    document.getElementById("progress-text").textContent =
      "当前视图进度：" +
      doneMissionsInRoute +
      " / " +
      missionIds.length +
      " 任务 · " +
      donePortalsInRoute +
      " / " +
      totalPortalsInRoute +
      " Portal";

    const medalEl = document.getElementById("global-medal-status");
    if (globalDoneMissions >= 6) {
      medalEl.textContent = "🎉 已达成 6 任务 MD 奖牌条件！（全城总计完成 " + globalDoneMissions + "/24）";
    } else {
      medalEl.textContent =
        "🏅 距离 MD 奖牌还差 " +
        (6 - globalDoneMissions) +
        " 个任务（全城总计完成 " +
        globalDoneMissions +
        "/24）";
    }

    document.getElementById("progress-fill").style.width = pct + "%";
  }

  function renderSummary() {
    const route = DATA.ROUTES[state.activeTab];
    const panel = document.getElementById("summary-panel");
    const nightWrap = document.getElementById("wrap-night-filter");
    nightWrap.style.display = state.activeTab === "full24_atlas" ? "inline-flex" : "none";

    let seqHtml = "";
    if (route.steps && route.steps.length > 0) {
      seqHtml =
        '<div class="seq-strip">' +
        route.steps
          .map((step, idx) => {
            const entity = getStepEntity(step);
            const isVenue = step.refType === "venue";
            const isClosed = !isVenue && !entity.nightOk;
            const cls =
              "seq-chip" +
              (isVenue ? " is-venue" : "") +
              (isClosed ? " is-night-closed" : "") +
              (step.nightBatch ? " is-night-batch" : "");
            const label = isVenue ? entity.icon + " " + entity.shortName : entity.id + " " + entity.name;
            return (
              '<button class="' +
              cls +
              '" data-scroll-step="' +
              idx +
              '">' +
              escapeHtml(label) +
              "</button>"
            );
          })
          .join('<span class="seq-arrow">→</span>') +
        "</div>";
    }

    panel.innerHTML =
      '<h3 class="summary-title">' +
      escapeHtml(route.shortTitle) +
      "</h3>" +
      '<p class="summary-desc">' +
      escapeHtml(route.description) +
      "</p>" +
      '<div class="summary-grid">' +
      '<div class="summary-cell"><div class="label">⏱️ 预计耗时</div><div class="val">' +
      escapeHtml(route.summary.duration) +
      "</div></div>" +
      '<div class="summary-cell"><div class="label">📏 行程距离</div><div class="val">' +
      escapeHtml(route.summary.distance) +
      "</div></div>" +
      '<div class="summary-cell"><div class="label">🚇 交通组合</div><div class="val">' +
      escapeHtml(route.summary.transitMix) +
      "</div></div>" +
      '<div class="summary-cell"><div class="label">🏨 住宿与策略</div><div class="val">' +
      escapeHtml(route.summary.hotelTip) +
      "</div></div>" +
      "</div>" +
      seqHtml;

    panel.querySelectorAll("[data-scroll-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = btn.getAttribute("data-scroll-step");
        const el = document.getElementById("card-" + idx);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });
  }

  function renderTransferCard(currStep, nextStep, idx) {
    const tr = currStep.transferToNext;
    if (!tr) return "";

    const fromGcj = getStepAnchorGcj(currStep, true);
    const fromName = getStepAnchorName(currStep, true);
    const toGcj = getStepAnchorGcj(nextStep, false);
    const toName = getStepAnchorName(nextStep, false);

    const modeMeta = MODE_META[tr.primaryMode] || MODE_META.walk;
    const badgesHtml = (tr.modeBadges || [tr.primaryMode])
      .map((b) => {
        const info = MODE_META[b] || MODE_META.walk;
        return '<span class="mode-pill ' + escapeHtml(b) + '">' + escapeHtml(info.label) + "</span>";
      })
      .join("");

    const linesHtml = (tr.metroLines || [])
      .map((ln) => {
        const ml = DATA.METRO_LINES[ln];
        if (!ml) return "";
        return (
          '<span class="metro-pill" style="background:' +
          ml.color +
          ";color:" +
          ml.textColor +
          ';">' +
          escapeHtml(ml.name) +
          "</span>"
        );
      })
      .join("");

    const navModes = tr.navModes && tr.navModes.length ? tr.navModes : ["walk"];
    const navHtml = navModes
      .map((mode) => {
        return (
          '<a class="btn btn-sm" href="' +
          amapNavUrl(fromGcj, fromName, toGcj, toName, mode) +
          '" target="_blank" rel="noopener">' +
          escapeHtml(NAV_BUTTON_LABEL[mode] || "高德导航 ↗") +
          "</a>"
        );
      })
      .join("");

    let metroChainHtml = "";
    const exitsMap = DATA.METRO_EXITS || {};
    if (tr.metroRoute && exitsMap[tr.metroRoute.board] && exitsMap[tr.metroRoute.alight]) {
      const mr = tr.metroRoute;
      const boardEx = exitsMap[mr.board];
      const alightEx = exitsMap[mr.alight];
      const walkInM = haversineMeters(fromGcj, boardEx.gcj);
      const walkOutM = haversineMeters(alightEx.gcj, toGcj);

      const segParts = mr.segments.map((seg, sIdx) => {
        const ml = DATA.METRO_LINES[seg.line];
        const bg = ml ? ml.color : "#00629B";
        const fg = ml ? ml.textColor : "#FFFFFF";
        const lineName = ml ? ml.name : seg.line + "号线";
        const segBadge =
          '<span class="metro-seg-pill" style="background:' +
          bg +
          ";color:" +
          fg +
          ';">' +
          escapeHtml(lineName + " " + seg.stops + "站") +
          "</span>";
        if (sIdx < mr.segments.length - 1 && exitsMap[seg.to]) {
          const xfer = exitsMap[seg.to];
          return (
            segBadge +
            ' <span class="metro-chain-arrow">→</span> <span class="metro-xfer-tag">🔁 ' +
            escapeHtml(xfer.shortName) +
            "</span>"
          );
        }
        return segBadge;
      });

      const walkInText = mr.walkInLabel ? mr.walkInLabel : "🚶 约" + walkInM + "m";

      metroChainHtml =
        '<div class="metro-chain-strip">' +
        '<span class="metro-walk-tag">' +
        escapeHtml(walkInText) +
        "</span>" +
        '<span class="metro-chain-arrow">→</span>' +
        '<a class="metro-exit-link" href="' +
        amapMarkerUrl(boardEx.gcj[0], boardEx.gcj[1], "地铁" + boardEx.name) +
        '" target="_blank" rel="noopener">🚇 ' +
        escapeHtml(boardEx.name) +
        " ↗</a>" +
        '<span class="metro-chain-arrow">→</span>' +
        segParts.join(' <span class="metro-chain-arrow">→</span> ') +
        '<span class="metro-chain-arrow">→</span>' +
        '<a class="metro-exit-link" href="' +
        amapMarkerUrl(alightEx.gcj[0], alightEx.gcj[1], "地铁" + alightEx.name) +
        '" target="_blank" rel="noopener">🚇 ' +
        escapeHtml(alightEx.name) +
        " ↗</a>" +
        '<span class="metro-chain-arrow">→</span>' +
        '<span class="metro-walk-tag">🚶 约' +
        walkOutM +
        "m</span>" +
        "</div>";
    }

    return (
      '<div class="transfer-wrapper">' +
      '<div class="transfer-card mode-' +
      escapeHtml(tr.primaryMode) +
      '">' +
      '<div class="transfer-top">' +
      '<div class="transfer-badges">' +
      badgesHtml +
      linesHtml +
      "</div>" +
      '<div class="transfer-stats">' +
      escapeHtml(tr.distance + " · " + tr.duration + " · " + tr.cost) +
      "</div>" +
      "</div>" +
      '<div class="transfer-title">' +
      escapeHtml(tr.title) +
      "</div>" +
      metroChainHtml +
      '<p class="transfer-detail">' +
      escapeHtml(tr.detail) +
      "</p>" +
      (tr.altOption
        ? '<div class="transfer-alt">💡 <strong>备选方案：</strong>' + escapeHtml(tr.altOption) + "</div>"
        : "") +
      (tr.warning ? '<div class="transfer-warn">' + escapeHtml(tr.warning) + "</div>" : "") +
      '<div class="transfer-nav-links">' +
      navHtml +
      '<button class="btn btn-sm" data-focus-transfer="' +
      idx +
      '">📍 地图定位本段</button>' +
      "</div>" +
      "</div>" +
      "</div>"
    );
  }

  function renderVenueCard(step, idx) {
    const v = DATA.VENUES[step.refId];
    const expanded = !!state.expandedCards["step-" + idx];

    return (
      '<article class="step-card venue-card" id="card-' +
      idx +
      '">' +
      '<div class="step-header" data-toggle-step="' +
      idx +
      '">' +
      '<div class="step-title-wrap">' +
      '<div class="step-num" style="background:#1e4b6e;">' +
      escapeHtml(v.icon) +
      "</div>" +
      "<div>" +
      '<div class="step-main-title">' +
      escapeHtml(v.name) +
      "</div>" +
      '<div class="step-sub">' +
      escapeHtml(step.timeWindow + " · " + step.actionHint) +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="step-right">' +
      '<span class="tag tag-time">' +
      escapeHtml(v.badge) +
      "</span>" +
      '<button class="btn btn-sm" data-focus-venue="' +
      escapeHtml(v.id) +
      '" type="button">📍 地图</button>' +
      "</div>" +
      "</div>" +
      '<div class="step-body"' +
      (expanded ? "" : " hidden") +
      ">" +
      '<div class="step-meta-grid">' +
      '<div class="meta-box"><strong>📍 地址：</strong>' +
      escapeHtml(v.address) +
      "</div>" +
      '<div class="meta-box"><strong>🚇 轨道接驳：</strong>' +
      escapeHtml(v.metro) +
      "</div>" +
      "</div>" +
      '<div class="meta-box warn"><strong>📌 实战提醒：</strong>' +
      escapeHtml(v.note) +
      "</div>" +
      '<div class="step-actions">' +
      '<a class="btn btn-sm" href="' +
      amapMarkerUrl(v.gcj[0], v.gcj[1], v.name) +
      '" target="_blank" rel="noopener">高德打开点位 ↗</a>' +
      "</div>" +
      "</div>" +
      "</article>"
    );
  }

  function renderMissionCard(step, idx) {
    const m = DATA.MISSIONS[step.refId];
    const doneCount = getMissionCheckedCount(m.id);
    const complete = doneCount === m.portals.length;
    const expanded = !!state.expandedCards["step-" + idx];
    const dimmed = state.activeTab === "full24_atlas" && state.nightOnly && !m.nightOk;

    const tagsHtml = m.tags
      .map((t) => {
        const cls = t.includes("⚠️") || t.includes("禁") ? "tag tag-danger" : "tag";
        return '<span class="' + cls + '">' + escapeHtml(t) + "</span>";
      })
      .join("");

    const ordered = getOrderedPortals(step);
    const entryItem = ordered[0];
    const exitItem = ordered[ordered.length - 1];
    const orderSummary = ordered.map((x) => m.id + "." + (x.origIdx + 1)).join(" → ");

    const portalsHtml = ordered
      .map((item) => {
        const p = item.portal;
        const pIdx = item.origIdx;
        const checked = !!state.checkedPortals[m.id + "-" + pIdx];
        const endBadge =
          item.seqIdx === 0
            ? '<span class="portal-end-tag entry">入口</span>'
            : item.seqIdx === ordered.length - 1
            ? '<span class="portal-end-tag exit">出口</span>'
            : "";
        return (
          '<li class="portal-item' +
          (checked ? " checked" : "") +
          '">' +
          '<label class="portal-label">' +
          '<input type="checkbox" data-portal-mid="' +
          escapeHtml(m.id) +
          '" data-portal-idx="' +
          pIdx +
          '"' +
          (checked ? " checked" : "") +
          " />" +
          '<span class="portal-name" title="' +
          escapeHtml(p.name) +
          '">' +
          escapeHtml(m.id + "." + (pIdx + 1) + " " + p.name) +
          "</span>" +
          endBadge +
          "</label>" +
          '<div class="portal-links">' +
          '<a class="btn btn-sm" href="' +
          amapMarkerUrl(p.gcj[0], p.gcj[1], p.name) +
          '" target="_blank" rel="noopener">高德 ↗</a>' +
          '<a class="btn btn-sm" href="' +
          intelUrl(p.wgs[0], p.wgs[1]) +
          '" target="_blank" rel="noopener">Intel ↗</a>' +
          "</div>" +
          "</li>"
        );
      })
      .join("");

    return (
      '<article class="step-card' +
      (complete ? " is-completed" : "") +
      (dimmed ? " is-dimmed" : "") +
      '" id="card-' +
      idx +
      '">' +
      '<div class="step-header" data-toggle-step="' +
      idx +
      '">' +
      '<div class="step-title-wrap">' +
      '<div class="step-num" style="background:' +
      m.color +
      ';">' +
      escapeHtml(m.id) +
      "</div>" +
      "<div>" +
      '<div class="step-main-title">' +
      escapeHtml(m.name) +
      ' <small style="font-weight:600;color:#4b6557;">(' +
      escapeHtml(m.officialName) +
      ")</small></div>" +
      '<div class="step-sub">' +
      escapeHtml(step.timeWindow + " · " + step.actionHint + " · 约 " + m.estMins + " 分钟") +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="step-right">' +
      (step.nightBatch ? '<span class="tag tag-night-batch">🌙 00:00 开牌留存</span>' : "") +
      (m.nightOk
        ? '<span class="tag tag-ok">🌙 24h可夜刷</span>'
        : '<span class="tag tag-danger">⛔ 夜间关闭</span>') +
      '<span class="portal-counter">' +
      doneCount +
      "/" +
      m.portals.length +
      " Portal</span>" +
      '<button class="btn btn-sm" data-focus-mission="' +
      escapeHtml(m.id) +
      '" type="button">📍 地图</button>' +
      "</div>" +
      "</div>" +
      '<div class="step-body"' +
      (expanded ? "" : " hidden") +
      ">" +
      '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;">' +
      '<span class="tag">' +
      escapeHtml(m.category + " · " + m.district) +
      "</span>" +
      tagsHtml +
      "</div>" +
      '<div class="step-meta-grid">' +
      '<div class="meta-box"><strong>🚇 地铁与地址：</strong>' +
      escapeHtml(m.address + " ｜ " + m.metro) +
      "</div>" +
      '<div class="meta-box ' +
      (m.nightOk ? "warn" : "danger") +
      '"><strong>🕒 开放与夜刷：</strong>' +
      escapeHtml(m.hours) +
      "</div>" +
      '<div class="meta-box"><strong>🚲 骑行提示：</strong>' +
      escapeHtml(m.bikeNote) +
      "</div>" +
      '<div class="meta-box"><strong>🧭 推荐刷点顺序：</strong>' +
      escapeHtml(
        orderSummary +
          "（入口 " +
          entryItem.portal.name +
          " → 出口 " +
          exitItem.portal.name +
          "；MD 任务均为任意顺序，按此走零绕行）"
      ) +
      "</div>" +
      "</div>" +
      '<div class="step-actions">' +
      '<a class="btn btn-sm" href="' +
      amapMarkerUrl(entryItem.portal.gcj[0], entryItem.portal.gcj[1], m.name + " 入口") +
      '" target="_blank" rel="noopener">高德入口定位 ↗</a>' +
      '<a class="btn btn-sm" href="' +
      intelUrl(entryItem.portal.wgs[0], entryItem.portal.wgs[1]) +
      '" target="_blank" rel="noopener">Intel 入口 ↗</a>' +
      '<button class="btn btn-sm btn-primary" data-complete-mission="' +
      escapeHtml(m.id) +
      '" type="button">' +
      (complete ? "↩ 撤销整项完成" : "✓ 标记整项完成") +
      "</button>" +
      "</div>" +
      '<ul class="portal-list">' +
      portalsHtml +
      "</ul>" +
      "</div>" +
      "</article>"
    );
  }

  function renderTimelineView(route) {
    const blocks = route.timeline
      .map((day) => {
        const itemsHtml = day.items
          .map(
            (it) =>
              '<li><span class="timeline-time">' +
              escapeHtml(it.time) +
              "</span><span>" +
              escapeHtml(it.text) +
              "</span></li>"
          )
          .join("");
        return (
          '<section class="timeline-card">' +
          '<div class="timeline-head">' +
          '<div><div class="timeline-phase">' +
          escapeHtml(day.phase) +
          '</div><h3 style="margin:2px 0 0;font-size:16px;">' +
          escapeHtml(day.title) +
          "</h3></div>" +
          '<span class="tag tag-time">' +
          escapeHtml(day.badge) +
          "</span>" +
          "</div>" +
          '<ul class="timeline-list">' +
          itemsHtml +
          "</ul>" +
          "</section>"
        );
      })
      .join("");

    const pitfallsHtml = route.pitfalls
      .map((pf) => {
        return (
          '<div class="pitfall-card ' +
          escapeHtml(pf.level) +
          '">' +
          "<h4>" +
          escapeHtml(pf.icon + " " + pf.title) +
          "</h4>" +
          "<p style='margin:0;'>" +
          escapeHtml(pf.body) +
          "</p>" +
          "</div>"
        );
      })
      .join("");

    return (
      '<div class="timeline-grid">' +
      blocks +
      "</div>" +
      '<h3 class="pitfalls-title">🚧 2026 广州出行 5 大关键避坑清单</h3>' +
      '<div class="pitfalls-grid">' +
      pitfallsHtml +
      "</div>"
    );
  }

  function renderContent() {
    const container = document.getElementById("route-content");
    const toolbar = document.getElementById("checklist-toolbar");
    const route = DATA.ROUTES[state.activeTab];

    if (route.id === "weekend_timeline") {
      toolbar.style.display = "none";
      container.innerHTML = renderTimelineView(route);
      return;
    }

    toolbar.style.display = "flex";
    const steps = route.steps;
    let html = '<div class="route-flow">';
    let nightDividerShown = false;

    for (let i = 0; i < steps.length; i++) {
      const step = steps[i];
      if (step.nightBatch && !nightDividerShown) {
        nightDividerShown = true;
        html +=
          '<div class="night-cutoff-divider">' +
          "🌙 <strong>周日 00:00 零点夜刷开牌区</strong> · 最后 6 个任务全部 24h 室外可刷，纯步行/单车零地铁（任务间合计仅 1.1 km，约 1.5–2 小时直接开 MD 牌子！）" +
          "</div>";
      }
      html += step.refType === "venue" ? renderVenueCard(step, i) : renderMissionCard(step, i);
      if (i < steps.length - 1 && step.transferToNext) {
        html += renderTransferCard(step, steps[i + 1], i);
      }
    }

    html += "</div>";
    container.innerHTML = html;

    // Bind events inside route-content
    container.querySelectorAll("[data-toggle-step]").forEach((hdr) => {
      hdr.addEventListener("click", (e) => {
        if (e.target.closest("button, a, input, label")) return;
        const idx = hdr.getAttribute("data-toggle-step");
        const key = "step-" + idx;
        state.expandedCards[key] = !state.expandedCards[key];
        const body = document.querySelector("#card-" + idx + " .step-body");
        if (body) {
          if (state.expandedCards[key]) body.removeAttribute("hidden");
          else body.setAttribute("hidden", "");
        }
      });
    });

    container.querySelectorAll("[data-focus-mission]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const mid = btn.getAttribute("data-focus-mission");
        const m = DATA.MISSIONS[mid];
        if (!m || !map) return;
        map.fitBounds(L.latLngBounds(m.portals.map((p) => p.gcj)), { padding: [55, 55], maxZoom: 17 });
        document.getElementById("map-panel").scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    });

    container.querySelectorAll("[data-focus-venue]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const vid = btn.getAttribute("data-focus-venue");
        const v = DATA.VENUES[vid];
        if (!v || !map) return;
        map.setView(v.gcj, 15);
        document.getElementById("map-panel").scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    });

    container.querySelectorAll("[data-focus-transfer]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-focus-transfer"));
        const curr = steps[idx];
        const next = steps[idx + 1];
        if (!curr || !next || !map) return;
        const pts = [getStepAnchorGcj(curr, true), getStepAnchorGcj(next, false)];
        if (curr.transferToNext && Array.isArray(curr.transferToNext.waypoints)) {
          curr.transferToNext.waypoints.forEach((wp) => {
            if (DATA.VENUES[wp]) pts.push(DATA.VENUES[wp].gcj);
          });
        }
        if (curr.transferToNext && curr.transferToNext.metroRoute) {
          const mr = curr.transferToNext.metroRoute;
          const exitsMap = DATA.METRO_EXITS || {};
          if (exitsMap[mr.board]) pts.push(exitsMap[mr.board].gcj);
          if (exitsMap[mr.alight]) pts.push(exitsMap[mr.alight].gcj);
          if (Array.isArray(mr.segments)) {
            mr.segments.forEach((seg) => {
              if (exitsMap[seg.from]) pts.push(exitsMap[seg.from].gcj);
              if (exitsMap[seg.to]) pts.push(exitsMap[seg.to].gcj);
            });
          }
        }
        map.fitBounds(L.latLngBounds(pts), { padding: [50, 50], maxZoom: 16 });
        document.getElementById("map-panel").scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    });

    container.querySelectorAll("[data-complete-mission]").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleMissionComplete(btn.getAttribute("data-complete-mission"));
      });
    });

    container.querySelectorAll("[data-portal-mid]").forEach((chk) => {
      chk.addEventListener("change", () => {
        const mid = chk.getAttribute("data-portal-mid");
        const pIdx = Number(chk.getAttribute("data-portal-idx"));
        togglePortal(mid, pIdx);
      });
    });
  }

  function renderAll(refitMap) {
    renderTabs();
    renderProgress();
    renderSummary();
    renderContent();
    renderMap();
    if (refitMap) {
      if (state.activeTab === "night6_owcs" || state.activeTab === "combo12_owcs") {
        fitActiveRoute(true);
      } else {
        fitActiveRoute(false);
      }
    }
  }

  // --- Global Toolbar & Control Wiring ---
  function wireControls() {
    document.getElementById("chk-show-portals").addEventListener("change", (e) => {
      state.showPortals = e.target.checked;
      renderMap();
    });
    document.getElementById("chk-show-transfers").addEventListener("change", (e) => {
      state.showTransfers = e.target.checked;
      renderMap();
    });
    document.getElementById("chk-show-venues").addEventListener("change", (e) => {
      state.showVenues = e.target.checked;
      renderMap();
      renderIfs();
    });
    document.getElementById("chk-show-shops").addEventListener("change", (e) => {
      state.showShops = e.target.checked;
      renderShops();
    });
    document.getElementById("chk-show-ifs").addEventListener("change", (e) => {
      state.showIfs = e.target.checked;
      renderIfs();
    });
    document.querySelectorAll(".shop-cat-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.shopCat = btn.getAttribute("data-shop-cat");
        document.querySelectorAll(".shop-cat-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderShops();
      });
    });
    document.getElementById("chk-shop-highscore").addEventListener("change", (e) => {
      state.shopHighScoreOnly = e.target.checked;
      renderShops();
    });
    document.getElementById("chk-night-only").addEventListener("change", (e) => {
      state.nightOnly = e.target.checked;
      renderAll(false);
    });

    document.getElementById("btn-fit-route").addEventListener("click", () => fitActiveRoute(false));
    document.getElementById("btn-focus-ifs").addEventListener("click", () => {
      focusIfs();
      document.getElementById("map-panel").scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
    document.getElementById("btn-focus-gym-airport").addEventListener("click", () => {
      focusGymToAirport();
      document.getElementById("map-panel").scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
    document.getElementById("btn-jump-timeline").addEventListener("click", () => {
      state.activeTab = "weekend_timeline";
      saveProgress();
      renderAll(true);
    });

    document.getElementById("btn-locate").addEventListener("click", () => {
      if (!navigator.geolocation) {
        alert("当前浏览器不支持定位功能");
        return;
      }
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const gcj = wgs84ToGcj02(pos.coords.latitude, pos.coords.longitude);
          layerUserLoc.clearLayers();
          L.circleMarker(gcj, {
            radius: 8,
            color: "#ffffff",
            weight: 2.5,
            fillColor: "#2563eb",
            fillOpacity: 1
          })
            .addTo(layerUserLoc)
            .bindPopup("📍 我的当前位置（已纠偏至高德坐标）")
            .openPopup();
          map.setView(gcj, 15);
        },
        () => {
          alert("无法获取位置权限，请检查定位权限设置。");
        },
        { enableHighAccuracy: true, timeout: 8000 }
      );
    });

    document.getElementById("btn-expand-all").addEventListener("click", () => {
      const route = DATA.ROUTES[state.activeTab];
      if (!route.steps) return;
      route.steps.forEach((_, idx) => {
        state.expandedCards["step-" + idx] = true;
      });
      renderContent();
    });

    document.getElementById("btn-collapse-all").addEventListener("click", () => {
      state.expandedCards = {};
      renderContent();
    });

    document.getElementById("btn-print").addEventListener("click", () => window.print());

    document.getElementById("btn-reset-progress").addEventListener("click", () => {
      if (!confirm("确定要清空已勾选的 Portal 和任务完成记录吗？")) return;
      state.checkedPortals = {};
      saveProgress();
      renderAll(false);
    });
  }

  // --- Bootstrap ---
  document.addEventListener("DOMContentLoaded", () => {
    loadProgress();
    // Expand first mission by default for immediate discoverability
    state.expandedCards["step-0"] = true;
    initMap();
    wireControls();
    renderShops();
    renderIfs();
    renderAll(true);
  });
})();
