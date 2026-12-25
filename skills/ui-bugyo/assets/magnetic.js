// Classic script for the local demo. Use magnetic.mjs for module imports.
(() => {
const itemSelector = '.bt-magnetic-item';
const groupSelector = '[data-bt-magnetic]';
const selectedSelector = '[aria-pressed="true"],[aria-selected="true"],[aria-current="page"]';

function installMagneticHighlight(root) {
  const doc = root.ownerDocument;
  const win = doc.defaultView;
  const reduced = win.matchMedia('(prefers-reduced-motion: reduce)');
  const hover = win.matchMedia('(any-hover: hover)');
  const controller = new AbortController();
  const states = new Map();
  let active = null;
  let dragged = false;
  let frame = 0;
  let gapTimer = 0;

  function hide(immediate = false) {
    win.clearTimeout(gapTimer);
    if (!active) return;
    const { group, layer } = active;
    if (immediate) layer.setAttribute('data-bt-snap', '');
    group.removeAttribute('data-bt-active');
    layer.style.opacity = '0';
    active = null;
  }

  function box(group, item, base) {
    const rect = item.getBoundingClientRect();
    return {
      x: rect.left - base.left + group.scrollLeft - group.clientLeft,
      y: rect.top - base.top + group.scrollTop - group.clientTop,
      width: rect.width, height: rect.height,
    };
  }

  function cardClip(group, base) {
    return [...group.querySelectorAll(itemSelector)]
      .filter(item => item.closest(groupSelector) === group)
      .map(item => {
        const { x, y, width, height } = box(group, item, base);
        const right = x + width, bottom = y + height;
        const radius = Math.min(parseFloat(win.getComputedStyle(item).borderTopLeftRadius) || 0, width / 2, height / 2);
        return `M${x + radius} ${y}H${right - radius}Q${right} ${y} ${right} ${y + radius}V${bottom - radius}Q${right} ${bottom} ${right - radius} ${bottom}H${x + radius}Q${x} ${bottom} ${x} ${bottom - radius}V${y + radius}Q${x} ${y} ${x + radius} ${y}Z`;
      }).join(' ');
  }

  function show(target, snap = false) {
    win.clearTimeout(gapTimer);
    const item = target?.closest?.(itemSelector);
    const group = item?.closest(groupSelector);
    if (!item && active?.group.dataset.btMagnetic === 'directory' && active.group.contains(target)) {
      gapTimer = win.setTimeout(() => hide(), 120);
      return;
    }
    if (dragged || reduced.matches || !group || !root.contains(group) ||
        item.matches(':disabled,[aria-disabled="true"]')) {
      hide();
      return;
    }
    const cards = group.getAttribute('data-bt-magnetic') === 'cards';
    if (cards && (!win.CSS.supports('clip-path', 'path("M0 0H1V1H0Z")') || item.matches(selectedSelector))) {
      hide(true);
      return;
    }

    if (active && active.group !== group) hide(true);
    const first = active?.group !== group;
    let state = states.get(group);
    if (!state || !group.contains(state.layer)) {
      const layer = doc.createElement('span');
      layer.className = 'bt-magnetic-layer';
      layer.setAttribute('aria-hidden', 'true');
      const clip = cards ? doc.createElement('span') : null;
      if (clip) {
        clip.className = 'bt-magnetic-clip';
        clip.setAttribute('aria-hidden', 'true');
        clip.append(layer);
      }
      group.append(clip || layer);
      state = { layer, clip };
      states.set(group, state);
    }
    const { layer, clip } = state;
    const base = group.getBoundingClientRect();
    const { x, y, width, height } = box(group, item, base);
    if (width <= 0 || height <= 0) { hide(true); return; }
    if (clip) {
      clip.style.width = group.scrollWidth + 'px';
      clip.style.height = group.scrollHeight + 'px';
      clip.style.clipPath = `path("${cardClip(group, base)}")`;
    }
    if (first || snap) {
      layer.setAttribute('data-bt-snap', '');
    } else {
      layer.removeAttribute('data-bt-snap');
    }
    layer.style.width = width + 'px';
    layer.style.height = height + 'px';
    layer.style.borderRadius = win.getComputedStyle(item).borderRadius;
    layer.style.transform = `translate(${x}px, ${y}px)`;
    layer.style.opacity = '1';
    group.setAttribute('data-bt-active', '');
    active = { group, item, layer };
  }

  function refresh() {
    if (!active || frame) return;
    frame = win.requestAnimationFrame(() => {
      frame = 0;
      if (active?.item.isConnected) show(active.item, true);
      else hide(true);
    });
  }

  const on = (target, type, fn, options = {}) =>
    target.addEventListener(type, fn, { ...options, signal: controller.signal });
  on(root, 'pointerover', e => {
    if (e.pointerType === 'touch' || !hover.matches || e.buttons) return;
    if (active && e.target.closest?.(itemSelector) === active.item) {
      win.clearTimeout(gapTimer);
      return;
    }
    show(e.target);
  });
  on(root, 'pointerout', e => { if (active && !active.group.contains(e.relatedTarget)) hide(); });
  on(root, 'focusin', e => { if (e.target.matches?.(':focus-visible')) show(e.target); });
  on(root, 'focusout', e => { if (active && !active.group.contains(e.relatedTarget)) hide(); });
  on(root, 'pointerdown', e => {
    if (e.pointerType === 'touch' || e.target.closest?.('[data-bt-drag]')) hide(true);
    if (e.target.closest?.('[data-bt-drag]')) dragged = true;
  });
  on(root, 'dragstart', () => { dragged = true; hide(true); });
  on(win, 'pointerup', () => { dragged = false; });
  on(win, 'pointercancel', () => { dragged = false; });
  on(win, 'dragend', () => { dragged = false; });
  on(win, 'blur', () => { dragged = false; hide(true); });
  on(win, 'resize', refresh);
  on(win, 'scroll', refresh, { capture: true, passive: true });
  on(reduced, 'change', () => { if (reduced.matches) hide(true); });

  return () => {
    hide(true);
    controller.abort();
    if (frame) win.cancelAnimationFrame(frame);
    for (const { layer, clip } of states.values()) (clip || layer).remove();
    states.clear();
  };
}

installMagneticHighlight(document.body);
})();
