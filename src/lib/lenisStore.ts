import type Lenis from "lenis";

// Shared handle to the single Lenis instance App.tsx creates, so other
// components can drive scroll the same way user input does instead of
// fighting it with native scrollIntoView/scrollTo.
export const lenisRef: { current: Lenis | null } = { current: null };
