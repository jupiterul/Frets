const contactpopupbg = document.getElementById("contactpopupbg");
const contactpopupclosebutton = document.getElementById("contactpopupclosebutton");
const contactbutton = document.getElementById("contactbutton");
const soundonoffbutton = document.getElementById("soundonoffbutton");
const quote = document.getElementById("quote");
const quoteauthor = document.getElementById("quoteauthor");
const quotearea = document.getElementById("quotearea");
const particles = document.getElementById("particles");
const menu = document.getElementById("menucards");

let soundtoggle = true;

contactbutton?.addEventListener("click", () => contactpopupbg?.classList.add("open"));
contactpopupclosebutton?.addEventListener("click", () => contactpopupbg?.classList.remove("open"));
contactpopupbg?.addEventListener("click", event => {
    if (event.target === contactpopupbg) contactpopupbg.classList.remove("open");
});
document.addEventListener("keydown", event => {
    if (event.key === "Escape") contactpopupbg?.classList.remove("open");
});

soundonoffbutton?.addEventListener("click", () => {
    soundtoggle = !soundtoggle;
    if (typeof audioContext !== "undefined" && audioContext.state === "suspended") {
        audioContext.resume();
    }
    if (typeof audioContext !== "undefined" && typeof masterGain !== "undefined") {
        masterGain.gain.cancelScheduledValues(audioContext.currentTime);
        masterGain.gain.setTargetAtTime(soundtoggle ? 1 : 0, audioContext.currentTime, 0.01);
    }
    soundonoffbutton.textContent = soundtoggle ? "sound: on" : "sound: off";
    soundonoffbutton.classList.toggle("muted", !soundtoggle);
});

/* --- Carusel meniu --- */
let cards = [];
let active = 0;
let loop;
let resume;

const offsetIndex = (i, delta) => {
    if (!cards.length) return 0;
    return (((i + delta) % cards.length) + cards.length) % cards.length;
};

const nextIndex = i => offsetIndex(i, 1);
const prevIndex = i => offsetIndex(i, -1);

function isMobileCarousel() {
    return window.matchMedia("(max-width: 918px)").matches;
}

function draw() {
    if (!cards.length) return;

    if (isMobileCarousel()) {
        const left = prevIndex(active);
        const right = nextIndex(active);

        cards.forEach((card, i) => {
            card.classList.remove("center", "left-1", "left-2", "right-1", "right-2", "left", "right", "back");
            if (i === active) card.classList.add("center");
            else if (i === left) card.classList.add("left");
            else if (i === right) card.classList.add("right");
            else card.classList.add("back");
        });
        return;
    }

    const left2 = offsetIndex(active, -2);
    const left1 = offsetIndex(active, -1);
    const right1 = offsetIndex(active, 1);
    const right2 = offsetIndex(active, 2);

    cards.forEach((card, i) => {
        card.classList.remove("center", "left-1", "left-2", "right-1", "right-2", "left", "right", "back");

        if (i === active) card.classList.add("center");
        else if (i === left1) card.classList.add("left-1");
        else if (i === left2) card.classList.add("left-2");
        else if (i === right1) card.classList.add("right-1");
        else if (i === right2) card.classList.add("right-2");
        else card.classList.add("back");
    });
}

function moveRight() { active = nextIndex(active); draw(); }
function moveLeft() { active = prevIndex(active); draw(); }

function togglequotes() {
    if (!quotearea || typeof mainmenu === "undefined" || !mainmenu) return;
    quotearea.style.display = mainmenu.style.display === "none" ? "none" : "block";
}

function selectCard(card) {
    const idx = cards.indexOf(card);
    if (idx === -1) return;
    pause();

    if (idx !== active) {
        active = idx;
        draw();
        return;
    }

    const modeByButtonId = {
        practicemodebutton: "practice",
        timedmodebutton: "timed",
        "3modebutton": "whatnote",
        "4modebutton": "allpositions",
        "5modebutton": "eartrainer",
        "6modebutton": "whatinterval",
        "7modebutton": "findinterval",
        "8modebutton": "earinterval"
    };

    const chosenMode = modeByButtonId[card.id];
    if (chosenMode) {
        if (typeof window.openGameMode === "function") {
            window.openGameMode(chosenMode);
        } else if (typeof entermode === "function") {
            entermode(chosenMode);
        }
        togglequotes();
    }
}

let startX = 0;
let startY = 0;
let currentX = 0;
let isDragging = false;
let wasDragged = false;
let isVerticalScroll = false;
let pressedCard = null;
const DRAG_THRESHOLD = 10;

function pause() {
    clearInterval(loop);
    clearTimeout(resume);
    resume = setTimeout(start, 3500);
}

function start() {
    clearInterval(loop);
    loop = setInterval(() => {
        if (typeof gamemode === "undefined" || gamemode === null) moveRight();
    }, 3000);
}

let lastPointer = { x: null, y: null };

function clearCardHover() {
    cards.forEach(c => c.classList.remove("hovered"));
}

function syncCardHover(clientX = lastPointer.x, clientY = lastPointer.y) {
    if (clientX === null || clientY === null) return;

    const hitCard = cards.find(c => {
        if (c.classList.contains("back")) return false;
        const r = c.getBoundingClientRect();
        return clientX >= r.left && clientX <= r.right && clientY >= r.top && clientY <= r.bottom;
    });

    cards.forEach(c => {
        c.classList.toggle("hovered", c === hitCard);
    });
}

if (menu) {
    [...menu.querySelectorAll(".cardbutton")].forEach(c => c.replaceWith(c.cloneNode(true)));
    cards = [...menu.querySelectorAll(".cardbutton")];

    menu.addEventListener("pointerdown", event => {
        if (event.pointerType === "mouse" && event.button !== 0) return;

        pressedCard = event.target.closest(".cardbutton");
        pause();

        startX = event.clientX;
        startY = event.clientY;
        currentX = startX;
        isDragging = true;
        wasDragged = false;
        isVerticalScroll = false;
        menu.setPointerCapture(event.pointerId);
    });

    menu.addEventListener("pointermove", event => {
        lastPointer = { x: event.clientX, y: event.clientY };

        if (!isDragging) {
            syncCardHover(event.clientX, event.clientY);
            return;
        }

        currentX = event.clientX;
        const distanceX = currentX - startX;
        const distanceY = event.clientY - startY;

        if (!isVerticalScroll && Math.abs(distanceY) > DRAG_THRESHOLD && Math.abs(distanceY) > Math.abs(distanceX)) {
            isVerticalScroll = true;
            pressedCard = null;
            isDragging = false;
            menu.classList.remove("dragging");
            menu.style.setProperty("--drag-x", "0px");
            if (menu.hasPointerCapture(event.pointerId)) {
                menu.releasePointerCapture(event.pointerId);
            }
            return;
        }

        if (Math.abs(distanceX) > 3) {
            wasDragged = true;
            menu.classList.add("dragging");
        }

        if (wasDragged) {
            menu.style.setProperty("--drag-x", `${Math.max(-100, Math.min(100, distanceX))}px`);
        }
    });

    function stopDragging(event) {
        if (!isDragging) return;

        if (event?.pointerId !== undefined && menu.hasPointerCapture(event.pointerId)) {
            menu.releasePointerCapture(event.pointerId);
        }

        isDragging = false;
        menu.classList.remove("dragging");
        const distanceX = currentX - startX;

        if (!isVerticalScroll) {
            if (wasDragged && Math.abs(distanceX) > 25) {
                if (distanceX < 0) moveRight();
                else moveLeft();
            } else if (pressedCard) {
                selectCard(pressedCard);
            }
        }

        menu.style.setProperty("--drag-x", "0px");
        pressedCard = null;
        wasDragged = false;
        isVerticalScroll = false;
    }

    menu.addEventListener("pointerup", stopDragging);
    menu.addEventListener("pointercancel", stopDragging);
    menu.addEventListener("wheel", pause, { passive: true });
    menu.addEventListener("touchstart", pause, { passive: true });

    menu.addEventListener("pointerleave", () => {
        lastPointer = { x: null, y: null };
        clearCardHover();
    });

    cards.forEach(c => {
        c.addEventListener("transitionend", event => {
            if (event.propertyName === "transform") {
                syncCardHover();
            }
        });
    });

    window.addEventListener("resize", draw, { passive: true });
}

/* --- Citate & particule --- */
let currentquote = -1;

function changequote() {
    if (!quote || !quoteauthor || typeof QUOTES === "undefined" || !QUOTES.length) return;

    let idx;
    do {
        idx = Math.floor(Math.random() * QUOTES.length);
    } while (idx === currentquote && QUOTES.length > 1);

    currentquote = idx;
    quote.style.opacity = 0;

    setTimeout(() => {
        quote.textContent = `"${QUOTES[currentquote].text}"`;
        quoteauthor.textContent = `— ${QUOTES[currentquote].author}`;
        quote.style.opacity = 1;
    }, 400);
}

function initParticles() {
    if (!particles) return;
    particles.innerHTML = "";

    const paletteShifts = [0, 35, -28, 65, -45];
    const totalStars = 95;

    for (let i = 0; i < totalStars; i++) {
        const star = document.createElement("span");
        star.classList.add("star");

        const isHeroStar = i < 12;
        const depth = isHeroStar ? 1 : (i % 3 === 0 ? 0.65 : 0.35);
        const size = isHeroStar
            ? Math.random() * 2.4 + 2.8
            : Math.random() * 1.9 + 0.8;

        const baseOpacity = isHeroStar
            ? Math.random() * 0.45 + 0.35
            : Math.random() * 0.55 + 0.15;

        const hueShift = paletteShifts[i % paletteShifts.length];
        const duration = isHeroStar
            ? Math.random() * 18 + 16
            : Math.random() * 28 + 22;

        star.style.setProperty("--left", `${Math.random() * 100}%`);
        star.style.setProperty("--top", `${Math.random() * 100}%`);
        star.style.setProperty("--size", `${size.toFixed(2)}px`);
        star.style.setProperty("--opacity", baseOpacity.toFixed(2));
        star.style.setProperty("--glow", `${(size * (isHeroStar ? 4.5 : 3)).toFixed(1)}px`);
        star.style.setProperty("--duration", `${duration.toFixed(1)}s`);
        star.style.setProperty("--pulse-duration", `${(Math.random() * 7 + 5).toFixed(1)}s`);
        star.style.setProperty("--delay", `${(Math.random() * -40).toFixed(1)}s`);
        star.style.setProperty("--drift", `${((Math.random() - 0.5) * 110).toFixed(1)}px`);
        star.style.setProperty("--depth", depth.toFixed(2));
        star.style.setProperty("--hue-shift", `${hueShift}deg`);

        particles.appendChild(star);
    }
}

/* Mișcare continuă + paralaxă foarte fină la cursor */
(function initAmbientMotion() {
    if (!particles) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = null;

    function onPointerMove(e) {
        if (prefersReducedMotion.matches) return;
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        targetX = -nx * 14;
        targetY = -ny * 10;
    }

    function step(now) {
        if (prefersReducedMotion.matches) {
            particles.style.setProperty("--px", "0px");
            particles.style.setProperty("--py", "0px");
            particles.style.setProperty("--ambient-hue", "0deg");
            rafId = requestAnimationFrame(step);
            return;
        }

        const slowHue = Math.sin(now * 0.00018) * 24;
        const idleDriftX = Math.cos(now * 0.00025) * 6;
        const idleDriftY = Math.sin(now * 0.0002) * 5;

        currentX += (targetX + idleDriftX - currentX) * 0.04;
        currentY += (targetY + idleDriftY - currentY) * 0.04;

        particles.style.setProperty("--px", `${currentX.toFixed(2)}px`);
        particles.style.setProperty("--py", `${currentY.toFixed(2)}px`);
        particles.style.setProperty("--ambient-hue", `${slowHue.toFixed(1)}deg`);

        rafId = requestAnimationFrame(step);
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", () => {
        if (document.hidden && rafId) {
            cancelAnimationFrame(rafId);
            rafId = null;
        } else if (!document.hidden && !rafId) {
            rafId = requestAnimationFrame(step);
        }
    });

    rafId = requestAnimationFrame(step);
})();