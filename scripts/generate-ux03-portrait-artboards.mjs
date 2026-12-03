import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../docs/UX03/design-review/HF01.04",
);
const data = JSON.parse(await fs.readFile(path.join(root, "portrait-artboards.json"), "utf8"));
const out = path.join(root, "screens");
await fs.mkdir(out, { recursive: true });

const escape = (text) =>
  String(text).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const image = (asset, className, alt = "") =>
  `<img class="${className}" src="../../HF01.02/assets/${escape(asset)}.webp" alt="${escape(alt)}" draggable="false">`;
const characterRow = (items = []) =>
  items.length
    ? `<div class="portrait-characters" aria-label="Nhân vật minh họa">${items.map((name) => image(name, `portrait-character character-${name}`, name === "star" ? "Bạn Sao" : name[0].toUpperCase() + name.slice(1))).join("")}</div>`
    : "";
const action = (label, primary = false) =>
  `<span class="portrait-action${primary ? " is-primary" : ""}" data-control-reference="review-only">${escape(label)}</span>`;
const tileList = (items, className = "portrait-options") =>
  `<div class="${className}" role="list">${items.map((item, i) => { const selectedIndex = typeof item === "object" ? item.selectedIndex ?? 0 : 0; const label = typeof item === "object" ? item.label : item; const selected = i === selectedIndex; const avatar = typeof item === "object" && item.avatar ? image(item.avatar, "choice-avatar", item.avatar === "star" ? "Bạn Sao" : item.avatar) : ""; return `<button type="button" class="portrait-option${selected ? " is-selected" : ""}" aria-pressed="${selected}" disabled>${avatar}<span class="option-mark" aria-hidden="true">${selected ? "✓" : ""}</span><span>${escape(label)}</span></button>`; }).join("")}</div>`;

function body(screen) {
  const routeGraph = `<svg class="route-graph-lines" viewBox="0 0 100 100" aria-hidden="true"><line x1="15" y1="50" x2="39" y2="24"/><line x1="15" y1="50" x2="39" y2="76"/><line x1="39" y1="24" x2="64" y2="50"/><line x1="39" y1="76" x2="64" y2="50"/><line x1="64" y1="50" x2="86" y2="50"/></svg><div class="route-graph" role="group" aria-label="Đồ thị hư cấu A đến E">${[["A",15,50],["B",39,24],["C",39,76],["D",64,50],["E",86,50]].map(([label,x,y])=>`<span style="left:${x}%;top:${y}%" aria-label="${label}">${label}</span>`).join("")}</div>`;
  const art = screen.art ? `<div class="portrait-scene"><img src="../../HF01.02/assets/${escape(screen.art)}" alt="" draggable="false">${characterRow(screen.characters)}${screen.kind === "route" ? routeGraph : ""}</div>` : characterRow(screen.characters);
  switch (screen.kind) {
    case "welcome":
      return `${art}<p class="portrait-copy welcome-copy">${escape(screen.copy)}</p><div class="portrait-footer">${action(screen.actions[0], true)}<a class="adult-link" href="#adult-preview">Góc người lớn</a></div>`;
    case "companions":
      return `${tileList(screen.characters.map((c) => ({ label: ({ star: "Bạn Sao · Bạn nhỏ vui tính", an: "An · Thích khám phá", minh: "Minh · Thích tìm hiểu", linh: "Linh · Thích giải đố" })[c], avatar: c, selectedIndex: 1 })), "portrait-choices")}${action(screen.actions[0], true)}`;
    case "grades":
      return `${art}${tileList(["Lớp 1–2 · Nhìn tranh, chạm khám phá", "Lớp 3–5 · Quan sát và kết nối", "Lớp 6–9 · Suy luận và giải đố"])}${action(screen.actions[0], true)}`;
    case "map":
      return `${art}<p class="portrait-copy">${escape(screen.copy)}</p>${tileList(screen.actions, "portrait-options map-options")}`;
    case "region":
      return `${art}<section class="story-card"><p>${escape(screen.subtitle)}</p><h2>${escape(screen.title)}</h2><p>${escape(screen.copy)}</p></section><div class="portrait-footer">${screen.actions.map((a, i) => action(a, i === 0)).join("")}</div>`;
    case "dialogue":
      return `${art}<section class="story-card dialogue-card"><p class="page-indicator">Trang 1/2 · Bạn Sao</p><h2>${escape(screen.title)}</h2><p>${escape(screen.copy)}</p><div class="voice-states"><span>Giọng Việt cục bộ · tùy chọn</span><span>Không tự phát tiếng</span></div></section><div class="dialogue-controls">${action("Nghe lời dẫn")}${action("Dừng đọc")}${action("Nghe lại")}${action("Tiếp câu chuyện", true)}${action("Bỏ qua truyện")}</div>`;
    case "discovery":
      return `${art}<section class="story-card"><h2>${escape(screen.title)}</h2><p>${escape(screen.copy)}</p></section>${tileList(screen.actions.slice(0, 4), "portrait-options discovery-options")}<p class="sync-note">Danh sách đồng bộ với cảnh</p><div class="portrait-footer">${action("Mở nhật ký", true)}</div>`;
    case "games":
      return `${art}<section class="story-card game-preview-card"><p>${escape(screen.copy)}</p><div class="g03-preview" aria-label="Ví dụ trình bày trò chơi G03, không có luật hay kết quả"><span>Ghép cặp thử</span><div><i>Quả cây</i><b aria-hidden="true">↔</b><i>Cây xanh</i></div><small>Ví dụ minh họa · không lưu tiến độ</small></div></section>${tileList(screen.actions.map((label) => ({ label, selectedIndex: 2 })), "portrait-options game-options")}`;
    case "route":
      return `${art}<section class="story-card"><p>${escape(screen.copy)}</p><p class="preview-note">Đồ thị minh họa · không phải tuyến đường thật</p></section>${tileList(screen.actions.slice(0, 5), "portrait-options route-options")}<div class="portrait-footer">${action("Lùi một điểm")}${action("Kiểm tra lựa chọn", true)}</div>`;
    case "collection":
      return `${art}<section class="story-card"><p>${escape(screen.copy)}</p></section>${tileList(screen.actions, "portrait-filters")}<div class="collection-preview" data-fixture-region="water-safety" aria-label="Ví dụ đồ vật thuộc địa điểm Ven sông">${[["Cây ven sông","tree"],["Ghế đá","bench"],["Bông hoa","flower"],["Cánh diều","kite"]].map(([name,kind]) => `<article><span aria-hidden="true" class="object-mark mark-${kind}">${({tree:"♧",bench:"▤",flower:"✿",kite:"◇"})[kind]}</span><strong>${name}</strong><small>Ven sông · ví dụ trạng thái phiên</small></article>`).join("")}</div>`;
    case "journal":
      return `${art}<section class="journal-page"><p class="page-indicator">Trang 1 · Nhật ký phiên</p><h2>Những điều em đã quan sát</h2><p>${escape(screen.copy)}</p><p class="journal-placeholder">Chưa có ghi chép trong phiên này.</p><p class="preview-note">Không phải hồ sơ năng lực hay chứng nhận.</p></section><div class="portrait-footer">${screen.actions.map((a, i) => action(a, i === 0)).join("")}</div>`;
    case "adult":
      return `${art}<section class="adult-status"><p class="eyebrow">Thông tin bản duyệt</p><strong class="approved-count">0</strong><p>${escape(screen.copy)}</p></section><section class="setting-list">${screen.actions.map((name, i) => `<div class="setting-row"><span>${escape(name)}</span><span class="setting-state">${i === 0 ? "Bật" : i === 3 ? "Cần xác nhận" : "Thử"}</span></div>`).join("")}</section><p class="preview-note">Thiết kế tham khảo · mọi thao tác dùng chức năng thật trong ứng dụng.</p>`;
    default:
      return `<p>${escape(screen.copy)}</p>`;
  }
}

const cards = [];
const mapPlaces = [
  { id: "water-safety", label: "Làng ven sông", screen: "S05" },
  { id: "fire-safety", label: "Ngôi nhà của em", screen: "S06" },
  { id: "personal-safety", label: "Khu phố thân thiện", screen: "S07" },
  { id: "road-safety", label: "Đường đến trường", screen: "S08" },
];
const sceneObjects = {
  "water-safety": ["tree", "bench", "flower", "kite"],
  "fire-safety": ["clock", "lamp", "book", "plant"],
  "personal-safety": ["gazebo", "notice", "ball", "flower"],
  "road-safety": ["tree", "notice", "bag", "bench"],
};
const contractDetails = {
  S01: { layoutMode: "cinematic-portrait", actions: [{ event: "START", target: "S02" }], regions: ["brand", "hero-art-contain", "characters", "primary-cta", "adult-preview"], focusOrder: ["brand", "start", "adult"], states: ["default", "long-title", "image-fallback", "reduced-motion"], fallback: "vertical-flow; preserve adult link" },
  S02: { layoutMode: "choice-grid-2x2", actions: [{ event: "COMPANION", target: "canonical-companion" }, { event: "GRADE_PAGE", target: "S03" }], regions: ["heading", "four-companion-choices", "selected-summary", "continue"], focusOrder: ["back", "star", "an", "minh", "linh", "continue"], states: ["four-options", "selected-icon-and-text", "long-label", "stacked-at-320"], fallback: "two-column tiles, one column below 340px" },
  S03: { layoutMode: "grade-list", actions: [{ event: "GRADE", target: "canonical-grade" }, { event: "MAP", target: "S04" }], regions: ["heading", "three-grade-tiles", "continue"], focusOrder: ["back", "early", "late", "secondary", "map"], states: ["no-selection", "selected", "long-label", "grade-change"], fallback: "stack three tiles with wrapped labels" },
  S04: { layoutMode: "contain-map-with-native-list", actions: [{ event: "PLACE", target: "four-canonical-place-ids" }], regions: ["contained-map", "visited-state", "labeled-place-list"], focusOrder: ["back", ...mapPlaces.map((place) => place.id)], states: ["none-visited", "visited-from-session", "map-image-fallback", "all-four-available"], fallback: "map stays contained; list is primary control" },
  S05: { layoutMode: "scene-then-story", actions: [{ event: "STORY", target: "S09" }, { event: "GAMES", target: "S11" }], regions: ["contained-scene", "companion", "story-panel", "actions"], focusOrder: ["back", "story", "games"], states: ["default", "long-story", "scene-fallback"], fallback: "scene above panel; scroll page when short" },
  S06: { layoutMode: "scene-then-story", actions: [{ event: "STORY", target: "S09" }, { event: "GAMES", target: "S11" }], regions: ["contained-home-scene", "illustrative-furniture", "story-panel", "actions"], focusOrder: ["back", "story", "games"], states: ["default", "illustrative-furniture", "long-story", "scene-fallback"], fallback: "objects listed below; placeholder furniture disclosed" },
  S07: { layoutMode: "scene-then-story", actions: [{ event: "STORY", target: "S09" }, { event: "GAMES", target: "S11" }], regions: ["contained-garden-scene", "companion", "story-panel", "actions"], focusOrder: ["back", "story", "games"], states: ["default", "long-story", "scene-fallback"], fallback: "scene above panel; preserve garden identity" },
  S08: { layoutMode: "scene-then-story", actions: [{ event: "STORY", target: "S09" }, { event: "ROUTE", target: "S12-if-model-allows" }], regions: ["contained-school-scene", "story-panel", "conditional-route", "actions"], focusOrder: ["back", "story", "route-if-available"], states: ["default", "route-hidden-by-model", "long-story", "scene-fallback"], fallback: "route appears only for canonical grade and place state" },
  S09: { layoutMode: "dialogue-below-scene", actions: [{ event: "LOCAL_VOICE", target: "user-initiated-only" }, { event: "DIALOGUE_REPLAY", target: "chapter-zero" }, { event: "DIALOGUE_SKIP", target: "S10" }, { event: "CHAPTER", target: "chapter-one" }, { event: "BACK", target: "region" }], regions: ["scene", "speaker-avatar", "full-text", "page-indicator", "voice-state", "controls"], focusOrder: ["back", "voice", "stop", "replay", "skip", "continue"], states: ["page-one", "page-two", "voice-available", "voice-unavailable", "voice-playing", "voice-stopped", "long-text", "empty-text"], fallback: "text remains visible; no audio is required" },
  S10: { layoutMode: "scene-and-synchronized-object-list", actions: [{ event: "INSPECT", target: "canonical-object-id" }, { event: "JOURNAL", target: "S14" }], regions: ["contained-scene", "16-hotspot-contracts", "accessible-object-list", "selection-feedback"], focusOrder: ["back", "region-selector", "objects-in-scene-order", "journal"], states: ["four-region-configurations", "empty", "selected", "long-note", "image-fallback"], fallback: "DOM list is primary in portrait; selection and session state remain canonical" },
  S11: { layoutMode: "compact-selector-and-playfield", actions: [{ event: "GAME_DONE", target: "existing-adapter-only" }, { event: "MAP", target: "S04" }], regions: ["six-adapter-selector", "G03-default", "compact-playfield", "back"], focusOrder: ["back", "G01", "G02", "G03", "G04", "G05", "G06", "playfield-controls"], states: ["all-six-selectors", "G03-default", "selected", "disabled", "adapter-fallback"], fallback: "selector list precedes playfield; HF04-specific art deferred" },
  S12: { layoutMode: "graph-plus-ordered-list", actions: [{ event: "ROUTE_NODE", target: "canonical-node" }, { event: "BACKTRACK", target: "previous-node" }, { event: "ROUTE_DONE", target: "canonical-validator" }, { event: "BACK", target: "S08" }], regions: ["contained-fictional-graph", "ordered-route-list", "feedback", "backtrack-and-check"], focusOrder: ["back", "A", "B", "C", "D", "E", "backtrack", "check"], states: ["empty-path", "valid-progress", "missing-checkpoint", "backtrack", "complete", "long-label"], fallback: "ordered list is canonical interaction in portrait; fictional only" },
  S13: { layoutMode: "compact-filter-and-collection", actions: [{ event: "COLLECTION", target: "canonical-observations" }, { event: "MAP", target: "S04" }], regions: ["region-filters", "empty-state", "collection-tiles", "map-return"], focusOrder: ["back", "four-filters", "observed-items", "map"], states: ["empty", "filled", "long-list", "filter-selected"], fallback: "two-column tiles with vertical scrolling; no rewards or locks" },
  S14: { layoutMode: "single-page-stacked-journal", actions: [{ event: "JOURNAL", target: "current-session-only" }, { event: "MAP", target: "S04" }, { event: "COLLECTION", target: "S13" }], regions: ["page-indicator", "session-summary", "region-entries", "disclaimer", "actions"], focusOrder: ["back", "entries", "map", "collection"], states: ["empty", "one-observation", "long-content", "many-regions"], fallback: "single page with readable stacked entries; never a certificate" },
  S15: { layoutMode: "adult-status-and-settings-list", actions: [{ event: "CANVAS_TOGGLE", target: "real-render-setting" }, { event: "LOCAL_VOICE", target: "user-initiated-local" }, { event: "OFFLINE_CHECK", target: "honest-status" }, { event: "RESET_CONFIRM", target: "confirmation-required" }], regions: ["approved-count-zero", "settings", "voice-status", "offline-status", "reset-confirmation"], focusOrder: ["back", "canvas", "voice", "offline", "reset", "confirm-or-cancel"], states: ["zero-approved", "voice-unavailable", "offline-not-supported", "reset-open", "reset-cancel", "reset-confirm"], fallback: "stack settings rows; disclose unsupported behavior" },
};
for (const screen of data.screens) {
  const filename = `${screen.id.toLowerCase()}-${screen.slug}.html`;
  const markup = `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><title>${screen.id} · ${escape(screen.title)} · Portrait review</title><link rel="stylesheet" href="../portrait.css"></head>
<body><main class="portrait-artboard" data-screen="${screen.id}"><header class="portrait-topbar"><div class="brand-mark">✦</div><div><strong>Em An Toàn</strong><small>Hành trình khám phá</small></div><span class="review-chip" aria-label="Chỉ mục xem xét dành cho người lớn: ${screen.id} trên 15">XEM XÉT · ${screen.id}/15</span></header><section class="portrait-content"><p class="eyebrow">${escape(screen.subtitle)}</p><h1>${escape(screen.title)}</h1>${body(screen)}</section><footer class="portrait-bottom"><span>Thiết kế tham khảo dành cho người lớn</span><span>${screen.id} · 390 × 844</span></footer></main></body></html>`;
  await fs.writeFile(path.join(out, filename), markup, "utf8");
  cards.push(`<a class="screen-card" href="screens/${filename}"><span>${screen.id}</span><strong>${escape(screen.title)}</strong><small>${escape(screen.subtitle)}</small></a>`);
}

const index = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>HF01.04 · 15 portrait artboards</title><link rel="stylesheet" href="portrait.css"></head><body><main class="portrait-index"><p class="eyebrow">EAT-UX03 · HF01.04</p><h1>15 artboard portrait độc lập</h1><p>Tài liệu duyệt cục bộ · không phải học liệu đã phát hành · dùng các asset kế thừa đang chờ quyền sử dụng.</p><div class="screen-grid">${cards.join("")}</div></main></body></html>`;
await fs.writeFile(path.join(root, "index.html"), index, "utf8");
const contracts = {
  schemaVersion: 1,
  task: "EAT-UX03-HF01.04",
  referenceViewport: [390, 844],
  minTargetCssPx: 44,
  minimumGapCssPx: 8,
  zoom: "200 percent; content reflows and scrolls without horizontal overflow or scroll trap",
  safeArea: { top: "env(safe-area-inset-top, 0px)", bottom: "env(safe-area-inset-bottom, 0px)" },
  landscapeContracts: "../HF01.03/landscape-contracts.json",
  mapPlaces,
  regionObjects: Object.entries(sceneObjects).map(([regionId, objectIds]) => ({ regionId, objectIds })),
  screens: data.screens.map((screen) => ({
    id: screen.id,
    title: screen.title,
    runtimeScreenId: screen.id,
    layoutMode: contractDetails[screen.id].layoutMode,
    sourceArtboard: `screens/${screen.id.toLowerCase()}-${screen.slug}.html`,
    referencePng: `screens/${screen.id.toLowerCase()}-${screen.slug}.png`,
    referenceSha256: "filled by render-ux03-portrait-artboards.mjs",
    logicalViewport: [390, 844],
    sceneFit: screen.art ? "contain; semantic controls remain in DOM" : "not-applicable",
    safeInsets: ["top", "bottom"],
    actions: contractDetails[screen.id].actions,
    regions: contractDetails[screen.id].regions,
    focusOrder: contractDetails[screen.id].focusOrder,
    states: contractDetails[screen.id].states,
    fallback: contractDetails[screen.id].fallback,
    fixtureStatus: screen.state,
    noLearnerData: true,
  })),
};
await fs.writeFile(path.join(root, "portrait-contracts.json"), `${JSON.stringify(contracts, null, 2)}\n`);
console.log(`Generated ${cards.length} separate portrait HTML artboards.`);
