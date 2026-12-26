import { computePopoverPosition, type Rect } from "@/utils/glossaryPosition";
import type { GlossaryLink } from "@/utils/remarkGlossary";

const POPOVER_ID = "glossary-popover";
const CLOSE_DELAY_MS = 120;

let popoverEl: HTMLSpanElement | null = null;
let textEl: HTMLSpanElement | null = null;
let activeTerm: HTMLElement | null = null;
let pinned = false;
let closeTimer: number | null = null;
let rafId: number | null = null;
let activeRectIndex = 0;

const ensurePopover = (): HTMLSpanElement => {
  if (popoverEl) return popoverEl;

  const el = document.createElement("span");
  el.id = POPOVER_ID;
  el.className = "glossary-popover";
  el.hidden = true;

  const text = document.createElement("span");
  text.className = "glossary-popover-text";

  const arrow = document.createElement("span");
  arrow.className = "glossary-popover-arrow";
  arrow.setAttribute("aria-hidden", "true");

  el.append(text, arrow);

  popoverEl = el;
  textEl = text;
  return el;
};

const renderDefinition = (
  text: HTMLSpanElement,
  definition: string,
  encodedLinks?: string,
): void => {
  if (!encodedLinks) {
    text.textContent = definition;
    return;
  }

  const links: GlossaryLink[] = JSON.parse(encodedLinks);
  const content: (string | HTMLAnchorElement)[] = [];
  let cursor = 0;
  for (const { start, end, href, title } of links) {
    const link = document.createElement("a");
    link.href = href;
    link.textContent = definition.slice(start, end);
    if (title) link.title = title;
    content.push(definition.slice(cursor, start), link);
    cursor = end;
  }
  text.replaceChildren(...content, definition.slice(cursor));
};

const clearCloseTimer = (): void => {
  if (closeTimer !== null) {
    window.clearTimeout(closeTimer);
    closeTimer = null;
  }
};

const getVisibleRects = (term: HTMLElement): DOMRect[] =>
  Array.from(term.getClientRects()).filter((r) => r.width > 0 && r.height > 0);

const resolveRectIndex = (
  term: HTMLElement,
  point: { x: number; y: number } | null,
): number => {
  if (!point) return 0;
  const rects = getVisibleRects(term);
  if (rects.length <= 1) return 0;
  const index = rects.findIndex(
    (r) =>
      point.x >= r.left &&
      point.x <= r.right &&
      point.y >= r.top &&
      point.y <= r.bottom,
  );
  return Math.max(0, index);
};

const getAnchorRect = (term: HTMLElement, rectIndex: number): Rect => {
  const rects = getVisibleRects(term);
  if (rects.length <= 1) {
    return term.getBoundingClientRect();
  }
  return rects[rectIndex] ?? rects[0];
};

const positionPopover = (): void => {
  if (!activeTerm || !popoverEl || popoverEl.hidden) return;
  if (!activeTerm.isConnected) {
    closePopover();
    return;
  }

  const anchor = getAnchorRect(activeTerm, activeRectIndex);
  const viewport = {
    width: document.documentElement.clientWidth,
    height: window.innerHeight,
  };

  if (anchor.bottom < 0 || anchor.top > viewport.height) {
    closePopover();
    return;
  }

  const rect = popoverEl.getBoundingClientRect();
  const pos = computePopoverPosition(
    anchor,
    { width: rect.width, height: rect.height },
    viewport,
  );

  popoverEl.dataset.placement = pos.placement;
  popoverEl.style.top = `${pos.top}px`;
  popoverEl.style.left = `${pos.left}px`;
  popoverEl.style.setProperty("--glossary-arrow-left", `${pos.arrowLeft}px`);
};

const closePopover = (): void => {
  clearCloseTimer();
  if (rafId !== null) {
    window.cancelAnimationFrame(rafId);
    rafId = null;
  }
  if (activeTerm) {
    activeTerm.setAttribute("aria-expanded", "false");
    activeTerm.removeAttribute("aria-describedby");
    delete activeTerm.dataset.open;
    activeTerm = null;
  }
  pinned = false;
  activeRectIndex = 0;
  if (popoverEl) {
    popoverEl.hidden = true;
    delete popoverEl.dataset.visible;
  }
};

const openPopover = (
  term: HTMLElement,
  shouldPin: boolean,
  point: { x: number; y: number } | null = null,
): void => {
  const { glossary: definition, glossaryLinks } = term.dataset;
  if (!definition) return;

  clearCloseTimer();

  if (activeTerm && activeTerm !== term) {
    activeTerm.setAttribute("aria-expanded", "false");
    activeTerm.removeAttribute("aria-describedby");
    delete activeTerm.dataset.open;
  }

  const popover = ensurePopover();
  if (activeTerm !== term && textEl) {
    renderDefinition(textEl, definition, glossaryLinks);
    popover.setAttribute("role", glossaryLinks ? "group" : "tooltip");
    if (glossaryLinks) term.after(popover);
    else document.body.appendChild(popover);
  }

  activeTerm = term;
  pinned = shouldPin;
  activeRectIndex = resolveRectIndex(term, point);

  term.setAttribute("aria-expanded", "true");
  term.setAttribute("aria-describedby", POPOVER_ID);
  term.dataset.open = "true";

  popover.hidden = false;
  positionPopover();
  popover.dataset.visible = "true";
};

const scheduleClose = (): void => {
  clearCloseTimer();
  closeTimer = window.setTimeout(() => {
    closePopover();
  }, CLOSE_DELAY_MS);
};

const scheduleReposition = (): void => {
  if (!activeTerm || rafId !== null) return;
  rafId = window.requestAnimationFrame(() => {
    rafId = null;
    positionPopover();
  });
};

const findTerm = (target: EventTarget | null): HTMLElement | null =>
  target instanceof Element
    ? target.closest<HTMLElement>(".glossary-term")
    : null;

const isInsidePopover = (target: EventTarget | null): boolean =>
  Boolean(popoverEl && target instanceof Node && popoverEl.contains(target));

document.addEventListener("pointerover", (event) => {
  if (event.pointerType !== "mouse") return;

  if (isInsidePopover(event.target)) {
    clearCloseTimer();
    return;
  }

  const term = findTerm(event.target);
  if (!term) return;

  clearCloseTimer();
  if (pinned && activeTerm !== term) return;

  if (activeTerm !== term) {
    openPopover(term, false, { x: event.clientX, y: event.clientY });
  }
});

document.addEventListener("pointerout", (event) => {
  if (event.pointerType !== "mouse" || !activeTerm || pinned) return;
  if (isInsidePopover(document.activeElement)) return;

  const leavingActive =
    (event.target instanceof Node && activeTerm.contains(event.target)) ||
    isInsidePopover(event.target);
  if (!leavingActive) return;

  const next = event.relatedTarget;
  if (
    (next instanceof Node && activeTerm.contains(next)) ||
    isInsidePopover(next)
  ) {
    return;
  }

  scheduleClose();
});

document.addEventListener("pointerdown", (event) => {
  if (!activeTerm) return;
  if (findTerm(event.target) || isInsidePopover(event.target)) return;
  closePopover();
});

document.addEventListener("click", (event) => {
  const term = findTerm(event.target);
  if (term) {
    if (activeTerm === term && pinned) {
      closePopover();
    } else {
      openPopover(term, true, { x: event.clientX, y: event.clientY });
    }
    return;
  }

  if (activeTerm && !isInsidePopover(event.target)) {
    closePopover();
  }
});

document.addEventListener("focusin", (event) => {
  if (isInsidePopover(event.target)) {
    clearCloseTimer();
    return;
  }
  const term = findTerm(event.target);
  if (!term?.matches(":focus-visible")) return;
  if (pinned || activeTerm === term) return;
  openPopover(term, false);
});

document.addEventListener("focusout", (event) => {
  if (!activeTerm || (pinned && !isInsidePopover(event.target))) return;
  const next = event.relatedTarget;
  if (
    (next instanceof Node && activeTerm.contains(next)) ||
    isInsidePopover(next)
  ) {
    return;
  }
  closePopover();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && activeTerm) {
    if (isInsidePopover(event.target)) activeTerm.focus();
    closePopover();
    return;
  }

  if (event.key === "Enter" || event.key === " ") {
    const term = findTerm(event.target);
    if (!term) return;
    event.preventDefault();
    if (activeTerm === term && pinned) {
      closePopover();
    } else {
      openPopover(term, true);
    }
  }
});

window.addEventListener("scroll", scheduleReposition, { passive: true });
window.addEventListener("resize", scheduleReposition, { passive: true });
document.addEventListener("astro:before-swap", closePopover);
