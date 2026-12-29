"use strict";
const $ = selector => document.querySelector(selector);
const node = (tag, className, text) => {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
};
function icon(id) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("class", "icon " + id);
  svg.setAttribute("aria-hidden", "true");
  const use = document.createElementNS(ns, "use");
  use.setAttribute("href", "#" + id);
  svg.append(use);
  return svg;
}
function valid(url) {
  if (typeof url !== "string" || !url.trim()) return false;
  if (/^library\/[^/?#]+\.pdf$/i.test(url)) return true;
  try { return new URL(url).protocol === "https:"; }
  catch { return false; }
}
function link(title, url, className, logo) {
  const a = node("a", className, title);
  a.href = url;
  if (logo) a.prepend(icon(logo));
  a.append(icon("arrow"));
  return a;
}
for (const [key, label] of [["instagram","Instagram"],["youtube","YouTube"]]) {
  if (!valid(channels[key])) continue;
  $(".channels").append(link(label,channels[key],"pill",key));
  $("footer nav").append(link(label,channels[key],""));
}
const hall = $("#doors");
const wide = matchMedia("(min-width: 800px)");
const noMotion = matchMedia("(prefers-reduced-motion: reduce)");
let active, panel;
const tiles = [];
function picture(name, alt) {
  const image = node("img");
  image.alt = alt;
  image.width = image.height = 627;
  image.src = "" + name + ".png";
  return image;
}
function positionPanel() {
  if (!panel) return;
  const cols = wide.matches ? Number(hall.style.getPropertyValue("--count")) : 2;
  const end = Math.min(tiles.length, Math.ceil((tiles.indexOf(active) + 1) / cols) * cols);
  tiles[end - 1].after(panel);
}
wide.addEventListener("change", positionPanel);
function closeRoom(focus = true) {
  if (!active) return;
  const last = active;
  active.setAttribute("aria-expanded", "false");
  active.removeAttribute("aria-controls");
  panel.remove();
  panel = active = null;
  if (focus) last.focus();
}
function openRoom(tile, room) {
  const same = tile === active;
  closeRoom(false);
  if (same) return;
  active = tile;
  panel = node("section","panel");
  panel.id = "room-" + room.id;
  tile.setAttribute("aria-expanded","true");
  tile.setAttribute("aria-controls",panel.id);
  const close = node("button","close");
  close.setAttribute("aria-label","Close " + room.title);
  close.append(icon("cross"));
  close.onclick = () => closeRoom();
  panel.append(close);
  if (room.picture) {
    const scene = node("figure","scene " + room.picture);
    scene.append(picture(room.picture,room.alt || ""), node("span"));
    panel.append(scene);
  }
  const copy = node("div","room-copy");
  const heading = node("h3", "", room.title);
  heading.id = panel.id + "-title";
  panel.setAttribute("aria-labelledby",heading.id);
  copy.append(heading, node("p","",room.text));
  const actions = node("div","actions");
  room.links.forEach(item => actions.append(link(item.title,item.url,"pill")));
  copy.append(actions);
  panel.append(copy);
  positionPanel();
  const opened = panel;
  requestAnimationFrame(() => {
    if (opened !== panel) return;
    const box = panel.getBoundingClientRect();
    const door = tile.getBoundingClientRect();
    const top = Math.min(box.top - 16, Math.max(door.top - 16, box.bottom - innerHeight + 16));
    if (box.bottom > innerHeight - 14 || box.top < 0 || door.top < 0)
      window.scrollBy({top,behavior:noMotion.matches ? "instant" : "smooth"});
    if (tile.matches(":focus-visible")) close.focus({preventScroll:true});
  });
}
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && panel) closeRoom();
});
function addTile(room) {
  const tile = room.building ? node("div","building") : node("button","door-toggle");
  const facade = node("span","facade " + (room.door || ""));
  if (room.building) {
    facade.append(picture("building","A door slightly ajar, with a toolbox on its step."));
  } else {
    const front = picture(room.door || "rose","");
    const leaf = node("span","leaf");
    leaf.append(front.cloneNode());
    facade.append(front, node("span","light"), leaf, node("span","spill"));
    tile.setAttribute("aria-expanded","false");
    tile.onclick = () => openRoom(tile,room);
  }
  tile.append(facade,node("span","room-name",room.title));
  if (room.hint) tile.append(node("span","hint",room.hint));
  tiles.push(tile);
  hall.append(tile);
}
async function available(item) {
  if (!item.title?.trim() || !valid(item.url)) return false;
  if (!item.url.startsWith("library/")) return true;
  // A missing PDF or an HTML error page must not create a dead button.
  try {
    const res = await fetch(item.url,{method:"HEAD"});
    return res.ok && res.headers.get("content-type")?.includes("application/pdf");
  } catch { return false; }
}
async function populate() {
  const ready = await Promise.all(rooms.map(async room => {
    if (room.building) return room;
    const items = room.links || [];
    const checks = await Promise.all(items.map(available));
    const links = items.filter((_, i) => checks[i]);
    return links.length ? {...room,links} : null;
  }));
  ready.filter(Boolean).forEach(addTile);
  const count = tiles.length;
  hall.style.setProperty("--count", String(count <= 3 ? count : count === 4 ? 4 : 3));
}
populate();
let deck = [];
let previous;
function reflect() {
  if (!deck.length) deck = [...reflections];
  const options = deck.length === 1 ? deck : deck.filter(q => q !== previous);
  previous = previous ? options[Math.floor(Math.random()*options.length)] : options[0];
  deck.splice(deck.indexOf(previous),1);
  const name = valid(previous.url) ? link(previous.name,previous.url,"ref-link") : node("span","name",previous.name);
  $("#thought").replaceChildren(node("p","question",previous.question),name);
  const curtain = $(".window");
  curtain.classList.remove("moving");
  void curtain.offsetWidth;
  curtain.classList.add("moving");
}
if (reflections.length) {
  reflect();
  $("#another").onclick = reflect;
} else $(".pause").remove();
