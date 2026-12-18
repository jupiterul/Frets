const fretboard = document.getElementById("fretboard");
const fretlabels = document.getElementById("fretlabels");
const fretboardrangeselect = document.getElementById("fretboardrangeselect");

let fretboardmatrix = [];
let fretboardrange = 24;
let notelimit = {};

for (let s = 0; s < 6; s++) {
    const openPos = NOTES.indexOf(STRINGS[s]);
    fretboardmatrix[s] = [];
    for (let f = 0; f <= 24; f++) {
        fretboardmatrix[s].push(NOTES[(openPos + f) % 12]);
    }
}

function generatefretboard() {
    let html = "";
    for (let s = 0; s < 6; s++) {
        for (let f = 0; f <= fretboardrange; f++) {
            if (f === 0) {
                html += `<div data-string="${s}" data-fret="${f}" data-openstring="${STRINGS[s]}"></div>`;
            } else {
                html += `<div data-string="${s}" data-fret="${f}"></div>`;
            }
        }
    }
    fretboard.innerHTML = html;

    fretboard.insertAdjacentHTML("beforeend", '<div id="dots"></div>');
    const dots = document.getElementById("dots");

    for (const fretNum of DOTTED_FRETS) {
        if (fretNum <= fretboardrange) {
            const dot = document.createElement("div");
            if (fretNum === 12) dot.classList.add("dot1");
            dot.dataset.dottedfrets = fretNum;
            dot.style.gridColumn = fretNum + 1;
            dots.appendChild(dot);
        }
    }

    fretboard.classList.toggle("half-range", fretboardrange === 12);

    if (fretlabels) {
        fretlabels.innerHTML = "";
        for (const fretNum of DOTTED_FRETS) {
            if (fretNum <= fretboardrange) {
                const lbl = document.createElement("span");
                lbl.textContent = fretNum;
                lbl.style.gridColumn = fretNum + 1;
                fretlabels.appendChild(lbl);
            }
        }
    }

    for (let i = 0; i < 12; i++) {
        notelimit[i] = 0;
    }
    for (let s = 0; s < 6; s++) {
        for (let f = 0; f <= fretboardrange; f++) {
            const idx = getNoteIndex(fretboardmatrix[s][f]);
            if (idx !== -1) notelimit[idx]++;
        }
    }
}

function resetfretboard() {
    const allCells = fretboard.querySelectorAll("div[data-fret]");
    for (const cell of allCells) {
        cell.textContent = "";
        cell.classList.remove("selected", "wrong");
    }
}

function scrollFretboardToCell(cell, alignCenter = true) {
    const scroller = document.getElementById("fretboardscroll");
    if (!scroller || !cell) return;

    if (!alignCenter) {
        scroller.scrollTo({ left: 0, behavior: "smooth" });
        return;
    }

    const scrollerRect = scroller.getBoundingClientRect();
    const cellRect = cell.getBoundingClientRect();
    const zoom = parseFloat(getComputedStyle(fretboard).zoom) || 1;
    const cellCenterInScroller =
        (cellRect.left - scrollerRect.left + cellRect.width / 2) / zoom + scroller.scrollLeft;

    const targetScrollLeft = Math.max(0, cellCenterInScroller - scroller.clientWidth / 2);
    scroller.scrollTo({ left: targetScrollLeft, behavior: "smooth" });
}

function syncRangeToggleUI() {
    if (!fretboardrangeselect) return;
    fretboardrangeselect.dataset.range = String(fretboardrange);
    fretboardrangeselect.textContent = String(fretboardrange);
    fretboardrangeselect.setAttribute("aria-pressed", String(fretboardrange === 12));
}