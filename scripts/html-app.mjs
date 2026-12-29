const { ApplicationV2 } = foundry.applications.api;

let pressed = null;
const waiting = new Map();

function release() {
  pressed = null;
  setTimeout(() => {
    if ( pressed ) return;
    const jobs = [...waiting.values()];
    waiting.clear();
    for ( const job of jobs ) job();
  }, 0);
}

window.addEventListener("pointerdown", ev => { pressed = ev.target; }, true);
window.addEventListener("pointerup", release, true);
window.addEventListener("pointercancel", release, true);
window.addEventListener("blur", release);

export function whenReleased(root, job) {
  if ( pressed && root?.contains(pressed) ) waiting.set(root, job);
  else job();
}

function focusSelector(el) {
  const attrs = [...el.attributes].filter(a => a.name === "name" || (a.name.startsWith("data-") && a.name !== "data-tooltip"));
  if ( !attrs.length ) return null;
  const row = el.parentElement?.closest("li[data-zone]");
  return (row ? `li[data-zone="${CSS.escape(row.dataset.zone)}"] ` : "") + el.tagName.toLowerCase() + attrs.map(a => `[${a.name}="${CSS.escape(a.value)}"]`).join("");
}

export function swapHTML(root, html) {
  const active = document.activeElement;
  const selector = active && active !== root && root.contains(active) ? focusSelector(active) : null;
  const open = new Map([...root.querySelectorAll("details[data-key]")].map(d => [d.dataset.key, d.open]));
  root.innerHTML = html;
  for ( const d of root.querySelectorAll("details[data-key]") ) {
    if ( open.has(d.dataset.key) ) d.open = open.get(d.dataset.key);
  }
  for ( const b of root.querySelectorAll("button[data-tooltip]:not([aria-label])") ) {
    if ( !b.textContent.trim() ) b.setAttribute("aria-label", b.dataset.tooltip);
  }
  if ( selector ) root.querySelector(selector)?.focus({ preventScroll: true });
}

export class HtmlApp extends ApplicationV2 {
  renderBody(_context) {
    return "";
  }

  async _renderHTML(context, _options) {
    return this.renderBody(context);
  }

  _replaceHTML(result, content, _options) {
    const scroll = content.querySelector("[data-keep-scroll]")?.scrollTop ?? 0;
    swapHTML(content, result);
    const box = content.querySelector("[data-keep-scroll]");
    if ( box ) box.scrollTop = scroll;
  }
}

export function readInputs(root) {
  const out = {};
  for ( const el of root.querySelectorAll("[name]") ) {
    const name = el.getAttribute("name");
    if ( el.type === "checkbox" ) out[name] = el.checked;
    else if ( el.type === "number" || el.type === "range" ) out[name] = Number(el.value);
    else out[name] = el.value;
  }
  return out;
}

export const opt = (value, label, selected) => `<option value="${value}"${selected ? " selected" : ""}>${label}</option>`;
