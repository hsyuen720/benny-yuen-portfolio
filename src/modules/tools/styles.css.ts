import { style } from "@vanilla-extract/css";

import { breakpoint, colors } from "~/styles/theme.css";

export const inner = style({
  display: "flex",
  flexDirection: "column",
  gap: "40px",
});

// Heading on the left, figure on the right; the figure wraps under it on phones
export const header = style({
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "24px 48px",
});

export const figure = style({
  width: "100%",
  maxWidth: "240px",
});

export const columns = style({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
  gap: "0 40px",
  // Stacked on phones, the list closes with a hairline like the other lists
  "@media": {
    [`(max-width: ${breakpoint})`]: { borderBottom: `1px solid ${colors.line}` },
  },
});

export const column = style({
  display: "flex",
  flexDirection: "column",
  gap: "4px",
  padding: "18px 0",
  borderTop: `1px solid ${colors.line}`,
});
