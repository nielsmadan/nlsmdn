import { describe, expect, test } from "bun:test";
import { computePopoverPosition } from "./glossaryPosition";

describe("computePopoverPosition", () => {
  test("centers above the anchor when there is space", () => {
    const pos = computePopoverPosition(
      { top: 200, bottom: 220, left: 300, width: 80 },
      { width: 200, height: 60 },
      { width: 1000, height: 800 },
    );
    expect(pos).toEqual({
      placement: "top",
      top: 130,
      left: 240,
      arrowLeft: 100,
    });
  });

  test("flips below the anchor near the top edge", () => {
    const pos = computePopoverPosition(
      { top: 40, bottom: 60, left: 300, width: 80 },
      { width: 200, height: 60 },
      { width: 1000, height: 800 },
    );
    expect(pos).toEqual({
      placement: "bottom",
      top: 70,
      left: 240,
      arrowLeft: 100,
    });
  });

  test("clamps left near the left viewport edge and keeps the arrow on the term", () => {
    const pos = computePopoverPosition(
      { top: 200, bottom: 220, left: 20, width: 40 },
      { width: 280, height: 60 },
      { width: 375, height: 700 },
    );
    expect(pos.left).toBe(12);
    expect(pos.arrowLeft).toBe(28);
  });

  test("clamps right near the right viewport edge and keeps the arrow on the term", () => {
    const pos = computePopoverPosition(
      { top: 200, bottom: 220, left: 315, width: 40 },
      { width: 280, height: 60 },
      { width: 375, height: 700 },
    );
    expect(pos.left).toBe(83);
    expect(pos.arrowLeft).toBe(252);
  });
});
