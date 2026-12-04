/**
 * ============================================================================
 * محرك الحركة الخفيف والآمن (Compositor-only Scroll Reveal + Scroll Progress)
 * يحترم تفضيل تقليل الحركة prefers-reduced-motion بالكامل
 * ============================================================================
 */
(() => {
  const barEl = document.getElementById("scrollProgressBar");
  const supportsTimeline =
    typeof CSS !== "undefined" &&
    typeof CSS.supports === "function" &&
    CSS.supports("animation-timeline", "scroll()");

  if (barEl && !supportsTimeline) {
    const updateScrollProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      barEl.style.transform = `scaleX(${progress})`;
    };
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    updateScrollProgress();
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion || !("IntersectionObserver" in window)) return;

  const targets = document.querySelectorAll(
    ".section-header-editorial, .principal-manifesto-card, .observatory-workbench, .fb-latest-spotlight, .fb-archive-column, .location-master-card"
  );

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
  );

  targets.forEach((el) => {
    el.classList.add("reveal-ready");
    observer.observe(el);
  });
})();
