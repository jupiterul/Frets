const selectednote = document.getElementById("selectednote");
const scoredisplay = document.getElementById("score");
const highscoredisplay = document.getElementById("highscore");
const timedscoredisplay = document.getElementById("timedscore");
const timedhighscoredisplay = document.getElementById("timedhighscore");
const randomnotedisplay = document.getElementById("randomnotedisplay");
const startbutton = document.getElementById("startbutton");
const answer = document.getElementById("answer");
const timerdisplay = document.getElementById("timer");
const practicemode = document.getElementById("practicemode");
const practicemodetitle = document.getElementById("practicemodetitle");
const timedmode = document.getElementById("timedmode");
const timedmodetitle = document.getElementById("timedmodetitle");
const fretboardrangearea = document.getElementById("fretboardrangearea");
const gamemodearea = document.getElementById("gamemodearea");
const fretboardscroll = document.getElementById("fretboardscroll");
const mainmenu = document.getElementById("mainmenu");
const logohomebutton = document.getElementById("logohomebutton");
const whatnotechoices = document.getElementById("whatnotechoices");
const sharpModeBtn = document.getElementById("sharpModeBtn");
const flatModeBtn = document.getElementById("flatModeBtn");
const resetbutton = document.getElementById("resetbutton");

const intervalmode = document.getElementById("intervalmode");
const intervaldirectionarea = document.getElementById("intervaldirectionarea");
const intervaldirectionSelect = document.getElementById("intervaldirection");
const intervalnote1El = document.getElementById("intervalnote1");
const intervalnote2El = document.getElementById("intervalnote2");
const intervalchoicesEl = document.getElementById("intervalchoices");
const intervalfeedbackEl = document.getElementById("intervalfeedback");

const INTERVALS = [
    { semitones: 1, name: "m2" },
    { semitones: 2, name: "M2" },
    { semitones: 3, name: "m3" },
    { semitones: 4, name: "M3" },
    { semitones: 5, name: "P4" },
    { semitones: 6, name: "b5" },
    { semitones: 7, name: "P5" },
    { semitones: 8, name: "m6" },
    { semitones: 9, name: "M6" },
    { semitones: 10, name: "m7" },
    { semitones: 11, name: "M7" },
    { semitones: 12, name: "8" }
];

const DIRECTIONS = [
    { value: "ascending", label: "Ascending" },
    { value: "descending", label: "Descending" },
    { value: "both", label: "Both" }
];

const MODE_DISPLAY_TITLES = {
    timed: "Timed Notes",
    allpositions: "All positions of a note",
    eartrainer: "Ear Note Trainer",
    earinterval: "Interval ear training",
    findinterval: "Find the interval"
};

const STANDARD_OPEN_MIDI = [64, 59, 55, 50, 45, 40];
const SCALE_BOX_FRET_SPAN = 4;

let highscore = 0;
let score = 0;
let allposHighscore = Number(localStorage.getItem(MODES.allpositions.hsKey)) || 0;
let allposScore = 0;
let intervalHighscore = Number(localStorage.getItem(MODES.interval?.hsKey || MODES.whatinterval?.hsKey || "highscore_interval")) || 0;
let intervalScore = 0;
let findIntervalHighscore = Number(localStorage.getItem(MODES.findinterval?.hsKey || "highscore_findinterval")) || 0;
let findIntervalScore = 0;
let earIntervalHighscore = Number(localStorage.getItem(MODES.earinterval?.hsKey || "highscore_earinterval")) || 0;
let earIntervalScore = 0;

let intervalDirection = normalizeIntervalDirection(intervaldirectionSelect?.value || "both");
let selectedIntervalSemitones = new Set(INTERVALS.map(i => i.semitones));
let intervalFilterContainerEl = null;
let intervalHintEl = null;
let intervalDirectionBarEl = null;
let intervalRoundDirectionEl = null;
let currentIntervalRound = null;
let intervalAnswered = false;
let intervalAudioTimeouts = [];

let randomnote = 0;
let notecount = {};
let usednotepositions = [];

let timeLeft = TIMED_DURATION;
let timedInterval = null;
let wrongResetTimeout = null;
let nextRoundTimeout = null;
let feedbackTimeout = null;

let gamestarted = false;
let gamemode = null;

let whatnoteTargetCell = null;
let whatnoteTargetNote = null;
let allposFoundCount = 0;
let allposTotalCount = 0;
let eartrainerTargetCell = null;

function syncModeLabelsInUI() {
    const labelReplacements = [
        { match: "find the interval - not working for the moment", replacement: "Find the interval" },
        { match: "find the interval — not working for the moment", replacement: "Find the interval" },
        { match: "ear trainer", replacement: "Ear Note Trainer" },
        { match: "timed mode", replacement: "Timed Notes" },
        { match: "all positions", replacement: "All positions of a note" },
        { match: "ear interval", replacement: "Interval ear training" }
    ];

    const candidates = [
        document.getElementById("findinterval"),
        document.getElementById("findintervalbtn"),
        document.getElementById("7modebutton"),
        document.querySelector('[data-mode="findinterval"]'),
        document.querySelector('[data-card-trigger="7modebutton"]'),
        ...document.querySelectorAll("button, a, .mode-btn, .menu-btn, .header-sub-btn")
    ].filter(Boolean);

    candidates.forEach(el => {
        const text = (el.textContent || "").trim();
        const lower = text.toLowerCase();
        const id = (el.id || "").toLowerCase();
        const dataMode = (el.dataset?.mode || "").toLowerCase();
        const trigger = (el.dataset?.cardTrigger || "").toLowerCase();

        if (
            id.includes("findinterval") ||
            id === "7modebutton" ||
            dataMode === "findinterval" ||
            trigger === "7modebutton" ||
            lower.startsWith("find the interval")
        ) {
            el.disabled = false;
            el.removeAttribute("aria-disabled");
            el.style.opacity = "";
            el.style.cursor = "pointer";
            if (
                lower === "find the interval - not working for the moment" ||
                lower === "find the interval — not working for the moment"
            ) {
                el.textContent = "Find the interval";
            }
        }

        const matched = labelReplacements.find(item => lower === item.match);
        if (matched) {
            el.textContent = matched.replacement;
        }
    });
}

function enableFindIntervalElementsInUI() {
    syncModeLabelsInUI();
}

function isIntervalFamilyMode(modeName = gamemode) {
    return (
        modeName === "interval" ||
        modeName === "whatinterval" ||
        modeName === "findinterval" ||
        modeName === "earinterval"
    );
}

function isChoiceIntervalMode(modeName = gamemode) {
    return (
        modeName === "interval" ||
        modeName === "whatinterval" ||
        modeName === "earinterval"
    );
}

function getIntervalModeTitle(modeName) {
    if (MODE_DISPLAY_TITLES[modeName]) return MODE_DISPLAY_TITLES[modeName];
    if (modeName === "whatinterval" || modeName === "interval") return "What interval is that?";
    return MODES[modeName]?.title || "";
}

function getDirectionButtonLabel(dirValue, modeName = gamemode) {
    if (modeName === "earinterval" && dirValue === "both") {
        return "Combined";
    }
    return DIRECTIONS.find(d => d.value === dirValue)?.label || dirValue;
}

function applyActiveButtonStyle(btn, active) {
    btn.classList.toggle("is-active", active);
    btn.classList.remove("selected");
    btn.setAttribute("aria-pressed", String(active));

    if (active) {
        btn.style.backgroundColor = "var(--accent)";
        btn.style.color = "var(--text-white)";
        btn.style.borderColor = "var(--accent)";
    } else {
        btn.style.backgroundColor = "var(--bg-surface)";
        btn.style.color = "var(--text-primary)";
        btn.style.borderColor = "var(--accent)";
    }
}

function clearIntervalAudioTimeouts() {
    intervalAudioTimeouts.forEach(id => clearTimeout(id));
    intervalAudioTimeouts = [];
}

function playSingleFretPosition(pos) {
    if (!pos) return;
    const sIdx = Number(pos.s);
    const fIdx = Number(pos.f);
    if (fIdx <= 0) return;
    if (typeof playnote === "function" && typeof getNoteFrequency === "function") {
        playnote(getNoteFrequency(sIdx, fIdx), sIdx, fIdx);
    }
}

function playIntervalPair(pos1, pos2, delayMs = 340, simultaneous = false) {
    clearIntervalAudioTimeouts();
    if (simultaneous) {
        if (pos1) playSingleFretPosition(pos1);
        if (pos2) playSingleFretPosition(pos2);
        return;
    }
    if (pos1) {
        playSingleFretPosition(pos1);
    }
    if (pos2) {
        const t = setTimeout(() => {
            playSingleFretPosition(pos2);
        }, pos1 ? delayMs : 0);
        intervalAudioTimeouts.push(t);
    }
}

function normalizeIntervalDirection(dir) {
    const val = String(dir || "").toLowerCase();
    if (val === "ascending" || val === "descending" || val === "both") return val;
    if (val === "combined") return "both";
    return "both";
}

function formatDirectionLabel(dir) {
    return dir === "descending" ? "Descending" : "Ascending";
}

function ensureIntervalRoundDirectionEl() {
    if (intervalRoundDirectionEl && intervalRoundDirectionEl.isConnected) {
        return intervalRoundDirectionEl;
    }

    const el = document.createElement("div");
    el.id = "intervalrounddirection";
    el.className = "interval-round-direction";
    el.style.display = "none";
    el.style.clear = "both";
    el.style.textAlign = "center";
    el.style.margin = "4px auto 12px";
    el.style.fontWeight = "700";
    el.style.fontSize = "14px";
    el.style.color = "var(--text-white)";

    const anchor = getIntervalChoiceContainer();
    if (randomnotedisplay && randomnotedisplay.parentNode && anchor && anchor.parentNode === randomnotedisplay.parentNode) {
        randomnotedisplay.parentNode.insertBefore(el, randomnotedisplay.nextSibling);
    } else if (anchor && anchor.parentNode) {
        anchor.parentNode.insertBefore(el, anchor);
    } else if (intervalmode) {
        intervalmode.appendChild(el);
    } else if (gamemodearea) {
        gamemodearea.appendChild(el);
    }

    intervalRoundDirectionEl = el;
    return el;
}

function updateBothDirectionIndicator(chosenDir) {
    const el = ensureIntervalRoundDirectionEl();
    if (!el) return;
    const prefDir = normalizeIntervalDirection(intervaldirectionSelect?.value || intervalDirection);
    if (gamemode === "earinterval" && gamestarted && prefDir === "both") {
        el.style.display = "block";
        el.textContent = "Combined";
        return;
    }
    const show = isIntervalFamilyMode() && gamestarted && prefDir === "both" && Boolean(chosenDir);
    if (!show) {
        el.style.display = "none";
        el.textContent = "";
        return;
    }
    el.style.display = "block";
    el.textContent = formatDirectionLabel(chosenDir);
}

function getPositionMidi(sIdx, fIdx) {
    if (typeof getNoteFrequency === "function") {
        const freq = getNoteFrequency(sIdx, fIdx);
        if (typeof freq === "number" && Number.isFinite(freq) && freq > 0) {
            return 69 + 12 * Math.log2(freq / 440);
        }
    }
    return (STANDARD_OPEN_MIDI[sIdx] ?? 60) + Number(fIdx);
}

function getDescendingSemitones(pos1, pos2) {
    if (!pos1 || !pos2) return null;
    const rawDiff = Math.abs(Math.round(pos1.midi - pos2.midi));
    const mod12 = rawDiff % 12;
    const complement = mod12 === 0 ? 12 : (12 - mod12);
    if (complement < 1 || complement > 12) return null;
    return complement;
}

function getAscendingSemitones(pos1, pos2) {
    if (!pos1 || !pos2) return null;
    const diff = Math.round(pos2.midi - pos1.midi);
    if (diff < 1 || diff > 12) return null;
    return diff;
}

function getCombinedSemitones(pos1, pos2) {
    if (!pos1 || !pos2) return null;
    const diff = Math.abs(Math.round(pos2.midi - pos1.midi));
    if (diff < 1 || diff > 12) return null;
    return diff;
}

function getStepsBetweenPositions(pos1, pos2, direction) {
    if (direction === "combined") {
        return getCombinedSemitones(pos1, pos2);
    }
    return direction === "descending"
        ? getDescendingSemitones(pos1, pos2)
        : getAscendingSemitones(pos1, pos2);
}

function getIntervalBySemitones(diffSemitones) {
    const rounded = Math.round(Math.abs(Number(diffSemitones)));
    const wrapped = rounded > 12 ? (((rounded - 1) % 12) + 1) : rounded;
    return INTERVALS.find(item => item.semitones === wrapped) || INTERVALS[0];
}

function ensureIntervalDirectionBar() {
    if (intervalDirectionBarEl && intervalDirectionBarEl.isConnected) {
        return intervalDirectionBarEl;
    }

    const bar = document.createElement("div");
    bar.id = "intervaldirectionbar";
    bar.className = "interval-direction-bar";
    bar.style.display = "none";
    bar.style.flexWrap = "wrap";
    bar.style.justifyContent = "center";
    bar.style.gap = "6px";
    bar.style.width = "98%";
    bar.style.maxWidth = "960px";
    bar.style.margin = "14px auto 8px";

    const hintEl = ensureIntervalHint();
    if (hintEl && hintEl.parentNode) {
        hintEl.parentNode.insertBefore(bar, hintEl);
    } else if (intervaldirectionarea) {
        intervaldirectionarea.appendChild(bar);
    } else if (gamemodearea) {
        gamemodearea.appendChild(bar);
    }

    intervalDirectionBarEl = bar;
    return bar;
}

function renderIntervalDirectionControls() {
    const show = isIntervalFamilyMode() && !gamestarted;
    if (intervaldirectionarea) {
        intervaldirectionarea.style.display = show ? "" : "none";
    }

    if (intervaldirectionSelect) {
        const existingValues = new Set([...intervaldirectionSelect.options].map(o => o.value));
        DIRECTIONS.forEach(d => {
            if (!existingValues.has(d.value)) {
                const opt = document.createElement("option");
                opt.value = d.value;
                opt.textContent = getDirectionButtonLabel(d.value);
                intervaldirectionSelect.appendChild(opt);
            } else {
                const existingOpt = [...intervaldirectionSelect.options].find(o => o.value === d.value);
                if (existingOpt) existingOpt.textContent = getDirectionButtonLabel(d.value);
            }
        });
        intervaldirectionSelect.value = intervalDirection;
        intervaldirectionSelect.style.display = show ? "" : "none";
    }

    const bar = ensureIntervalDirectionBar();
    if (!bar) return;
    if (!show) {
        bar.style.display = "none";
        bar.innerHTML = "";
        return;
    }

    bar.style.display = "flex";
    bar.innerHTML = "";

    DIRECTIONS.forEach(d => {
        const isActive = intervalDirection === d.value;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "whatnote-btn interval-dir-btn";
        btn.textContent = getDirectionButtonLabel(d.value);
        applyActiveButtonStyle(btn, isActive);

        btn.addEventListener("click", () => {
            if (gamestarted) return;
            intervalDirection = normalizeIntervalDirection(d.value);
            if (intervaldirectionSelect) {
                intervaldirectionSelect.value = intervalDirection;
            }
            renderIntervalDirectionControls();
        });

        bar.appendChild(btn);
    });
}

function getPoolOfActiveIntervals() {
    const chosen = INTERVALS.filter(item => selectedIntervalSemitones.has(item.semitones));
    return chosen.length > 0 ? chosen : INTERVALS;
}

function ensureIntervalHint() {
    if (intervalHintEl && intervalHintEl.isConnected) {
        return intervalHintEl;
    }

    const hint = document.createElement("p");
    hint.id = "intervalselecthint";
    hint.style.display = "none";
    hint.style.margin = "6px auto 4px";
    hint.style.textAlign = "center";
    hint.style.fontSize = "12px";
    hint.style.color = "var(--text-muted)";
    hint.textContent = "Pick which intervals you want to get in this round:";

    const filterArea = ensureIntervalFilterContainer();
    if (filterArea && filterArea.parentNode) {
        filterArea.parentNode.insertBefore(hint, filterArea);
    } else if (gamemodearea) {
        gamemodearea.appendChild(hint);
    }

    intervalHintEl = hint;
    return hint;
}

function ensureIntervalFilterContainer() {
    if (intervalFilterContainerEl && intervalFilterContainerEl.isConnected) {
        return intervalFilterContainerEl;
    }

    const existing = document.getElementById("intervalfilterarea");
    if (existing) {
        intervalFilterContainerEl = existing;
        return existing;
    }

    const anchor = getIntervalChoiceContainer();
    const el = document.createElement("div");
    el.id = "intervalfilterarea";
    el.className = "interval-filter-area";
    el.style.display = "none";
    el.style.flexWrap = "wrap";
    el.style.justifyContent = "center";
    el.style.gap = "6px";
    el.style.width = "98%";
    el.style.maxWidth = "960px";
    el.style.margin = "6px auto 10px";

    if (anchor && anchor.parentNode) {
        anchor.parentNode.insertBefore(el, anchor);
    } else if (intervalmode) {
        intervalmode.appendChild(el);
    } else if (gamemodearea) {
        gamemodearea.appendChild(el);
    }

    intervalFilterContainerEl = el;
    return el;
}

function renderIntervalFilterControls() {
    const container = ensureIntervalFilterContainer();
    const hint = ensureIntervalHint();
    if (!container) return;

    const showFilter = isIntervalFamilyMode() && !gamestarted;
    container.style.display = showFilter ? "flex" : "none";
    if (hint) {
        hint.style.display = showFilter ? "block" : "none";
    }
    if (!showFilter) {
        container.innerHTML = "";
        return;
    }

    container.innerHTML = "";

    const allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.className = "whatnote-btn";
    allBtn.textContent = "All";
    const allSelected = selectedIntervalSemitones.size === INTERVALS.length;
    applyActiveButtonStyle(allBtn, allSelected);
    allBtn.addEventListener("click", () => {
        if (gamestarted) return;
        selectedIntervalSemitones = new Set(INTERVALS.map(i => i.semitones));
        renderIntervalFilterControls();
    });
    container.appendChild(allBtn);

    INTERVALS.forEach(item => {
        const isActive = selectedIntervalSemitones.has(item.semitones);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "whatnote-btn interval-filter-btn";
        btn.textContent = item.name;
        applyActiveButtonStyle(btn, isActive);

        btn.addEventListener("click", () => {
            if (gamestarted) return;
            if (selectedIntervalSemitones.has(item.semitones)) {
                if (selectedIntervalSemitones.size > 1) {
                    selectedIntervalSemitones.delete(item.semitones);
                }
            } else {
                selectedIntervalSemitones.add(item.semitones);
            }
            renderIntervalFilterControls();
        });

        container.appendChild(btn);
    });
}

function syncIntervalChoiceVisibility() {
    const container = getIntervalChoiceContainer();
    if (!container) return;
    if (isIntervalFamilyMode()) {
        container.style.display = (gamestarted && isChoiceIntervalMode()) ? "flex" : "none";
    }
}

function syncIntervalSetupControls() {
    renderIntervalDirectionControls();
    renderIntervalFilterControls();
    syncIntervalChoiceVisibility();
    updateBothDirectionIndicator(currentIntervalRound?.direction || null);
}

function getIntervalChoiceContainer() {
    return whatnotechoices || intervalchoicesEl;
}

function resetIntervalStageUI() {
    clearIntervalAudioTimeouts();
    currentIntervalRound = null;
    intervalAnswered = false;
    if (intervalnote1El) intervalnote1El.textContent = "";
    if (intervalnote2El) intervalnote2El.textContent = "";
    if (intervalchoicesEl) intervalchoicesEl.innerHTML = "";
    if (intervalfeedbackEl) intervalfeedbackEl.textContent = "";
    if (intervalRoundDirectionEl) {
        intervalRoundDirectionEl.style.display = "none";
        intervalRoundDirectionEl.textContent = "";
    }
    if (isIntervalFamilyMode()) {
        if (whatnotechoices) whatnotechoices.innerHTML = "";
        if (selectednote) selectednote.innerHTML = "";
    }
    syncIntervalSetupControls();
}

function getFretboardCell(stringIdx, fretIdx) {
    if (fretIdx <= 0) return null;
    if (typeof fretboard === "undefined" || !fretboard) return null;
    return fretboard.querySelector(`div[data-string="${stringIdx}"][data-fret="${fretIdx}"]`);
}

function getAllValidFretboardPositions() {
    const positions = [];
    if (typeof fretboard !== "undefined" && fretboard && Array.isArray(fretboardmatrix)) {
        fretboard.querySelectorAll("div[data-string][data-fret]").forEach(cell => {
            const s = Number(cell.dataset.string);
            const f = Number(cell.dataset.fret);
            if (!Number.isInteger(s) || !Number.isInteger(f) || f <= 0) return;
            const noteName = fretboardmatrix[s]?.[f];
            if (!noteName) return;
            const noteIdx = getNoteIndex(noteName);
            const midi = getPositionMidi(s, f);
            positions.push({ cell, s, f, noteIdx, midi, key: `${s}:${f}` });
        });
    }
    return positions;
}

function buildIntervalRoundFromScratch(activePool, direction, { limitToBox = true } = {}) {
    const allPos = getAllValidFretboardPositions();
    if (!allPos.length) {
        const fallback = activePool[0];
        return {
            pos1: null,
            pos2: null,
            semitones: fallback.semitones,
            intervalName: fallback.name,
            direction
        };
    }

    const shuffledIntervals = [...activePool].sort(() => Math.random() - 0.5);
    const shuffledStarts = [...allPos].sort(() => Math.random() - 0.5);

    const getSteps = (startPos, cand) => getStepsBetweenPositions(startPos, cand, direction);

    if (limitToBox) {
        for (const iv of shuffledIntervals) {
            for (const startPos of shuffledStarts) {
                const matches = allPos.filter(cand => {
                    if (cand.key === startPos.key) return false;
                    if (getSteps(startPos, cand) !== iv.semitones) return false;
                    return Math.abs(cand.f - startPos.f) <= SCALE_BOX_FRET_SPAN && Math.abs(cand.s - startPos.s) <= 2;
                });

                if (matches.length) {
                    const picked2 = matches[Math.floor(Math.random() * matches.length)];
                    return {
                        pos1: startPos,
                        pos2: picked2,
                        semitones: iv.semitones,
                        intervalName: iv.name,
                        direction
                    };
                }
            }
        }
    }

    for (const iv of shuffledIntervals) {
        for (const startPos of shuffledStarts) {
            const matches = allPos.filter(cand => {
                if (cand.key === startPos.key) return false;
                return getSteps(startPos, cand) === iv.semitones;
            });

            if (matches.length) {
                const picked2 = matches[Math.floor(Math.random() * matches.length)];
                return {
                    pos1: startPos,
                    pos2: picked2,
                    semitones: iv.semitones,
                    intervalName: iv.name,
                    direction
                };
            }
        }
    }

    for (const startPos of shuffledStarts) {
        const matches = allPos.filter(cand => {
            if (cand.key === startPos.key) return false;
            return getSteps(startPos, cand) !== null;
        });

        if (matches.length) {
            const picked2 = matches[Math.floor(Math.random() * matches.length)];
            const realSteps = getSteps(startPos, picked2);
            const foundIv = getIntervalBySemitones(realSteps);
            return {
                pos1: startPos,
                pos2: picked2,
                semitones: foundIv.semitones,
                intervalName: foundIv.name,
                direction
            };
        }
    }

    const fallback = shuffledIntervals[0];
    return {
        pos1: shuffledStarts[0],
        pos2: null,
        semitones: fallback.semitones,
        intervalName: fallback.name,
        direction
    };
}

function renderIntervalButtons() {
    const container = getIntervalChoiceContainer();
    if (!container) return;
    container.innerHTML = "";
    const showChoices = gamestarted && isChoiceIntervalMode();
    container.style.display = showChoices ? "flex" : "none";
    if (!showChoices) return;

    INTERVALS.forEach(item => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "whatnote-btn interval-btn";
        btn.textContent = item.name;
        btn.dataset.semitones = String(item.semitones);
        btn.addEventListener("click", () => {
            if (!gamestarted || !currentIntervalRound || intervalAnswered) return;
            if (gamemode === "interval" || gamemode === "whatinterval") {
                handleIntervalChoiceAnswer(item.semitones);
            } else if (gamemode === "earinterval") {
                handleEarIntervalChoiceAnswer(item.semitones);
            }
        });
        container.appendChild(btn);
    });
}

function setupIntervalRound() {
    clearTimeout(nextRoundTimeout);
    clearIntervalAudioTimeouts();
    if (typeof resetfretboard === "function") {
        resetfretboard();
    }

    intervalAnswered = false;
    const activePool = getPoolOfActiveIntervals();
    const prefDir = normalizeIntervalDirection(intervaldirectionSelect?.value || intervalDirection);
    const chosenDir = prefDir === "both"
        ? (Math.random() < 0.5 ? "ascending" : "descending")
        : prefDir;

    const { pos1, pos2, semitones, intervalName } = buildIntervalRoundFromScratch(activePool, chosenDir, { limitToBox: true });

    const cell1 = pos1 ? getFretboardCell(pos1.s, pos1.f) || pos1.cell : null;
    const cell2 = pos2 ? getFretboardCell(pos2.s, pos2.f) || pos2.cell : null;

    if (cell1) {
        cell1.textContent = "1";
        cell1.classList.add("selected");
    }
    if (cell2) {
        cell2.textContent = "?";
        cell2.classList.add("selected");
        if (typeof scrollFretboardToCell === "function") {
            scrollFretboardToCell(cell2, true);
        }
    }

    currentIntervalRound = {
        note1Idx: pos1?.noteIdx ?? 0,
        note2Idx: pos2?.noteIdx ?? 0,
        semitones,
        intervalName,
        direction: chosenDir,
        pos1,
        pos2
    };

    if (intervalnote1El) intervalnote1El.textContent = "";
    if (intervalnote2El) intervalnote2El.textContent = "";
    if (intervalfeedbackEl) intervalfeedbackEl.textContent = "";
    if (randomnotedisplay) {
        randomnotedisplay.style.display = "none";
        randomnotedisplay.style.marginTop = "";
        randomnotedisplay.textContent = "";
    }
    if (selectednote) {
        selectednote.innerHTML = "";
    }

    syncIntervalSetupControls();
    renderIntervalButtons();
}

function handleIntervalChoiceAnswer(pickedSemitones) {
    if (!gamestarted || !currentIntervalRound || intervalAnswered) return;
    intervalAnswered = true;

    const round = currentIntervalRound;
    const isCorrect = Number(pickedSemitones) === Number(round.semitones);
    const intervalLabel = round.intervalName;

    const cell2 = round.pos2
        ? (getFretboardCell(round.pos2.s, round.pos2.f) || round.pos2.cell)
        : null;

    if (cell2) {
        cell2.classList.remove("selected", "wrong");
        cell2.classList.add(isCorrect ? "selected" : "wrong");
        cell2.textContent = intervalLabel;
    }

    playIntervalPair(round.pos1, round.pos2, 340, false);

    clearTimeout(nextRoundTimeout);

    if (isCorrect) {
        intervalScore++;
        saveHighscoreIfNeeded();
        updateCurrentScoreDisplay("Keep going!");
        showmessage(`RIGHT (${intervalLabel})`, 950);

        nextRoundTimeout = setTimeout(() => {
            if (gamestarted && (gamemode === "interval" || gamemode === "whatinterval")) {
                setupIntervalRound();
            }
        }, 950);
    } else {
        setActiveScore(0);
        saveHighscoreIfNeeded();
        updateCurrentScoreDisplay("Try again!");
        showmessage(`WRONG (${intervalLabel})`, 1250);

        nextRoundTimeout = setTimeout(() => {
            if (gamestarted && (gamemode === "interval" || gamemode === "whatinterval")) {
                setupIntervalRound();
            }
        }, 1250);
    }
}

/* --- Find the interval --- */
function setupFindIntervalRound() {
    clearTimeout(nextRoundTimeout);
    clearIntervalAudioTimeouts();
    if (typeof resetfretboard === "function") {
        resetfretboard();
    }

    intervalAnswered = false;
    const activePool = getPoolOfActiveIntervals();
    const prefDir = normalizeIntervalDirection(intervaldirectionSelect?.value || intervalDirection);
    const chosenDir = prefDir === "both"
        ? (Math.random() < 0.5 ? "ascending" : "descending")
        : prefDir;

    const { pos1, pos2, semitones, intervalName } = buildIntervalRoundFromScratch(activePool, chosenDir, { limitToBox: true });
    const cell1 = pos1 ? getFretboardCell(pos1.s, pos1.f) || pos1.cell : null;

    if (cell1) {
        cell1.textContent = "1";
        cell1.classList.add("selected");
        if (typeof scrollFretboardToCell === "function") {
            scrollFretboardToCell(cell1, true);
        }
    }

    currentIntervalRound = {
        note1Idx: pos1?.noteIdx ?? 0,
        note2Idx: pos2?.noteIdx ?? 0,
        semitones,
        intervalName,
        direction: chosenDir,
        pos1,
        pos2
    };

    const rootLabel = formatNoteName(pos1?.noteIdx ?? 0);
    if (randomnotedisplay) {
        randomnotedisplay.style.display = "block";
        randomnotedisplay.style.marginTop = "";
        randomnotedisplay.textContent = `Find ${intervalName} from ${rootLabel}`;
    }
    if (selectednote) {
        selectednote.innerHTML = "";
    }

    syncIntervalSetupControls();
    renderIntervalButtons();
    playSingleFretPosition(pos1);
}

function handleFindIntervalFretClick(sIdx, fIdx, cellEl) {
    if (!gamestarted || gamemode !== "findinterval" || !currentIntervalRound || intervalAnswered) return;
    const round = currentIntervalRound;
    if (!round.pos1) return;

    if (round.pos1.s === sIdx && round.pos1.f === fIdx) {
        playSingleFretPosition(round.pos1);
        return;
    }

    const clickedMidi = getPositionMidi(sIdx, fIdx);
    const clickedNoteIdx = getNoteIndex(fretboardmatrix?.[sIdx]?.[fIdx]);
    const clickedPos = { cell: cellEl, s: sIdx, f: fIdx, noteIdx: clickedNoteIdx, midi: clickedMidi, key: `${sIdx}:${fIdx}` };

    playnote(getNoteFrequency(sIdx, fIdx), sIdx, fIdx);

    const steps = getStepsBetweenPositions(round.pos1, clickedPos, round.direction);
    const isCorrect = Number(steps) === Number(round.semitones);
    intervalAnswered = true;

    const targetCell = round.pos2
        ? (getFretboardCell(round.pos2.s, round.pos2.f) || round.pos2.cell)
        : null;

    const clickedIntervalName = steps ? getIntervalBySemitones(steps).name : round.intervalName;

    if (cellEl) {
        cellEl.classList.remove("selected", "wrong");
        cellEl.classList.add(isCorrect ? "selected" : "wrong");
        cellEl.textContent = isCorrect ? round.intervalName : clickedIntervalName;
    }

    if (!isCorrect && targetCell && targetCell !== cellEl) {
        targetCell.classList.remove("selected", "wrong");
        targetCell.classList.add("selected");
        targetCell.textContent = round.intervalName;
    }

    playIntervalPair(round.pos1, isCorrect ? clickedPos : (round.pos2 || clickedPos), 340, false);

    clearTimeout(nextRoundTimeout);

    if (isCorrect) {
        findIntervalScore++;
        saveHighscoreIfNeeded();
        updateCurrentScoreDisplay("Keep going!");
        showmessage(`RIGHT (${round.intervalName})`, 950);

        nextRoundTimeout = setTimeout(() => {
            if (gamestarted && gamemode === "findinterval") {
                setupFindIntervalRound();
            }
        }, 950);
    } else {
        setActiveScore(0);
        saveHighscoreIfNeeded();
        updateCurrentScoreDisplay("Try again!");
        const ansNote = formatNoteName(round.note2Idx);
        showmessage(`WRONG — ${round.intervalName} is ${ansNote}`, 1250);

        nextRoundTimeout = setTimeout(() => {
            if (gamestarted && gamemode === "findinterval") {
                setupFindIntervalRound();
            }
        }, 1250);
    }
}

/* --- Interval ear training --- */
function setupEarIntervalRound() {
    clearTimeout(nextRoundTimeout);
    clearIntervalAudioTimeouts();
    if (typeof resetfretboard === "function") {
        resetfretboard();
    }

    intervalAnswered = false;
    const activePool = getPoolOfActiveIntervals();
    const prefDir = normalizeIntervalDirection(intervaldirectionSelect?.value || intervalDirection);
    const isCombined = prefDir === "both";
    const buildDir = isCombined ? "combined" : prefDir;
    const chosenDir = isCombined ? "combined" : prefDir;

    const { pos1, pos2, semitones, intervalName } = buildIntervalRoundFromScratch(activePool, buildDir, { limitToBox: false });
    const cell1 = pos1 ? getFretboardCell(pos1.s, pos1.f) || pos1.cell : null;

    if (cell1) {
        cell1.textContent = "1";
        cell1.classList.add("selected");
        if (typeof scrollFretboardToCell === "function") {
            scrollFretboardToCell(cell1, true);
        }
    }

    currentIntervalRound = {
        note1Idx: pos1?.noteIdx ?? 0,
        note2Idx: pos2?.noteIdx ?? 0,
        semitones,
        intervalName,
        direction: chosenDir,
        simultaneous: isCombined,
        pos1,
        pos2
    };

    if (randomnotedisplay) {
        randomnotedisplay.style.display = "block";
        randomnotedisplay.style.marginTop = "";
        randomnotedisplay.textContent = isCombined ? "Listen to the combined notes" : "Listen to the interval";
    }
    if (selectednote) {
        selectednote.innerHTML = "";
    }

    syncIntervalSetupControls();
    renderIntervalButtons();
    playIntervalPair(pos1, pos2, 360, isCombined);
}

function handleEarIntervalChoiceAnswer(pickedSemitones) {
    if (!gamestarted || gamemode !== "earinterval" || !currentIntervalRound || intervalAnswered) return;
    intervalAnswered = true;

    const round = currentIntervalRound;
    const isCorrect = Number(pickedSemitones) === Number(round.semitones);
    const intervalLabel = round.intervalName;

    const cell2 = round.pos2
        ? (getFretboardCell(round.pos2.s, round.pos2.f) || round.pos2.cell)
        : null;

    if (cell2) {
        cell2.classList.remove("selected", "wrong");
        cell2.classList.add(isCorrect ? "selected" : "wrong");
        cell2.textContent = intervalLabel;
        if (typeof scrollFretboardToCell === "function") {
            scrollFretboardToCell(cell2, true);
        }
    }

    playIntervalPair(round.pos1, round.pos2, 340, Boolean(round.simultaneous));

    clearTimeout(nextRoundTimeout);

    if (isCorrect) {
        earIntervalScore++;
        saveHighscoreIfNeeded();
        updateCurrentScoreDisplay("Keep going!");
        showmessage(`RIGHT (${intervalLabel})`, 1050);

        nextRoundTimeout = setTimeout(() => {
            if (gamestarted && gamemode === "earinterval") {
                setupEarIntervalRound();
            }
        }, 1050);
    } else {
        setActiveScore(0);
        saveHighscoreIfNeeded();
        updateCurrentScoreDisplay("Try again!");
        showmessage(`WRONG (${intervalLabel})`, 1350);

        nextRoundTimeout = setTimeout(() => {
            if (gamestarted && gamemode === "earinterval") {
                setupEarIntervalRound();
            }
        }, 1350);
    }
}

function resetNoteCounts() {
    notecount = {};
    for (let i = 0; i < 12; i++) {
        notecount[i] = 0;
    }
}

function updateAccidentalToggleUI() {
    const isFlat = accidentalMode === "flat";
    if (sharpModeBtn) {
        sharpModeBtn.classList.toggle("is-active", !isFlat);
        sharpModeBtn.setAttribute("aria-pressed", String(!isFlat));
    }
    if (flatModeBtn) {
        flatModeBtn.classList.toggle("is-active", isFlat);
        flatModeBtn.setAttribute("aria-pressed", String(isFlat));
    }
}

function refreshNotesOnScreen() {
    if (typeof fretboard !== "undefined" && fretboard && Array.isArray(fretboardmatrix) && fretboardmatrix.length > 0) {
        fretboard.querySelectorAll("div[data-string][data-fret]").forEach(cell => {
            const s = Number(cell.dataset.string);
            const f = Number(cell.dataset.fret);
            const txt = cell.textContent.trim();
            if (!txt || txt === "?" || txt === "1") return;
            if (INTERVALS.some(iv => iv.name === txt)) return;
            if (fretboardmatrix[s] && fretboardmatrix[s][f] !== undefined) {
                cell.textContent = formatNoteName(fretboardmatrix[s][f]);
            }
        });
    }

    if (randomnotedisplay && randomnotedisplay.style.display !== "none") {
        if (gamemode === "practice" || gamemode === "timed" || gamemode === "allpositions") {
            randomnotedisplay.textContent = formatNoteName(randomnote);
        } else if (gamemode === "findinterval" && currentIntervalRound?.pos1) {
            const rootLabel = formatNoteName(currentIntervalRound.pos1.noteIdx);
            randomnotedisplay.textContent = `Find ${currentIntervalRound.intervalName} from ${rootLabel}`;
        }
    }

    if (gamemode === "whatnote") {
        renderWhatNoteButtons();
    }
}

function setAccidentalMode(mode) {
    if (mode !== "sharp" && mode !== "flat") return;
    accidentalMode = mode;
    try {
        localStorage.setItem(ACCIDENTAL_STORAGE_KEY, accidentalMode);
    } catch (_) {}
    updateAccidentalToggleUI();
    refreshNotesOnScreen();
}

function clearTimers() {
    clearTimeout(wrongResetTimeout);
    clearTimeout(nextRoundTimeout);
    clearTimeout(feedbackTimeout);
    clearInterval(timedInterval);
    clearIntervalAudioTimeouts();
    wrongResetTimeout = null;
    nextRoundTimeout = null;
    feedbackTimeout = null;
    timedInterval = null;
}

function clearRoundState() {
    clearTimers();
    if (typeof resetfretboard === "function") {
        resetfretboard();
    }
    if (typeof scrollFretboardToCell === "function") {
        scrollFretboardToCell(null, false);
    }
    usednotepositions = [];
    randomnote = 0;
    timeLeft = TIMED_DURATION;
    if (timerdisplay) {
        timerdisplay.textContent = timeLeft;
    }
    if (selectednote) {
        selectednote.innerHTML = "";
    }
    if (answer) {
        answer.innerHTML = "";
    }
    if (randomnotedisplay) {
        randomnotedisplay.textContent = "";
        randomnotedisplay.innerHTML = "";
        randomnotedisplay.style.marginTop = "";
        randomnotedisplay.style.display = "none";
    }
    resetIntervalStageUI();
    whatnoteTargetCell = null;
    whatnoteTargetNote = null;
    allposFoundCount = 0;
    allposTotalCount = 0;
    eartrainerTargetCell = null;
}

function hideAllGameModeUI() {
    if (gamemodearea) {
        gamemodearea.style.display = "none";
        gamemodearea.classList.remove("interval-mode");
    }
    if (fretboardscroll) fretboardscroll.style.display = "";
    if (intervalmode) intervalmode.style.display = "none";
    if (intervaldirectionarea) intervaldirectionarea.style.display = "none";
    if (intervalDirectionBarEl) {
        intervalDirectionBarEl.style.display = "none";
        intervalDirectionBarEl.innerHTML = "";
    }
    if (intervalHintEl) {
        intervalHintEl.style.display = "none";
    }
    if (intervalFilterContainerEl) {
        intervalFilterContainerEl.style.display = "none";
        intervalFilterContainerEl.innerHTML = "";
    }
    if (intervalRoundDirectionEl) {
        intervalRoundDirectionEl.style.display = "none";
        intervalRoundDirectionEl.textContent = "";
    }
    if (intervalchoicesEl) intervalchoicesEl.innerHTML = "";
    if (practicemode) practicemode.style.display = "none";
    if (practicemodetitle) practicemodetitle.style.display = "none";
    if (highscoredisplay) {
        highscoredisplay.style.display = "none";
        highscoredisplay.innerHTML = "";
    }
    if (scoredisplay) {
        scoredisplay.style.display = "none";
        scoredisplay.innerHTML = "";
    }
    if (timedmode) timedmode.style.display = "none";
    if (timedmodetitle) timedmodetitle.style.display = "none";
    if (timedscoredisplay) {
        timedscoredisplay.style.display = "none";
        timedscoredisplay.innerHTML = "";
    }
    if (timedhighscoredisplay) {
        timedhighscoredisplay.style.display = "none";
        timedhighscoredisplay.innerHTML = "";
    }
    if (timerdisplay) timerdisplay.style.display = "none";
    if (typeof fretlabels !== "undefined" && fretlabels) fretlabels.style.display = "none";
    if (randomnotedisplay) {
        randomnotedisplay.style.display = "none";
        randomnotedisplay.textContent = "";
        randomnotedisplay.innerHTML = "";
    }
    if (selectednote) selectednote.innerHTML = "";
    if (answer) answer.innerHTML = "";
    if (whatnotechoices) {
        whatnotechoices.style.display = "none";
        whatnotechoices.innerHTML = "";
    }
    if (fretboardrangearea) {
        fretboardrangearea.style.display = "none";
        fretboardrangearea.classList.remove("is-visible");
    }
}

function showmessage(message, duration = DISSAPPEAR_DELAY) {
    if (!answer) return;
    answer.innerHTML = message;
    clearTimeout(feedbackTimeout);
    if (duration > 0) {
        feedbackTimeout = setTimeout(() => {
            if (answer) answer.innerHTML = "";
        }, duration);
    }
}

function getActiveScore() {
    if (gamemode === "allpositions") return allposScore;
    if (gamemode === "interval" || gamemode === "whatinterval") return intervalScore;
    if (gamemode === "findinterval") return findIntervalScore;
    if (gamemode === "earinterval") return earIntervalScore;
    return score;
}

function setActiveScore(val) {
    if (gamemode === "allpositions") {
        allposScore = val;
    } else if (gamemode === "interval" || gamemode === "whatinterval") {
        intervalScore = val;
    } else if (gamemode === "findinterval") {
        findIntervalScore = val;
    } else if (gamemode === "earinterval") {
        earIntervalScore = val;
    } else {
        score = val;
    }
}

function getActiveHighscore() {
    if (gamemode === "allpositions") return allposHighscore;
    if (gamemode === "interval" || gamemode === "whatinterval") return intervalHighscore;
    if (gamemode === "findinterval") return findIntervalHighscore;
    if (gamemode === "earinterval") return earIntervalHighscore;
    return highscore;
}

function updateHighscoreDisplay() {
    const best = getActiveHighscore();
    const html = `Your best score was: <span style="color: var(--text-white)">${best}</span>`;
    if (highscoredisplay) highscoredisplay.innerHTML = html;
    if (timedhighscoredisplay) timedhighscoredisplay.innerHTML = html;
}

function updateCurrentScoreDisplay(subtext = "Keep going!") {
    const current = getActiveScore();
    const html = `Current score: ${current}<br><span style='color:var(--text-white)'>${subtext}</span>`;
    if (gamemode === "timed") {
        if (timedscoredisplay) timedscoredisplay.innerHTML = html;
    } else {
        if (scoredisplay) scoredisplay.innerHTML = html;
    }
}

function syncHighscoresFromStorage() {
    allposHighscore = Number(localStorage.getItem(MODES.allpositions.hsKey)) || 0;
    const ivKey = MODES.interval?.hsKey || MODES.whatinterval?.hsKey || "highscore_interval";
    intervalHighscore = Number(localStorage.getItem(ivKey)) || 0;
    findIntervalHighscore = Number(localStorage.getItem(MODES.findinterval?.hsKey || "highscore_findinterval")) || 0;
    earIntervalHighscore = Number(localStorage.getItem(MODES.earinterval?.hsKey || "highscore_earinterval")) || 0;
    if (gamemode && MODES[gamemode]) {
        highscore = Number(localStorage.getItem(MODES[gamemode].hsKey)) || 0;
    }
}

function saveHighscoreIfNeeded() {
    if (!gamemode || !MODES[gamemode]) return;

    if (gamemode === "allpositions") {
        if (allposScore > allposHighscore) {
            allposHighscore = allposScore;
            localStorage.setItem(MODES.allpositions.hsKey, String(allposHighscore));
        }
    } else if (gamemode === "interval" || gamemode === "whatinterval") {
        const ivKey = MODES[gamemode]?.hsKey || MODES.interval?.hsKey || MODES.whatinterval?.hsKey || "highscore_interval";
        if (intervalScore > intervalHighscore) {
            intervalHighscore = intervalScore;
            localStorage.setItem(ivKey, String(intervalHighscore));
        }
    } else if (gamemode === "findinterval") {
        const key = MODES.findinterval?.hsKey || "highscore_findinterval";
        if (findIntervalScore > findIntervalHighscore) {
            findIntervalScore = findIntervalScore;
            localStorage.setItem(key, String(findIntervalHighscore));
        }
    } else if (gamemode === "earinterval") {
        const key = MODES.earinterval?.hsKey || "highscore_earinterval";
        if (earIntervalScore > earIntervalHighscore) {
            earIntervalScore = earIntervalScore;
            localStorage.setItem(key, String(earIntervalHighscore));
        }
    } else if (score > highscore) {
        highscore = score;
        localStorage.setItem(MODES[gamemode].hsKey, String(highscore));
    }
    updateHighscoreDisplay();
}

function scheduleWrongReset(onAfterReset = null) {
    clearTimeout(wrongResetTimeout);
    wrongResetTimeout = setTimeout(() => {
        clearRoundState();
        if (gamemode !== "timed" && randomnotedisplay) {
            randomnotedisplay.style.display = "none";
        }
        if (typeof onAfterReset === "function") {
            onAfterReset();
        }
    }, WRONG_RESET_DELAY);
}

function failRound(message, subtext) {
    showmessage(message, WRONG_RESET_DELAY);
    saveHighscoreIfNeeded();
    setActiveScore(0);
    updateCurrentScoreDisplay(subtext);
    gamestarted = false;
    syncIntervalSetupControls();
    if (startbutton) startbutton.disabled = false;
    scheduleWrongReset();
}

/* --- Mod 1: Practice --- */
function randomnotegenerating() {
    const available = [];
    for (let i = 0; i < 12; i++) {
        if ((notecount[i] || 0) < (notelimit[i] || 0)) {
            available.push(i);
        }
    }

    if (available.length === 0) {
        gamestarted = false;
        if (randomnotedisplay) {
            randomnotedisplay.style.display = "block";
            randomnotedisplay.innerHTML = "You somehow did it, congrats!";
        }
        if (startbutton) startbutton.disabled = false;
        saveHighscoreIfNeeded();
        return;
    }

    randomnote = available[Math.floor(Math.random() * available.length)];
    if (randomnotedisplay) {
        randomnotedisplay.style.display = "block";
        randomnotedisplay.innerHTML = formatNoteName(randomnote);
    }
}

function handlepracticeanswer(clickedNote, clickedString, clickedFret) {
    const clickedIdx = getNoteIndex(clickedNote);
    const displayClicked = formatNoteName(clickedNote);

    if (clickedIdx === getNoteIndex(randomnote)) {
        notecount[clickedIdx] = (notecount[clickedIdx] || 0) + 1;
        if (selectednote) {
            selectednote.innerHTML = `${displayClicked} String ${STRINGS[clickedString]}<br>Fret ${clickedFret}`;
        }
        showmessage("RIGHT");
        score++;
        saveHighscoreIfNeeded();
        updateCurrentScoreDisplay("Keep going!");
        randomnotegenerating();
    } else {
        if (selectednote) {
            selectednote.innerHTML = `${displayClicked} string ${STRINGS[clickedString]} fret ${clickedFret}`;
        }
        failRound("WRONG", "Get better :P");
    }
}

/* --- Timed Notes --- */
function starttimer() {
    clearInterval(timedInterval);
    timeLeft = TIMED_DURATION;
    if (timerdisplay) timerdisplay.textContent = timeLeft;

    timedInterval = setInterval(() => {
        timeLeft--;
        if (timerdisplay) timerdisplay.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timedInterval);
            timedInterval = null;
            gamestarted = false;
            if (startbutton) startbutton.disabled = false;
            saveHighscoreIfNeeded();
            if (randomnotedisplay) {
                randomnotedisplay.style.display = "block";
                randomnotedisplay.textContent = `Time's up! Score: ${score}`;
            }
            scheduleWrongReset();
        }
    }, 1000);
}

function handletimedanswer(event, clickedNote, clickedString, clickedFret) {
    const clickedIdx = getNoteIndex(clickedNote);
    const displayClicked = formatNoteName(clickedNote);

    if (clickedIdx === getNoteIndex(randomnote)) {
        notecount[clickedIdx] = (notecount[clickedIdx] || 0) + 1;
        if (selectednote) {
            selectednote.innerHTML = `${displayClicked} String ${STRINGS[clickedString]}<br>Fret ${clickedFret}`;
        }
        showmessage("RIGHT");
        score++;
        saveHighscoreIfNeeded();
        updateCurrentScoreDisplay("Keep going!");

        clearTimeout(nextRoundTimeout);
        nextRoundTimeout = setTimeout(() => {
            if (gamestarted && gamemode === "timed") {
                randomnote = Math.floor(Math.random() * 12);
                if (randomnotedisplay) {
                    randomnotedisplay.style.display = "block";
                    randomnotedisplay.innerHTML = formatNoteName(randomnote);
                }
            }
        }, 500);
    } else {
        if (selectednote) {
            selectednote.innerHTML = `${displayClicked} string ${STRINGS[clickedString]} fret ${clickedFret}`;
        }
        showmessage("WRONG", WRONG_RESET_DELAY);

        scheduleWrongReset(() => {
            const posKey = `${clickedString}:${clickedFret}`;
            const idx = usednotepositions.indexOf(posKey);
            if (idx !== -1) {
                usednotepositions.splice(idx, 1);
            }
            if (gamestarted && gamemode === "timed" && randomnotedisplay) {
                randomnotedisplay.style.display = "block";
                randomnotedisplay.innerHTML = formatNoteName(randomnote);
            }
        });
    }
}

/* --- Mod 3: What note is that? --- */
function renderWhatNoteButtons() {
    if (!whatnotechoices) return;
    whatnotechoices.innerHTML = "";

    const activeNotes = getActiveNotes();
    activeNotes.forEach((noteName, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "whatnote-btn";
        btn.textContent = noteName;
        btn.dataset.noteIndex = String(idx);
        btn.addEventListener("click", () => {
            if (!gamestarted || gamemode !== "whatnote" || !whatnoteTargetCell) return;
            const sIdx = Number(whatnoteTargetCell.dataset.string);
            const fIdx = Number(whatnoteTargetCell.dataset.fret);
            playnote(getNoteFrequency(sIdx, fIdx), sIdx, fIdx);
            handlewhatnoteanswer(NOTES[idx], sIdx, fIdx);
        });
        whatnotechoices.appendChild(btn);
    });
}

function setupWhatNoteRound() {
    resetfretboard();
    usednotepositions = [];
    const cells = [...fretboard.querySelectorAll('div[data-fret]:not([data-fret="0"])')];
    if (cells.length === 0) return;

    const picked = cells[Math.floor(Math.random() * cells.length)];
    const sIdx = Number(picked.dataset.string);
    const fIdx = Number(picked.dataset.fret);

    whatnoteTargetCell = picked;
    whatnoteTargetNote = fretboardmatrix[sIdx][fIdx];

    picked.textContent = "?";
    picked.classList.add("selected");

    if (typeof scrollFretboardToCell === "function") {
        scrollFretboardToCell(picked, true);
    }

    if (randomnotedisplay) {
        randomnotedisplay.style.display = "block";
        randomnotedisplay.textContent = "What note is that?";
    }
    if (selectednote) {
        selectednote.innerHTML = `String ${STRINGS[sIdx]}<br>Fret ${fIdx}`;
    }
}

function handlewhatnoteanswer(pickedNote, targetString, targetFret) {
    if (!gamestarted || gamemode !== "whatnote") return;

    clearTimeout(nextRoundTimeout);

    const displayTarget = formatNoteName(whatnoteTargetNote);
    const displayPicked = formatNoteName(pickedNote);

    if (getNoteIndex(pickedNote) === getNoteIndex(whatnoteTargetNote)) {
        score++;
        saveHighscoreIfNeeded();
        if (whatnoteTargetCell) {
            whatnoteTargetCell.textContent = displayTarget;
        }
        showmessage(`RIGHT (${displayTarget})`, 650);
        updateCurrentScoreDisplay("Keep going!");

        nextRoundTimeout = setTimeout(() => {
            if (gamestarted && gamemode === "whatnote") {
                setupWhatNoteRound();
            }
        }, 650);
    } else {
        if (whatnoteTargetCell) {
            whatnoteTargetCell.textContent = displayTarget;
        }
        if (selectednote) {
            selectednote.innerHTML = `Picked ${displayPicked} on String ${STRINGS[targetString]}<br>Fret ${targetFret}`;
        }
        showmessage(`WRONG — it was ${displayTarget}`, 1200);
        setActiveScore(0);
        updateCurrentScoreDisplay("Try again!");

        nextRoundTimeout = setTimeout(() => {
            if (gamestarted && gamemode === "whatnote") {
                setupWhatNoteRound();
            }
        }, 1200);
    }
}

/* --- All positions of a note --- */
function setupAllPositionsRound() {
    resetfretboard();
    usednotepositions = [];
    allposFoundCount = 0;

    randomnote = Math.floor(Math.random() * 12);
    const targetName = NOTES[randomnote];
    const displayTarget = formatNoteName(randomnote);

    let total = 0;
    for (let s = 0; s < 6; s++) {
        for (let f = 0; f <= fretboardrange; f++) {
            if (fretboardmatrix[s][f] === targetName) total++;
        }
    }
    allposTotalCount = total;

    if (randomnotedisplay) {
        randomnotedisplay.style.display = "block";
        randomnotedisplay.textContent = displayTarget;
    }
    if (selectednote) {
        selectednote.innerHTML = `Found: 0 / ${allposTotalCount}`;
    }
}

function handleallpositionsanswer(clickedNote, clickedString, clickedFret) {
    const targetIdx = getNoteIndex(randomnote);
    const displayTarget = formatNoteName(targetIdx);

    if (getNoteIndex(clickedNote) === targetIdx) {
        allposFoundCount++;
        if (selectednote) {
            selectednote.innerHTML = `Found: ${allposFoundCount} / ${allposTotalCount}`;
        }
        showmessage("RIGHT", 600);

        if (allposFoundCount >= allposTotalCount) {
            allposScore++;
            saveHighscoreIfNeeded();
            updateCurrentScoreDisplay("All positions found!");
            showmessage(`COMPLETED ${displayTarget}!`, 900);

            clearTimeout(nextRoundTimeout);
            nextRoundTimeout = setTimeout(() => {
                if (gamestarted && gamemode === "allpositions") {
                    setupAllPositionsRound();
                }
            }, 900);
        }
    } else {
        if (selectednote) {
            selectednote.innerHTML = `String ${STRINGS[clickedString]} Fret ${clickedFret}`;
        }
        failRound(`WRONG (${formatNoteName(clickedNote)})`, "Try again!");
    }
}

/* --- Ear Note Trainer --- */
function playTargetEarNote() {
    if (!eartrainerTargetCell) return;
    const sIdx = Number(eartrainerTargetCell.dataset.string);
    const fIdx = Number(eartrainerTargetCell.dataset.fret);
    playnote(getNoteFrequency(sIdx, fIdx), sIdx, fIdx);
}

function setupEarTrainerRound() {
    resetfretboard();
    usednotepositions = [];

    randomnote = Math.floor(Math.random() * 12);
    const targetName = NOTES[randomnote];

    const matchingCells = [...fretboard.querySelectorAll("div[data-fret]")].filter(el => {
        const s = Number(el.dataset.string);
        const f = Number(el.dataset.fret);
        return fretboardmatrix[s][f] === targetName;
    });

    eartrainerTargetCell = matchingCells[Math.floor(Math.random() * matchingCells.length)];
    if (randomnotedisplay) {
        randomnotedisplay.style.display = "block";
        randomnotedisplay.textContent = "Listen & find the note";
    }
    if (selectednote) {
        selectednote.innerHTML = "";
    }

    clearTimeout(nextRoundTimeout);
    nextRoundTimeout = setTimeout(playTargetEarNote, 200);
}

function handleeartraineranswer(clickedNote, clickedString, clickedFret) {
    const targetIdx = getNoteIndex(randomnote);
    const displayTarget = formatNoteName(targetIdx);

    if (getNoteIndex(clickedNote) === targetIdx) {
        score++;
        saveHighscoreIfNeeded();
        updateCurrentScoreDisplay("Great ear!");
        showmessage(`RIGHT (${displayTarget})`, 850);
        if (selectednote) {
            selectednote.innerHTML = `String ${STRINGS[clickedString]} Fret ${clickedFret}`;
        }

        clearTimeout(nextRoundTimeout);
        nextRoundTimeout = setTimeout(() => {
            if (gamestarted && gamemode === "eartrainer") {
                setupEarTrainerRound();
            }
        }, 850);
    } else {
        if (selectednote) {
            selectednote.innerHTML = `${formatNoteName(clickedNote)} String ${STRINGS[clickedString]} Fret ${clickedFret}`;
        }
        failRound(`WRONG — it was ${displayTarget}`, "Listen closely!");
    }
}

/* --- Click pe fretboard --- */
function clickednoteonfretboard(event) {
    if (!gamestarted) return;
    if (isIntervalFamilyMode()) {
        const cellEl = event.target.closest?.("div[data-string][data-fret]") || event.target;
        const sAttr = cellEl?.dataset?.string;
        const fAttr = cellEl?.dataset?.fret;
        if (sAttr !== undefined && fAttr !== undefined && currentIntervalRound) {
            const sIdx = Number(sAttr);
            const fIdx = Number(fAttr);
            if (fIdx <= 0) return;

            if (gamemode === "findinterval") {
                handleFindIntervalFretClick(sIdx, fIdx, cellEl);
                return;
            }

            if (currentIntervalRound.pos1 && currentIntervalRound.pos1.s === sIdx && currentIntervalRound.pos1.f === fIdx) {
                playSingleFretPosition(currentIntervalRound.pos1);
            } else if (currentIntervalRound.pos2 && currentIntervalRound.pos2.s === sIdx && currentIntervalRound.pos2.f === fIdx) {
                playSingleFretPosition(currentIntervalRound.pos2);
            }
        }
        return;
    }

    const clickedString = event.target.dataset.string;
    const clickedFret = event.target.dataset.fret;
    if (clickedString === undefined || clickedFret === undefined) return;

    const clickedNote = fretboardmatrix[clickedString][clickedFret];
    const displayClicked = formatNoteName(clickedNote);
    const isCorrect = getNoteIndex(clickedNote) === getNoteIndex(randomnote);

    playnote(getNoteFrequency(clickedString, clickedFret), clickedString, clickedFret);

    if (gamemode === "whatnote") {
        handlewhatnoteanswer(clickedNote, clickedString, clickedFret);
        return;
    }

    const posKey = `${clickedString}:${clickedFret}`;
    if (usednotepositions.includes(posKey)) return;
    usednotepositions.push(posKey);

    if (gamemode === "allpositions" || gamemode === "eartrainer") {
        if (clickedFret != 0) event.target.textContent = displayClicked;
        event.target.classList.add(isCorrect ? "selected" : "wrong");

        if (gamemode === "allpositions") {
            handleallpositionsanswer(clickedNote, clickedString, clickedFret);
        } else {
            handleeartraineranswer(clickedNote, clickedString, clickedFret);
        }
        return;
    }

    if (clickedFret != 0) {
        event.target.textContent = displayClicked;
        event.target.classList.add("selected");
    }
    if (!isCorrect) {
        event.target.classList.add("wrong");
    }

    if (gamemode === "timed") {
        handletimedanswer(event, clickedNote, clickedString, clickedFret);
    } else {
        handlepracticeanswer(clickedNote, clickedString, clickedFret);
    }
}

/* --- Navigare moduri & controale --- */
function entermode(modename) {
    syncModeLabelsInUI();

    const mode = MODES[modename];
    if (!mode) return;

    clearRoundState();
    resetNoteCounts();
    gamestarted = false;
    if (startbutton) startbutton.disabled = false;
    gamemode = modename;

    const isInterval = isIntervalFamilyMode(modename);
    const isTimed = modename === "timed";
    const usesPracticeHeader = !isTimed;
    const modeTitle = getIntervalModeTitle(modename);

    if (gamemodearea) {
        gamemodearea.classList.toggle("interval-mode", isInterval);
    }

    if (fretboardrangearea) {
        fretboardrangearea.style.display = "flex";
        fretboardrangearea.classList.add("is-visible");
    }

    score = 0;
    allposScore = 0;
    intervalScore = 0;
    findIntervalScore = 0;
    earIntervalScore = 0;
    syncHighscoresFromStorage();

    if (scoredisplay) scoredisplay.innerHTML = "";
    if (timedscoredisplay) timedscoredisplay.innerHTML = "";

    if (practicemode) practicemode.style.display = usesPracticeHeader ? "block" : "none";
    if (timedmode) timedmode.style.display = isTimed ? "block" : "none";
    if (timerdisplay) timerdisplay.style.display = isTimed ? "block" : "none";

    if (practicemodetitle) {
        practicemodetitle.style.display = usesPracticeHeader ? "block" : "none";
        practicemodetitle.textContent = modeTitle;
    }
    if (timedmodetitle) {
        timedmodetitle.style.display = isTimed ? "block" : "none";
        timedmodetitle.textContent = modeTitle;
    }

    updateHighscoreDisplay();
    if (highscoredisplay) highscoredisplay.style.display = mode.showHighscore ? "block" : "none";
    if (!isTimed) {
        updateCurrentScoreDisplay("Keep going!");
    }

    if (whatnotechoices) {
        if (modename === "whatnote") {
            whatnotechoices.style.display = "flex";
            renderWhatNoteButtons();
        } else {
            whatnotechoices.style.display = "none";
            whatnotechoices.innerHTML = "";
        }
    }

    updateAccidentalToggleUI();

    if (gamemodearea) gamemodearea.style.display = "block";
    if (fretboardscroll) fretboardscroll.style.display = "";
    if (intervalmode) intervalmode.style.display = isInterval ? "block" : "none";
    syncIntervalSetupControls();

    if (mainmenu) mainmenu.style.display = "none";
    if (typeof quotearea !== "undefined" && quotearea) quotearea.style.display = "none";
    if (scoredisplay) scoredisplay.style.display = usesPracticeHeader ? "block" : "none";
    if (timedscoredisplay) timedscoredisplay.style.display = isTimed ? "block" : "none";
    if (timedhighscoredisplay) timedhighscoredisplay.style.display = isTimed ? "block" : "none";
    if (typeof fretlabels !== "undefined" && fretlabels) {
        fretlabels.style.display = "grid";
    }
}

intervaldirectionSelect?.addEventListener("change", () => {
    intervalDirection = normalizeIntervalDirection(intervaldirectionSelect.value);
    renderIntervalDirectionControls();
});

sharpModeBtn?.addEventListener("click", () => setAccidentalMode("sharp"));
flatModeBtn?.addEventListener("click", () => setAccidentalMode("flat"));

fretboardrangeselect?.addEventListener("click", () => {
    if (gamestarted) {
        showmessage("Reset the round first to change frets count.");
        return;
    }
    fretboardrange = fretboardrange === 24 ? 12 : 24;
    if (typeof syncRangeToggleUI === "function") {
        syncRangeToggleUI();
    }
    clearRoundState();
    generatefretboard();
});

if (typeof fretboard !== "undefined" && fretboard) {
    fretboard.addEventListener("click", clickednoteonfretboard);
}

startbutton?.addEventListener("click", () => {
    if (gamemode === "findinterval" && gamestarted && currentIntervalRound?.pos1) {
        playSingleFretPosition(currentIntervalRound.pos1);
        return;
    }
    if (gamemode === "eartrainer" && gamestarted && eartrainerTargetCell) {
        playTargetEarNote();
        return;
    }
    if (gamemode === "earinterval" && gamestarted && currentIntervalRound) {
        playIntervalPair(currentIntervalRound.pos1, currentIntervalRound.pos2, 360, Boolean(currentIntervalRound.simultaneous));
        return;
    }

    clearTimers();
    if (startbutton) startbutton.disabled = true;
    gamestarted = true;
    syncIntervalSetupControls();
    if (typeof resetfretboard === "function") resetfretboard();
    usednotepositions = [];
    score = 0;
    allposScore = 0;
    intervalScore = 0;
    findIntervalScore = 0;
    earIntervalScore = 0;
    if (answer) answer.innerHTML = "";
    if (selectednote) selectednote.innerHTML = "";

    updateHighscoreDisplay();
    updateCurrentScoreDisplay("Keep going!");
    if (gamemode === "timed" && timedscoredisplay) {
        timedscoredisplay.innerHTML = "Current score: 0<br><span style='color:var(--text-white)'>Keep going!</span>";
    }

    resetNoteCounts();

    if (gamemode === "interval" || gamemode === "whatinterval") {
        setupIntervalRound();
        return;
    }
    if (gamemode === "findinterval") {
        setupFindIntervalRound();
        return;
    }
    if (gamemode === "earinterval") {
        setupEarIntervalRound();
        return;
    }
    if (gamemode === "whatnote") {
        setupWhatNoteRound();
        return;
    }
    if (gamemode === "allpositions") {
        setupAllPositionsRound();
        return;
    }
    if (gamemode === "eartrainer") {
        setupEarTrainerRound();
        return;
    }

    randomnote = Math.floor(Math.random() * 12);
    if (randomnotedisplay) {
        randomnotedisplay.innerHTML = formatNoteName(randomnote);
        randomnotedisplay.style.display = "block";
    }

    if (gamemode === "timed") {
        starttimer();
    }
});

logohomebutton?.addEventListener("click", () => {
    clearRoundState();
    gamemode = null;
    gamestarted = false;
    syncIntervalSetupControls();
    timeLeft = TIMED_DURATION;
    if (timerdisplay) timerdisplay.textContent = timeLeft;
    if (startbutton) startbutton.disabled = false;
    score = 0;
    allposScore = 0;
    intervalScore = 0;
    findIntervalScore = 0;
    earIntervalScore = 0;

    hideAllGameModeUI();

    if (mainmenu) mainmenu.style.display = "block";
    if (typeof quotearea !== "undefined" && quotearea) quotearea.style.display = "block";
    if (typeof draw === "function") draw();
    syncModeLabelsInUI();
});

function resetCurrentGameMode() {
    if (!gamemode || !MODES[gamemode]) return;

    const mode = MODES[gamemode];
    clearRoundState();
    resetNoteCounts();

    gamestarted = false;
    syncIntervalSetupControls();
    score = 0;
    allposScore = 0;
    intervalScore = 0;
    findIntervalScore = 0;
    earIntervalScore = 0;
    timeLeft = TIMED_DURATION;

    if (startbutton) {
        startbutton.disabled = false;
    }
    if (timerdisplay) {
        timerdisplay.textContent = TIMED_DURATION;
    }
    if (answer) {
        answer.innerHTML = "";
    }
    if (selectednote) {
        selectednote.innerHTML = "";
    }
    if (randomnotedisplay) {
        randomnotedisplay.textContent = "";
        randomnotedisplay.innerHTML = "";
        randomnotedisplay.style.display = "none";
    }

    syncHighscoresFromStorage();
    updateHighscoreDisplay();

    if (gamemode === "timed") {
        if (timedscoredisplay) timedscoredisplay.innerHTML = "";
    } else {
        updateCurrentScoreDisplay("Keep going!");
    }

    if (gamemode === "whatnote" && whatnotechoices) {
        renderWhatNoteButtons();
    } else if (isChoiceIntervalMode()) {
        renderIntervalButtons();
    }
}

resetbutton?.addEventListener("click", resetCurrentGameMode);

updateAccidentalToggleUI();
syncModeLabelsInUI();