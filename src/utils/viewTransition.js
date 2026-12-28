export const runViewTransition = (updateCallback) => {
  if (
    typeof document !== "undefined" &&
    typeof document.startViewTransition === "function" &&
    !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  ) {
    try {
      document.startViewTransition(() => {
        updateCallback();
      });
      return;
    } catch {
      // Fallback below
    }
  }
  updateCallback();
};
