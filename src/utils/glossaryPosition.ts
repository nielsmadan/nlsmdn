export type Rect = {
  top: number;
  bottom: number;
  left: number;
  width: number;
};

export type Size = {
  width: number;
  height: number;
};

export type PopoverPosition = {
  top: number;
  left: number;
  arrowLeft: number;
  placement: "top" | "bottom";
};

const GAP = 10;
const MARGIN = 12;
const ARROW_INSET = 16;

export const computePopoverPosition = (
  anchor: Rect,
  popover: Size,
  viewport: Size,
): PopoverPosition => {
  const spaceAbove = anchor.top - MARGIN;
  const spaceBelow = viewport.height - anchor.bottom - MARGIN;
  const fitsAbove = spaceAbove >= popover.height + GAP;
  const placement: "top" | "bottom" =
    fitsAbove || spaceAbove >= spaceBelow ? "top" : "bottom";

  const rawTop =
    placement === "top"
      ? anchor.top - popover.height - GAP
      : anchor.bottom + GAP;
  const maxTop = Math.max(MARGIN, viewport.height - popover.height - MARGIN);
  const top = Math.min(Math.max(rawTop, MARGIN), maxTop);

  const anchorCenter = anchor.left + anchor.width / 2;
  const maxLeft = Math.max(MARGIN, viewport.width - popover.width - MARGIN);
  const left = Math.min(
    Math.max(anchorCenter - popover.width / 2, MARGIN),
    maxLeft,
  );

  const minArrow = Math.min(ARROW_INSET, popover.width / 2);
  const maxArrow = Math.max(minArrow, popover.width - ARROW_INSET);
  const arrowLeft = Math.min(Math.max(anchorCenter - left, minArrow), maxArrow);

  return { top, left, arrowLeft, placement };
};
