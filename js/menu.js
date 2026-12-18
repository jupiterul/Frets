function initHeaderMenu() {
    const header = document.querySelector(".site-header");
    const toggleBtn = document.getElementById("headerActionBtn");
    const closeBtn = document.getElementById("headerDropCloseBtn");
    const dropMenu = document.getElementById("headerDropMenu");
    const backdrop = document.getElementById("headerDropBackdrop");

    const gamemodesBtn = document.getElementById("menuGamemodesBtn");
    const gamemodesSubmenu = document.getElementById("headerGamemodesSubmenu");
    const gamemodeTriggers = document.querySelectorAll("[data-card-trigger]");

    const contactBtn = document.getElementById("menuContactBtn");

    if (!header || !toggleBtn || !dropMenu) return;

    function setDropMenuOpen(isOpen) {
        header.classList.toggle("is-menu-open", isOpen);
        dropMenu.setAttribute("aria-hidden", String(!isOpen));
        toggleBtn.setAttribute("aria-expanded", String(isOpen));
        if (backdrop) backdrop.hidden = !isOpen;
    }

    function toggleSubSection(btn, panel) {
        if (!btn || !panel) return;
        const willOpen = panel.hidden;
        panel.hidden = !willOpen;
        btn.setAttribute("aria-expanded", String(willOpen));
    }

    toggleBtn.addEventListener("click", e => {
        e.stopPropagation();
        const isOpen = !header.classList.contains("is-menu-open");
        setDropMenuOpen(isOpen);
    });

    closeBtn?.addEventListener("click", () => setDropMenuOpen(false));
    backdrop?.addEventListener("click", () => setDropMenuOpen(false));

    gamemodesBtn?.addEventListener("click", e => {
        e.stopPropagation();
        toggleSubSection(gamemodesBtn, gamemodesSubmenu);
    });

    const triggerToMode = {
        practicemodebutton: "practice",
        timedmodebutton: "timed",
        "3modebutton": "whatnote",
        "4modebutton": "allpositions",
        "5modebutton": "eartrainer",
        "6modebutton": "whatinterval",
        "7modebutton": "findinterval",
        "8modebutton": "earinterval",
        interval: "whatinterval",
        whatinterval: "whatinterval",
        findinterval: "findinterval",
        earinterval: "earinterval",
        practice: "practice",
        timed: "timed",
        whatnote: "whatnote",
        allpositions: "allpositions",
        eartrainer: "eartrainer"
    };

    function resolveModeFromButton(btn) {
        const raw = (
            btn.dataset.cardTrigger ||
            btn.dataset.mode ||
            btn.dataset.gamemode ||
            ""
        ).trim().toLowerCase();

        if (triggerToMode[raw]) return triggerToMode[raw];

        const label = (btn.textContent || "").trim().toLowerCase();
        if (label.includes("practice")) return "practice";
        if (label.includes("timed")) return "timed";
        if (label.includes("what note")) return "whatnote";
        if (label.includes("all positions")) return "allpositions";
        if (label.includes("ear trainer")) return "eartrainer";
        if (label.includes("what interval")) return "whatinterval";
        if (label.includes("find the interval")) return "findinterval";
        if (label.includes("ear interval")) return "earinterval";

        return null;
    }

    dropMenu.addEventListener("click", e => {
        const btn = e.target.closest("button, [data-card-trigger], [data-mode], [data-gamemode]");
        if (!btn) return;
        if (btn.id === "menuGamemodesBtn" || btn.id === "headerDropCloseBtn" || btn.id === "menuThemesBtn" || btn.id === "menuContactBtn") {
            return;
        }

        const modeName = resolveModeFromButton(btn);
        if (!modeName) return;

        e.preventDefault();
        e.stopPropagation();
        setDropMenuOpen(false);

        if (typeof window.openGameMode === "function") {
            window.openGameMode(modeName);
        } else if (typeof entermode === "function") {
            entermode(modeName);
        }
    });

    contactBtn?.addEventListener("click", () => {
        setDropMenuOpen(false);
        document.getElementById("contactbutton")?.click();
    });

    document.addEventListener("keydown", e => {
        if (e.key === "Escape" && header.classList.contains("is-menu-open")) {
            setDropMenuOpen(false);
        }
    });
}