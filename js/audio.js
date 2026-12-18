const audioContext = new AudioContext();
const masterGain = audioContext.createGain();
masterGain.gain.value = 1;
masterGain.connect(audioContext.destination);
const loadedStringSamples = [[], [], [], [], [], []];

function midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
}

async function loadGuitarSamples() {
    for (let s = 0; s < STRING_SAMPLE_DEFS.length; s++) {
        const results = await Promise.allSettled(
            STRING_SAMPLE_DEFS[s].map(async item => {
                const response = await fetch(item.url);
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status} pentru ${item.url}`);
                }
                const arrayBuffer = await response.arrayBuffer();
                const buffer = await audioContext.decodeAudioData(arrayBuffer);
                const midi = OPEN_STRING_MIDI[s] + Number(item.fret);

                return {
                    fret: Number(item.fret),
                    midi,
                    freq: midiToFreq(midi),
                    buffer
                };
            })
        );

        loadedStringSamples[s] = results
            .filter(r => r.status === "fulfilled")
            .map(r => r.value)
            .sort((a, b) => a.fret - b.fret);
    }
}

function pickBestSample(stringIndex, targetFret) {
    const candidates = loadedStringSamples[Number(stringIndex)] || [];
    if (candidates.length === 0) return null;

    const fretNum = Number(targetFret);
    let best = null;
    for (const sample of candidates) {
        if (sample.fret <= fretNum) best = sample;
    }
    return best || candidates[0];
}

function getNoteFrequency(stringIndex, fret) {
    return midiToFreq(OPEN_STRING_MIDI[Number(stringIndex)] + Number(fret));
}

function playnote(frequency, stringIndex = 0, fret = 0) {
    const idx = Number(stringIndex);
    const fretNum = Number(fret);
    const chosen = pickBestSample(idx, fretNum);
    if (!chosen || !chosen.buffer) return;

    if (audioContext.state === "suspended") {
        audioContext.resume();
    }

    const targetFreq = frequency || getNoteFrequency(idx, fretNum);
    const source = audioContext.createBufferSource();
    source.buffer = chosen.buffer;
    source.playbackRate.value = targetFreq / chosen.freq;
    source.connect(masterGain);
    source.start();
}