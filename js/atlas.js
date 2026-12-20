"use strict";

const ATLAS_WIDTH = 1300;
const ATLAS_HEIGHT = 650;
const SVG_NAMESPACE = "http://www.w3.org/2000/svg";

function atlasSvg(tag, attributes = {}) {
  const node = document.createElementNS(SVG_NAMESPACE, tag);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
  return node;
}

function atlasProject({ lon, lat }) {
  return { x: (lon + 12) * 10, y: (70 - lat) * 13 };
}

function atlasButton(label, className = "button secondary") {
  const button = element("button", className, label);
  button.type = "button";
  return button;
}

async function atlasLayer(url) {
  const response = await fetch(url);
  if (!response.ok) throw Error("Atlas katmanı yüklenemedi.");
  const svg = new DOMParser().parseFromString(await response.text(), "image/svg+xml").documentElement;
  if (svg.localName !== "svg" || svg.getAttribute("viewBox") !== `0 0 ${ATLAS_WIDTH} ${ATLAS_HEIGHT}`) {
    throw Error("Atlas katmanının projeksiyon boyutları uyuşmuyor.");
  }
  return svg;
}

function atlasReliefFilter(id, colors) {
  const filter = atlasSvg("filter", { id, "color-interpolation-filters": "sRGB" });
  const transfer = atlasSvg("feComponentTransfer");
  for (const [index, channel] of [..."RGB"].entries()) {
    const values = colors.map(color => parseInt(color.slice(index * 2, index * 2 + 2), 16) / 255);
    transfer.append(atlasSvg("feFunc" + channel, { type: "table", tableValues: values.join(" ") }));
  }
  filter.append(transfer);
  return filter;
}

loadCollection("atlas", "atlas", async (records, list) => {
  const [geography, states, areas, baseMap, waterways] = await Promise.all([
    fetchCollection("atlas-etiketler"),
    fetchCollection("devletler"),
    fetchCollection("atlas-alanlar"),
    atlasLayer("img/atlas-avrasya.svg"),
    atlasLayer("img/atlas-nehirler.svg")
  ]);
  const frame = element("div", "atlas-viewport");
  const map = atlasSvg("svg", {
    class: "atlas-map", role: "group", tabindex: "0",
    preserveAspectRatio: "xMidYMid meet",
    "aria-label": "Avrasya haritası", "aria-describedby": "atlas-instructions"
  });
  const terrain = atlasSvg("g", {
    class: "atlas-terrain", "aria-hidden": "true", "pointer-events": "none", "clip-path": "url(#atlas-frame-clip)"
  });
  terrain.append(...baseMap.querySelectorAll("svg > :is(rect,g,path)"));
  const land = [...terrain.querySelectorAll(".atlas-land path")];
  const lakes = [...terrain.querySelectorAll(".atlas-lakes path")];
  const coast = terrain.querySelector(".atlas-land");
  coast.id = "atlas-coast";
  const clip = atlasSvg("clipPath", { id: "atlas-land-clip" });
  for (const path of land) clip.append(atlasSvg("path", { d: path.getAttribute("d"), "clip-rule": "evenodd" }));
  const defs = atlasSvg("defs");
  const extent = atlasSvg("clipPath", { id: "atlas-frame-clip" });
  extent.append(atlasSvg("rect", { width: ATLAS_WIDTH, height: ATLAS_HEIGHT }));
  defs.append(clip, extent,
    atlasReliefFilter("atlas-relief-dark", ["191e20","292f30","3b4442","646e65","a19c8a"]),
    atlasReliefFilter("atlas-relief-light", ["766552","9b876c","bead90","e3d7bc","f6efdd"]));
  const relief = atlasSvg("image", {
    class: "atlas-relief", href: "img/atlas-arazi.jpg", width: ATLAS_WIDTH, height: ATLAS_HEIGHT,
    preserveAspectRatio: "none", "clip-path": "url(#atlas-land-clip)"
  });
  const rivers = waterways.querySelector("g");
  rivers.setAttribute("class", "atlas-rivers");
  const historyArea = atlasSvg("path", { class: "atlas-history-area", "clip-path": "url(#atlas-land-clip)" });
  const lakeLayer = terrain.querySelector(".atlas-lakes");
  coast.after(relief, historyArea);
  lakeLayer.after(rivers);
  const mapLabels = atlasSvg("g", { "aria-hidden": "true", "pointer-events": "none" });
  const geographicLabels = geography.map(place => {
    const label = atlasSvg("text", {
      class: "atlas-geographic-label atlas-" + place.kind + "-label", "data-place": place.id,
      "text-anchor": "middle", "dominant-baseline": "central"
    });
    label.textContent = place.name;
    mapLabels.append(label);
    return { ...place, ...atlasProject(place), label };
  });
  const markers = atlasSvg("g");
  const labels = atlasSvg("g", { "aria-hidden": "true", "pointer-events": "none" });
  map.append(defs, terrain, mapLabels, labels, markers);
  const controls = element("div", "atlas-map-buttons");
  controls.setAttribute("role", "group");
  controls.setAttribute("aria-label", "Harita görünümü");
  const zoomIn = atlasButton("+");
  zoomIn.setAttribute("aria-label", "Yakınlaştır");
  const zoomOut = atlasButton("−");
  zoomOut.setAttribute("aria-label", "Uzaklaştır");
  const reset = atlasButton("Başa dön");
  reset.setAttribute("aria-label", "Dönemin başlangıç görünümüne dön");
  const zoomLabel = element("output", "atlas-zoom");
  const touchPan = atlasButton("Dokunarak sürükle", "button secondary atlas-touch-pan");
  touchPan.setAttribute("aria-pressed", "false");
  touchPan.addEventListener("click", () => {
    const enabled = map.classList.toggle("atlas-touch-enabled");
    touchPan.setAttribute("aria-pressed", String(enabled));
  });
  const boundaries = atlasButton("Modern sınırlar", "button secondary atlas-boundaries");
  boundaries.setAttribute("aria-pressed","false");
  boundaries.addEventListener("click", () => {
    boundaries.setAttribute("aria-pressed",String(map.classList.toggle("atlas-show-borders")));
  });
  const mapTitle = element("div", "atlas-chart-title");
  const mapPeriod = element("span");
  mapTitle.append(element("strong", "", "Avrasya"), mapPeriod);
  controls.append(zoomIn, zoomOut, reset, zoomLabel, touchPan, boundaries);
  frame.append(mapTitle, map, controls);

  const legend = element("ul", "atlas-legend");
  for (const [kind, label] of [
    ["capital", "Başkent ve yönetim merkezi"], ["point", "Tarihî konum"], ["region", "Yaklaşık konum"],
    ["selected", "Seçili konum"], ["river", "Akarsu"], ["area", "Yaklaşık tarihsel alan"], ["border", "Modern referans sınırı"]
  ]) {
    const item = element("li");
    const swatch = element("span", "legend-" + kind);
    swatch.setAttribute("aria-hidden", "true");
    item.append(swatch, label);
    legend.append(item);
  }
  const field = element("label", "atlas-period", "Tarihî dönem");
  const select = element("select");
  select.id = "atlas-period";
  select.append(...records.map(record => new Option(record.title, record.id)));
  field.append(select);
  const summary = element("p", "atlas-period-summary");
  const pointList = element("div", "atlas-point-list");
  pointList.setAttribute("role", "group");
  pointList.setAttribute("aria-label", "Döneme ait konumlar");
  const years = element("p", "eyebrow");
  const region = element("p", "atlas-coordinates");
  const stateFlag = element("figure", "atlas-state-flag");
  const stateName = element("figcaption");
  const flag = element("img");
  flag.alt = "";
  stateFlag.append(flag, stateName);
  const heading = element("h3");
  const kind = element("span", "atlas-kind");
  const position = element("p", "atlas-coordinates");
  const info = element("p");
  const article = link("Dönemin makalesini oku", "#");
  article.classList.add("button", "primary");
  const sourceGroup = element("details", "atlas-point-source");
  const source = link("Konuma ilişkin başvuru kaynağı", "#");
  sourceGroup.append(element("summary", "", "Konumun kaynakçası"), source);
  const panel = element("section", "card body atlas-panel");
  const areaNote = element("p", "atlas-area-note");
  const areaSource = link("CShapes 2.0", "#");
  const areaLicense = link("CC BY-NC-SA 4.0", "#");
  const areaAttribution = element("p", "atlas-area-credit");
  areaAttribution.append(areaSource, " · ", areaLicense);
  const details = element("div");
  details.setAttribute("aria-live", "polite");
  details.append(heading, kind, position, info);
  const identity = element("div", "atlas-period-identity");
  const periodText = element("div");
  periodText.append(years, region);
  identity.append(stateFlag, periodText);
  panel.append(identity, summary, areaNote, areaAttribution, pointList, details, article, sourceGroup);
  const sidebar = element("div", "atlas-controls");
  sidebar.append(field, panel);
  const canvas = element("div", "atlas-canvas");
  const reference = element("details", "atlas-reference");
  const referenceButtons = element("div", "atlas-reference-list");
  const referenceStatus = element("p", "atlas-coordinates");
  referenceStatus.setAttribute("role", "status");
  referenceStatus.hidden = true;
  reference.append(element("summary", "", "Coğrafi etiketler"), referenceButtons, referenceStatus);
  for (const place of geographicLabels) {
    const button = atlasButton(place.name);
    button.addEventListener("click", () => {
      view.x = place.x;
      view.y = place.y;
      view.scale = place.kind === "water" ? closestViewHeight : 180;
      referenceStatus.hidden = false;
      referenceStatus.textContent = place.name + " · " + place.lat.toLocaleString("tr") + "° K · " + place.lon.toLocaleString("tr") + "° D";
      map.focus({ preventScroll: true });
      draw();
    });
    referenceButtons.append(button);
  }
  canvas.append(frame, legend, reference);
  list.append(canvas, sidebar);

  let record;
  let pins = [];
  let view = { x: 0, y: 0, scale: 1 };
  let drag = null;
  let panFrame = 0;
  const ratio = () => {
    const bounds = map.getBoundingClientRect();
    return bounds.width / bounds.height || 2;
  };
  const minScale = () => Math.max(ATLAS_WIDTH / ratio(), ATLAS_HEIGHT);
  const closestViewHeight = 110;
  const clamp = (value, lower, upper) => Math.max(lower, Math.min(upper, value));

  function draw() {
    const width = view.scale * ratio();
    const height = view.scale;
    const limitX = Math.max(0, (ATLAS_WIDTH - width) / 2);
    const limitY = Math.max(0, (ATLAS_HEIGHT - height) / 2);
    view.x = clamp(view.x, ATLAS_WIDTH / 2 - limitX, ATLAS_WIDTH / 2 + limitX);
    view.y = clamp(view.y, ATLAS_HEIGHT / 2 - limitY, ATLAS_HEIGHT / 2 + limitY);
    map.setAttribute("viewBox", [view.x - width / 2, view.y - height / 2, width, height].join(" "));
    const matrix = map.getScreenCTM();
    if (matrix?.a > 0) {
      const markerScale = 1 / matrix.a;
      for (const { anchor, label, x, y } of pins) {
        const transform = `translate(${x} ${y}) scale(${markerScale})`;
        anchor.setAttribute("transform", transform);
        label.setAttribute("transform", transform);
      }
      for (const { label, x, y, angle = 0 } of geographicLabels) {
        label.setAttribute("transform", `translate(${x} ${y}) scale(${markerScale}) rotate(${angle})`);
      }
      drawLabels(matrix.inverse());
    }
    const zoom = Math.round(minScale() / height * 100);
    map.classList.toggle("atlas-river-detail", zoom >= 180);
    if (zoomLabel.value !== zoom + "%") zoomLabel.value = zoom + "%";
    zoomIn.disabled = view.scale <= closestViewHeight + 0.5;
    zoomOut.disabled = view.scale >= minScale() - 0.5;
  }

  function drawLabels(inverse) {
    const bounds = map.getBoundingClientRect();
    const toolbar = controls.getBoundingClientRect();
    const overlaps = (a, b) => a.left < b.right + 5 && a.right + 5 > b.left
      && a.top < b.bottom + 5 && a.bottom + 5 > b.top;
    const occupied = [toolbar, ...pins.map(pin => pin.anchor.querySelector(".atlas-halo").getBoundingClientRect())];
    const selected = pins.find(pin => pin.anchor.classList.contains("active-marker"));
    const inside = box => box.left >= bounds.left + 4 && box.right <= bounds.right - 4
      && box.top >= bounds.top + 4 && box.bottom <= bounds.bottom - 4
      && !occupied.some(other => overlaps(box, other));
    const show = (label, box) => {
      label.setAttribute("visibility", box ? "visible" : "hidden");
      if (box) occupied.push(box);
    };
    for (const pin of [selected, ...pins.filter(pin => pin !== selected)].filter(Boolean)) {
      const placements = [[18, -15, "start"], [-18, -15, "end"], [0, 29, "middle"], [0, -22, "middle"]];
      let visible;
      for (const [x, y, align] of placements) {
        pin.label.setAttribute("x", x);
        pin.label.setAttribute("y", y);
        pin.label.setAttribute("text-anchor", align);
        const box = pin.label.getBoundingClientRect();
        if (inside(box)) {
          visible = box;
          break;
        }
      }
      show(pin.label, visible);
    }
    for (const place of geographicLabels) {
      const box = place.label.getBoundingClientRect();
      let visible = inside(box);
      if (visible && place.kind === "water") {
        const local = place.label.getBBox();
        const transform = place.label.getScreenCTM();
        const xs = [local.x, local.x + local.width / 2, local.x + local.width];
        const ys = [local.y, local.y + local.height / 2, local.y + local.height];
        visible = xs.every(x => ys.every(y => {
          const point = new DOMPoint(x, y).matrixTransform(transform).matrixTransform(inverse);
          return point.x >= 0 && point.x <= ATLAS_WIDTH && point.y >= 0 && point.y <= ATLAS_HEIGHT
            && (lakes.some(path => path.isPointInFill(point)) || !land.some(path => path.isPointInFill(point)));
        }));
      }
      show(place.label, visible ? box : null);
    }
  }

  function fitPeriod() {
    const xs = pins.map(pin => pin.x);
    const ys = pins.map(pin => pin.y);
    view.x = (Math.min(...xs) + Math.max(...xs)) / 2;
    view.y = (Math.min(...ys) + Math.max(...ys)) / 2;
    const width = Math.max(...xs) - Math.min(...xs);
    const height = Math.max(...ys) - Math.min(...ys);
    view.scale = clamp(Math.max(275, width / ratio() * 1.95, height * 2.3), closestViewHeight, minScale());
    draw();
  }

  function zoom(multiplier) {
    view.scale = clamp(view.scale * multiplier, closestViewHeight, minScale());
    draw();
  }

  function choosePoint(point, reveal) {
    heading.textContent = point.name;
    kind.textContent = point.kind;
    position.textContent = point.lat.toLocaleString("tr") + "° K · " + point.lon.toLocaleString("tr") + "° D";
    info.textContent = point.note;
    setSafeLink(source, point.source);
    sourceGroup.open = false;
    for (const pin of pins) {
      const chosen = pin.point === point;
      pin.button.setAttribute("aria-pressed", String(chosen));
      pin.anchor.classList.toggle("active-marker", chosen);
      if (chosen) pin.anchor.setAttribute("aria-current", "true");
      else pin.anchor.removeAttribute("aria-current");
    }
    if (reveal) {
      const { x, y } = atlasProject(point);
      view.x = x;
      view.y = y;
    }
    draw();
  }

  function displayPeriod(period) {
    record = period;
    select.value = period.id;
    const area = areas.find(entry => entry.id === period.id);
    historyArea.setAttribute("d", area?.path ?? "");
    mapPeriod.textContent = area ? area.label : period.title;
    areaNote.textContent = area ? "Yaklaşık tarihsel alan · 1 Ocak 1886" : "Gösterim · Tarihî konumlar. Tarihli alan verisi yok.";
    areaAttribution.hidden = !area;
    if (area) {
      setSafeLink(areaSource, area.source);
      setSafeLink(areaLicense, area.license);
    }
    summary.textContent = period.summary;
    setSafeLink(article, period.url);
    const state = states.find(entry => entry.id === period.id && entry.image);
    years.textContent = (state?.title ?? period.title) + " · " + (state?.years ?? period.years);
    stateFlag.hidden = !state;
    region.hidden = !state;
    region.textContent = state?.region ?? "";
    article.textContent = state?.timeline ? "Devleti incele" : "Dönemin makalesini oku";
    if (state) {
      flag.src = state.image;
      flag.alt = state.alt;
      stateName.textContent = state.category.startsWith("Belgelenmiş") ? "Tarihî bayrak"
        : state.timeline ? "Temsilî bayrak" : state.category;
      stateName.title = state.category;
    } else flag.removeAttribute("src");
    markers.replaceChildren();
    labels.replaceChildren();
    pointList.replaceChildren();
    pins = period.points.map(point => {
      const { x, y } = atlasProject(point);
      const type = /Başkent|Yönetim merkezi|İmparatorluk merkezi|Rumeli merkezi/.test(point.kind)
        ? "capital" : point.kind === "Yaklaşık bölge" ? "region" : "point";
      const anchor = atlasSvg("a", { href: period.url, class: "atlas-marker-" + type, "aria-label": point.name + " · " + point.kind });
      const title = atlasSvg("title");
      title.textContent = point.name;
      const label = atlasSvg("text", { x: 20, y: -17, class: "atlas-label", "data-position": x + " " + y });
      label.textContent = point.name;
      labels.append(label);
      const pin = type === "capital" ? atlasSvg("path", { d: "M0 -6L6 0L0 6L-6 0Z", class: "atlas-pin" })
        : atlasSvg("circle", { r: 4.5, class: "atlas-pin" });
      anchor.append(title, atlasSvg("circle", { r: 22, class: "atlas-hit" }),
        atlasSvg("circle", { r: 9, class: "atlas-halo" }), pin);
      anchor.addEventListener("click", event => {
        event.preventDefault();
        choosePoint(point, false);
      });
      const button = atlasButton(point.name, "atlas-point-button");
      button.addEventListener("click", () => choosePoint(point, true));
      markers.append(anchor);
      pointList.append(button);
      return { x, y, anchor, label, point, button };
    });
    choosePoint(period.points[0], false);
    fitPeriod();
  }

  select.addEventListener("change", () => {
    displayPeriod(records.find(period => period.id === select.value));
    const url = new URL(location.href);
    url.searchParams.set("merkez", select.value);
    history.replaceState(history.state, "", url);
  });
  zoomIn.addEventListener("click", () => zoom(0.72));
  zoomOut.addEventListener("click", () => zoom(1 / 0.72));
  reset.addEventListener("click", fitPeriod);

  map.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0 || event.target.closest("a")) return;
    if (event.pointerType === "touch" && !map.classList.contains("atlas-touch-enabled")) return;
    const matrix = map.getScreenCTM();
    if (!matrix?.a) return;
    drag = { x: event.clientX, y: event.clientY, mapX: view.x, mapY: view.y, id: event.pointerId, units: 1 / matrix.a };
    map.setPointerCapture(event.pointerId);
    map.classList.add("is-dragging");
  });
  map.addEventListener("pointermove", event => {
    if (drag?.id !== event.pointerId) return;
    const units = drag.units;
    view.x = drag.mapX - (event.clientX - drag.x) * units;
    view.y = drag.mapY - (event.clientY - drag.y) * units;
    if (!panFrame) panFrame = requestAnimationFrame(() => {
      panFrame = 0;
      draw();
    });
  });
  map.addEventListener("lostpointercapture", () => {
    drag = null;
    map.classList.remove("is-dragging");
  });
  map.addEventListener("keydown", event => {
    if (event.target !== map) return;
    const offset = view.scale * 0.13;
    const moves = {
      ArrowLeft: [-offset, 0], ArrowRight: [offset, 0],
      ArrowUp: [0, -offset], ArrowDown: [0, offset]
    };
    const direction = moves[event.key];
    if (direction) {
      view.x += direction[0];
      view.y += direction[1];
      draw();
    } else if (event.key === "+" || event.key === "=") zoom(0.72);
    else if (event.key === "-") zoom(1 / 0.72);
    else if (event.key === "Home") fitPeriod();
    else return;
    event.preventDefault();
  });
  new ResizeObserver(() => {
    if (!record) return;
    view.scale = clamp(view.scale, closestViewHeight, minScale());
    draw();
  }).observe(map);
  const selected = new URLSearchParams(location.search).get("merkez");
  displayPeriod(records.find(period => period.id === selected) ?? records[0]);
});
