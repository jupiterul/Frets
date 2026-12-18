(function () {
    function ensureBottomBar() {
        if (document.querySelector(".sys-bottom-bar")) return;
        const bar = document.createElement("div");
        bar.className = "sys-bottom-bar";
        bar.setAttribute("aria-hidden", "true");
        document.body.appendChild(bar);
    }

    function toHexOrFallback(val, fallback) {
        if (!val || typeof val !== "string") return fallback;
        const t = val.trim();
        if (t.startsWith("rgba(") || t.startsWith("hsla(") || t.startsWith("var(")) {
            return fallback;
        }
        return t;
    }

    function syncThemeColor() {
        if (typeof window.syncSiteThemeColorMeta === "function") {
            window.syncSiteThemeColorMeta();
            return;
        }
        const meta = document.querySelector('meta[name="theme-color"]');
        if (!meta) return;
        const cs = getComputedStyle(document.documentElement);
        const bodyBg = toHexOrFallback(cs.getPropertyValue("--bg-body"), "#05051a");
        const headerBg = toHexOrFallback(cs.getPropertyValue("--bg-header"), bodyBg);
        meta.setAttribute("content", headerBg || bodyBg);
    }

    function init() {
        ensureBottomBar();
        syncThemeColor();
        const obs = new MutationObserver(syncThemeColor);
        obs.observe(document.documentElement, { attributes: true, attributeFilter: ["style"] });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
