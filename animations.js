/**
 * ============================================================================
 * محرك الحركة الخفيف والآمن (Compositor-only Scroll Reveal + Stagger + Hero)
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
  if (reducedMotion) return;

  // تفعيل حركات دخول الهيرو المتتابعة فوراً
  const heroStage = document.querySelector(".hero-stage");
  if (heroStage) {
    heroStage.classList.add("hero-animate");
    const metricCells = heroStage.querySelectorAll(".metric-ledger-cell");
    metricCells.forEach((cell, idx) => {
      cell.style.setProperty("--stagger-index", String(Math.min(idx, 6)));
    });
  }

  if (!("IntersectionObserver" in window)) return;

  // العناصر المنفردة التي تظهر عند التمرير
  const singleRevealSelectors = [
    ".section-header-editorial",
    ".principal-portrait-plate",
    ".principal-manifesto-card",
    ".admissions-workbench",
    ".observatory-workbench",
    ".fb-live-telemetry-bar",
    ".fb-latest-spotlight",
    ".fb-archive-column",
    ".compass-toolbar",
    ".live-bell-card",
    ".qureo-quick-stepper",
    ".org-hierarchy-box",
    ".teachers-toolbar",
    ".location-master-card",
    ".faq-block-wrap",
    ".footer-top-grid > *"
  ];

  // المجموعات التي تظهر عناصرها بتتابع زمني (Stagger)
  const staggerGroupSelectors = [
    ".vision-pillars-ledger .v-pillar-row",
    ".portals-featured-grid .portal-spotlight",
    ".portals-ledger-list .portal-ledger-row",
    ".moments-bento-grid .bento-moment",
    ".honors-showcase-strip .honor-ledger-card",
    ".org-tier-deputies .org-deputy-card",
    ".faculty-ledger-grid .faculty-card",
    ".faq-accordion-list .faq-item",
    ".archive-list-stack > *"
  ];

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
  );

  const registerElement = (el, staggerIndex = 0) => {
    if (!el || el.dataset.animBound === "1") return;
    el.dataset.animBound = "1";
    el.style.setProperty("--stagger-index", String(Math.min(staggerIndex, 8)));
    el.classList.add("reveal-ready");
    observer.observe(el);
  };

  const scanAndBind = (root = document) => {
    singleRevealSelectors.forEach((selector) => {
      root.querySelectorAll(selector).forEach((el, idx) => {
        const isFooterCol = selector === ".footer-top-grid > *";
        registerElement(el, isFooterCol ? idx : 0);
      });
    });

    staggerGroupSelectors.forEach((selector) => {
      const nodes = root.querySelectorAll(selector);
      nodes.forEach((el, idx) => {
        registerElement(el, idx);
      });
    });
  };

  scanAndBind(document);

  // مراقبة الحاويات الديناميكية (تصفية المنصات، المعلمين، وأرشيف فيسبوك) لإعادة تشغيل التتابع بنعومة
  if ("MutationObserver" in window) {
    const dynamicContainers = ["portalsGrid", "teachersGrid", "newsArchiveStack", "fbLatestSpotlight"];

    dynamicContainers.forEach((id) => {
      const container = document.getElementById(id);
      if (!container) return;

      const mutationObserver = new MutationObserver(() => {
        const items = container.querySelectorAll(
          ".portal-spotlight, .portal-ledger-row, .faculty-card, .archive-post-card, .spotlight-card-shell, article, a, button"
        );

        let staggerCount = 0;
        items.forEach((el) => {
          if (el.closest(".portals-featured-grid, .portals-ledger-list, .faculty-ledger-grid, .archive-list-stack") || el.parentElement === container) {
            if (el.dataset.animBound !== "1") {
              el.dataset.animBound = "1";
              el.style.setProperty("--stagger-index", String(Math.min(staggerCount, 8)));
              staggerCount += 1;
              el.classList.add("reveal-ready");
              requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                  el.classList.add("is-visible");
                });
              });
            }
          }
        });
      });

      mutationObserver.observe(container, { childList: true, subtree: false });
    });
  }
})();
