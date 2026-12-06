let fretboard =  document.getElementById("fretboard")

console.log(fretboard);
let note = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
let string = ["E", "B", "G", "D", "A", "E"]
let highscore=0;

/*
for(let i=0;i<6;i++){
    let openstringposition = note.indexOf(string[i]);
    console.log(openstringposition)
}*/

let fretboardmatrix = [];

for(let i=0;i<6;i++){
    let openstringposition = note.indexOf(string[i]);
     fretboardmatrix[i] = []
    for(let j=0;j<=24;j++)
        fretboardmatrix[i].push(note[(openstringposition+j)% 12]);
}

/*
let fretboardmatrixhtml = "<table border=1>";
for(let i=0;i<6;i++){
    fretboardmatrixhtml += "<tr>";
    for(let j=0;j<=24;j++)
     fretboardmatrixhtml += "<td data-string='" + i + "' data-fret='" + j + "'>" + fretboardmatrix[i][j] + "</td>";
fretboardmatrixhtml +="</tr>";
}
fretboardmatrixhtml += "</table>";
*/

let fretboardmatrixhtml = "";
for(let i=0;i<6;i++){
    for(let j=0;j<=24;j++)
        if(j==0)
            fretboardmatrixhtml += "<div data-string='" + i + "' data-fret='" + j + "'data-openstring='" + string[i] + "'>" + "</div>";
        else
             fretboardmatrixhtml += "<div data-string='" + i + "' data-fret='" + j + "'>" + "</div>";
}

fretboard.innerHTML = fretboardmatrixhtml;

let selectednote =  document.getElementById("selectednote")
let clickednote;

let usednotepositions = [];
function clickednoteonfretboard(event){
    if (gamestarted==false)
        return;

    let clickedstring=event.target.dataset.string;
    let clickedfret=event.target.dataset.fret;

    if(usednotepositions.indexOf(clickedstring + ":" + clickedfret)==-1)
        usednotepositions.push(clickedstring + ":" + clickedfret);
    else
         return;

    clickednote = fretboardmatrix[clickedstring][clickedfret];
    
   if (clickedstring !== undefined && clickedfret !== undefined) {
    playnote(getNoteFrequency(clickedstring, clickedfret), clickedstring, clickedfret);
}

    if(clickedfret!=0){
    event.target.textContent = clickednote;
    event.target.classList.add("selected");}

     if(!checkanswer(clickednote)){
        event.target.classList.add("wrong");
     }

    if (checkanswer(clickednote)){
        notecount[clickednote]++;
        selectednote.innerHTML = fretboardmatrix[clickedstring][clickedfret] + " String " + string[clickedstring] + "<br>Fret " + clickedfret;
        showmessage("RIGHT")
        setTimeout(function(){answer.innerHTML="";}, dissapeardelay);
        setTimeout(function(){selectednote.innerHTML="";}, dissapeardelay);
        score++;
        if(score>highscore){
            highscore=score;
            localStorage.setItem(modes[gamemode].hsKey, highscore);
            highscoredisplay.innerHTML = 'Your best score was: <span style="color: white">' + highscore + '</span>';
        }
        scoredisplay.innerHTML="Current score: " + score + "<br><span style='color:white'>Keep going!</span>";
        if (gamemode === "timed") {
    setTimeout(function() {
        usednotepositions = [];
        resetfretboard();

        randomnote = Math.floor(Math.random() * note.length);
        randomnotedisplay.innerHTML = note[randomnote];
    }, 500);
} else {
    randomnotegenerating(event);
}
    }
        else{
        selectednote.innerHTML = fretboardmatrix[clickedstring][clickedfret] + " string " + string[clickedstring] + " fret " + clickedfret;
        if (gamemode === "timed") {
          showmessage("WRONG");
          setTimeout(function() {
             answer.innerHTML = "";
              selectednote.innerHTML = "";
         }, dissapeardelay);
         return;
        }
        showmessage("WRONG")
        setTimeout(function(){answer.innerHTML="";}, dissapeardelay);
        if(score>highscore){
        highscore=score;
        localStorage.setItem(modes[gamemode].hsKey, highscore);
        }
        highscoredisplay.innerHTML='Your best score was: <span style="color: white">' + highscore + '</span>';
        score=0;
        usednotepositions=[];
        setTimeout(function(){
        resetfretboard();
        randomnotedisplay.style.display="none";
        selectednote.innerHTML="";
        startbutton.disabled=false;
        },dissapeardelay);
        scoredisplay.innerHTML="Current score: " + score + "<br><span style='color:white'>Get better :P</span>";
        gamestarted=false;
        return;
}}

let dissapeardelay = 1500;

function showmessage(message){
    answer.innerHTML=message;
}
fretboard.addEventListener("click",clickednoteonfretboard);

let scoredisplay = document.getElementById("score")
let score = 0;
let highscoredisplay = document.getElementById("highscore")
highscoredisplay.innerHTML='Your best score was: <span style="color: white">' + highscore + '</span>';


function resetfretboard(event){
    let allnotes=fretboard.querySelectorAll("div[data-fret]");
    for(let note of allnotes){
        note.textContent="";
        note.classList.remove("selected");
        note.classList.remove("wrong");}
}

/*
let startbutton = document.getElementById("startbutton")
startbutton.addEventListener("click",function(event){
    console.log("start was pressed");
})
*/

let randomnotedisplay = document.getElementById("randomnotedisplay")
let startbutton = document.getElementById("startbutton")
let randomnote;
let notecount={}

startbutton.addEventListener("click",function(event){
    startbutton.disabled=true;
    gamestarted=true;
    resetfretboard();
    usednotepositions = [];
    score=0;
    highscoredisplay.innerHTML='Your best score was: <span style="color: white">' + highscore + '</span>';
    scoredisplay.innerHTML="Current score: " + score + "<br><span style='color:white'>Keep going!</span>";
    for(let i=0;i<note.length;i++)
        notecount[note[i]]=0;
    randomnote = Math.floor(Math.random()*note.length)
    randomnotedisplay.innerHTML = note[randomnote];
    randomnotedisplay.style.display="block";
    if (gamemode === "timed") {
    starttimer();
}
})

function randomnotegenerating(event){
    let availablenotes = [];

    for(let i=0;i<note.length;i++)
        if(notecount[note[i]]<notelimit[note[i]])
            availablenotes.push(i);
    if(availablenotes.length==0){
        gamestarted=false;
        randomnotedisplay.innerHTML = "You somehow did it, congrats!";
        startbutton.disabled=false;
        if(score>highscore){
        highscore=score;
        localStorage.setItem(modes[gamemode].hsKey, highscore); 
        highscoredisplay.innerHTML='Your best score was: <span style="color: white">' + highscore + '</span>';}
        return;
    }
    let randomnoteindex = Math.floor(Math.random()*availablenotes.length)
    randomnote = availablenotes[randomnoteindex];
    randomnotedisplay.innerHTML = note[randomnote];
}

let answer = document.getElementById("answer")
/*
    function checkanswer (clickednote){
        if (note[randomnote] == clickednote)
            answer.innerHTML = "Right";
         else
            answer.innerHTML = "Wrong";
    }
*/

    function checkanswer (clickednote){
    return(note[randomnote]==clickednote);
}

let timeLeft = 60;
let timedInterval = null;
let timerdisplay = document.getElementById("timer");

function starttimer() {
    clearInterval(timedInterval);

    timeLeft = 60;
    timerdisplay.textContent = timeLeft;

    timedInterval = setInterval(function() {
        timeLeft--;
        timerdisplay.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timedInterval);
            gamestarted = false;
            startbutton.disabled = false;

            randomnotedisplay.textContent = "Time's up! Score: " + score;
        }
    }, 1000);
}

let dottedfrets = [3, 5, 7, 9, 12, 15, 17, 19, 21]

fretboard.insertAdjacentHTML("beforeend",'<div id="dots"></div>')
let dots = document.getElementById("dots");


for(let i=0;i<dottedfrets.length;i++){
    if(dottedfrets[i]!=12){
    let dot = document.createElement("div");
    dots.appendChild(dot);
    dot.dataset.dottedfrets=dottedfrets[i];
    dot.style.gridColumn=dottedfrets[i]+1;}
    else{
        let dot1 = document.createElement("div");
        dots.appendChild(dot1);
        dot1.classList.add("dot1");
        dot1.dataset.dottedfrets=dottedfrets[i];
        dot1.style.gridColumn=dottedfrets[i]+1;
    }
}

let notelimit={};
for(let i=0;i<note.length;i++)
    notelimit[note[i]]=0;

for(let i=0;i<6;i++)
    for(let j=0;j<=24;j++)
        notelimit[fretboardmatrix[i][j]]++;

let contactpopupbg = document.getElementById("contactpopupbg");
let contactpopupclosebutton = document.getElementById("contactpopupclosebutton");
let contactbutton = document.getElementById("contactbutton");

contactbutton.addEventListener("click",function(event){
    contactpopupbg.classList.add("open");
})

contactpopupclosebutton.addEventListener("click",function(event){
    contactpopupbg.classList.remove("open");
})

contactpopupbg.addEventListener("click",function(event){
    if(event.target===contactpopupbg)
        contactpopupbg.classList.remove("open");
})

document.addEventListener("keydown",function(event){
    if(event.key==="Escape"){
        contactpopupbg.classList.remove("open");
    }
})

let soundonoffbutton = document.getElementById("soundonoffbutton");
let soundtoggle = true;

soundonoffbutton.addEventListener("click", function(event){
    soundtoggle = !soundtoggle;

if(audioContext.state == "suspended"){
    audioContext.resume();
}

    masterGain.gain.cancelScheduledValues(audioContext.currentTime);
    masterGain.gain.setTargetAtTime(soundtoggle ? 1 : 0, audioContext.currentTime, 0.01);

    soundonoffbutton.textContent = soundtoggle ? "sound: on" : "sound: off";
    soundonoffbutton.classList.toggle("muted", !soundtoggle);
});

logohomebutton.addEventListener("click",function(event){
    gamemode=null;
    gamemodearea.style.display="none";
    mainmenu.style.display="block";
    quotearea.style.display = "block";
    practicemode.style.display="none";
    resetfretboard();
    gamestarted=false;
    clearInterval(timedInterval);
    timeLeft = 60;
    timerdisplay.textContent = timeLeft;
    randomnotedisplay.style.display="none";
    selectednote.innerHTML="";
    startbutton.disabled=false;
    score=0;
    scoredisplay.innerHTML=" ";
    practicemodetitle.style.display="none";
    highscoredisplay.style.display="none";
    timedmode.style.display = "none";
    timedmodetitle.style.display = "none";
    timerdisplay.style.display = "none";
    practicemode.style.display = "none";
})

const modes = {
    practice: {
        title: "Practice Mode",
        hsKey: "highscore",
        showHighscore: true
    },
    timed: {
        title: "Timed Mode",
        hsKey: "highscore2",
        showHighscore: false
    }
};

let gamemode = null;
let practicemodetitle = document.getElementById("practicemodetitle");
let timedmode = document.getElementById("timedmode");
let timedmodetitle = document.getElementById("timedmodetitle");

function entermode(modename){
    const mode = modes[modename];
    if(!mode) return;

    gamemode = modename;
    score = 0;

    highscore = Number(localStorage.getItem(mode.hsKey)) || 0;

    practicemode.style.display = modename === "practice" ? "block" : "none";
    timedmode.style.display = modename === "timed" ? "block" : "none";
    timerdisplay.style.display = modename === "timed" ? "block" : "none";

    practicemodetitle.style.display = modename === "practice" ? "block" : "none";
    timedmodetitle.style.display = modename === "timed" ? "block" : "none";

    practicemodetitle.textContent = mode.title;
    

    highscoredisplay.innerHTML =
        'Your best score was: <span style="color: white">' + highscore + '</span>';

    highscoredisplay.style.display = mode.showHighscore ? "block" : "none";

    gamemodearea.style.display = "block";
    mainmenu.style.display = "none";
    quotearea.style.display = "none";
}

gamemodearea.style.display="none";

practicemodebutton.addEventListener("click",function(event){
    entermode("practice");
    togglequotes();
})

timedmodebutton.addEventListener("click",function(event){
    entermode("timed")
    togglequotes();
})

const menu = document.getElementById("menucards");

[...menu.querySelectorAll(".cardbutton")].forEach(c => c.replaceWith(c.cloneNode(true)));
//elimina addeventlistenerele("click") care pot interfera si curata fiecare card

const cards = [...menu.querySelectorAll(".cardbutton")];
let active = 0;
let loop;
let resume;

function nextIndex(i) { return i === cards.length - 1 ? 0 : i + 1; }
function prevIndex(i) { return i === 0 ? cards.length - 1 : i - 1; }

function draw() {
  const left = prevIndex(active);
  const right = nextIndex(active);

  cards.forEach((card, i) => {
    card.classList.remove("center", "left", "right", "back");
    if (i === active) card.classList.add("center");
    else if (i === left) card.classList.add("left");
    else if (i === right) card.classList.add("right");
    else card.classList.add("back");
  });
}

function moveRight() { active = nextIndex(active); draw(); }
function moveLeft()  { active = prevIndex(active); draw(); }

function pause() {
  clearInterval(loop);
  clearTimeout(resume);
  resume = setTimeout(start, 3500);
}

function start() {
  clearInterval(loop);
  loop = setInterval(() => { if (gamemode === null) moveRight(); }, 3000);
}

cards.forEach((card, i) => {
  card.addEventListener("click", () => {
    pause();

    if (i !== active) {
      active = i;
      draw();
      return;
    }

    if (card.id === "practicemodebutton") entermode("practice");
    if (card.id === "timedmodebutton") entermode("timed");
  });
});

menu.addEventListener("wheel", pause, { passive: true });
menu.addEventListener("touchstart", pause, { passive: true });

draw();
start();

function leftIdx()  { return prevIndex(active); }
function rightIdx() { return nextIndex(active); }

menu.addEventListener("wheel", pause, { passive: true });
menu.addEventListener("touchstart", pause, { passive: true });

draw();
start();





let audioContext = new AudioContext();
let masterGain = audioContext.createGain();
masterGain.gain.value=1;
masterGain.connect(audioContext.destination);
let loadedStringSamples = [[], [], [], [], [], []];

const stringSampleDefinitions = [
    [
        { fret: 0, url: "./assets/sounds/GuitarClean_E4_humbucker_finger.wav" },
        { fret: 12, url: "./assets/sounds/GuitarClean_E5_humbucker_finger.wav" }
    ],
    [
        { fret: 0, url: "./assets/sounds/GuitarClean_B3_humbucker_finger.wav" },
        { fret: 12, url: "./assets/sounds/GuitarClean_B4_humbucker_finger.wav" }
    ],
    [
        { fret: 0, url: "./assets/sounds/GuitarClean_G3_humbucker_finger.wav" },
        { fret: 12, url: "./assets/sounds/GuitarClean_G4_humbucker_finger.wav" }
    ],
    [
        { fret: 0, url: "./assets/sounds/GuitarClean_D3_humbucker_finger.wav" },
        { fret: 12, url: "./assets/sounds/GuitarClean_D4_humbucker_finger.wav" }
    ],
    [
        { fret: 0, url: "./assets/sounds/GuitarClean_A2_humbucker_finger.wav" },
        { fret: 12, url: "./assets/sounds/GuitarClean_A3_humbucker_finger.wav" }
    ],
    [
        { fret: 0, url: "./assets/sounds/GuitarClean_E2_humbucker_finger.wav" },
        { fret: 12, url: "./assets/sounds/GuitarClean_E3_humbucker_finger.wav" }
    ]
];

let openstringmidivalue = [64, 59, 55, 50, 45, 40];

function midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
}

async function loadGuitarSamples() {
    for (let s = 0; s < stringSampleDefinitions.length; s++) {
        const defs = stringSampleDefinitions[s];

        const results = await Promise.allSettled(
            defs.map(async (item) => {
                const response = await fetch(item.url);
                if (!response.ok) {
                    throw new Error("HTTP " + response.status + " pentru " + item.url);
                }
                const arrayBuffer = await response.arrayBuffer();
                const buffer = await audioContext.decodeAudioData(arrayBuffer);
                const midi = openstringmidivalue[s] + Number(item.fret);

                return {
                    fret: Number(item.fret),
                    midi,
                    freq: midiToFreq(midi),
                    buffer
                };
            })
        );

        loadedStringSamples[s] = results
            .filter((r) => r.status === "fulfilled")
            .map((r) => r.value)
            .sort((a, b) => a.fret - b.fret);

        results.forEach((r, i) => {
            if (r.status === "rejected") {
                console.warn("Coarda " + s + " sample " + i + " neîncărcat:", r.reason);
            }
        });
    }

    console.log("Sample-uri încărcate (12 corzi/poziții):", loadedStringSamples);
}

loadGuitarSamples();

function pickBestSample(stringIndex, targetFret) {
    const candidates = loadedStringSamples[Number(stringIndex)] || [];
    if (candidates.length === 0) return null;

    const fretNum = Number(targetFret);
    let bestBelowOrEqual = null;

    for (const sample of candidates) {
        if (sample.fret <= fretNum) {
            bestBelowOrEqual = sample;
        }
    }

    return bestBelowOrEqual || candidates[0];
}

function getNoteFrequency(stringIndex, fret) {
    const midinote = openstringmidivalue[Number(stringIndex)] + Number(fret);
    return midiToFreq(midinote);
}

function playnote(frequency, stringIndex = 0, fret = 0) {
    const idx = Number(stringIndex);
    const fretNum = Number(fret);
    const chosen = pickBestSample(idx, fretNum);

    if (!chosen || !chosen.buffer) {
        console.warn("Buffer lipsă pentru coarda " + idx + " la fretul " + fretNum);
        return;
    }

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

const quotes = [
    {
        text: "Guitar is the best form of self-expression I know.",
        author: "Slash"
    },
    {
        text: "I believe every guitar player inherently has something unique about their playing.",
        author: "Jimmy Page"
    },
    {
        text: "Every time you pick up your guitar to play, play as if it's the last time.",
        author: "Eric Clapton"
    },
    {
        text: "Speed is a byproduct of good, slow practice.",
        author: "Guthrie Govan"
    },
    {
        text: "I just go where the guitar takes me.",
        author: "Angus Young"
    },
    {
        text: "I had no aspirations to be a musician, but I picked up a guitar and haven't put it down since.",
        author: "Slash"
    },
    {
        text: "The first time I went electric, when the sound came through the speakers, I couldn't believe it.",
        author: "Jimmy Page"
    },
    {
        text: "My strength is my determination. I just want to keep getting better.",
        author: "Randy Rhoads"
    },
    {
        text: "Guitars have been the obsession of my life.",
        author: "Johnny Marr"
    },
    {
        text: "I never wanted to sing. I just wanted to play rhythm guitar.",
        author: "Kurt Cobain"
    },
    {
        text: "I can teach someone how to make a guitar smoke.",
        author: "Ace Frehley"
    },
    {
        text: "The music is the most important thing, and the guitar is only the instrument.",
        author: "Jerry Garcia"
    },
    {
        text: "I started out playing guitar because Jimi Hendrix was my hero.",
        author: "Joe Satriani"
    },
    {
        text: "Doesn't matter what guitar you play, as long as you've got passion!",
        author: "Eric Johnson"
    },
    {
        text: "I want every girl in the world to pick up a guitar and start screaming.",
        author: "Courtney Love"
    },
    {
        text: "The first electric guitar I ever bought was a Les Paul copy.",
        author: "Slash"
    },
    {
        text: "I love music and I love guitar. I love solo guitar. I love riffs.",
        author: "Slash"
    },
    {
        text: "Everyone's approach to what can come out of six strings is different.",
        author: "Jimmy Page"
    },
    {
        text: "I just wanted to play rhythm guitar — hide in the back and just play.",
        author: "Kurt Cobain"
    },
    {
        text: "There are so many great things that you can strive for with guitar.",
        author: "Slash"
    }
];

const quote = document.getElementById("quote");
const quoteauthor = document.getElementById("quoteauthor");
const quotearea = document.getElementById("quotearea");

let currentquote = -1;

function changequote() {
    let randomquote;

    do {
        randomquote = Math.floor(Math.random() * quotes.length);
    } while (randomquote === currentquote && quotes.length > 1);

    currentquote = randomquote;

    quote.style.opacity = 0;

    setTimeout(() => {
    quote.textContent = '"' + quotes[currentquote].text + '"';
    quoteauthor.textContent = "— " + quotes[currentquote].author;
    quote.style.opacity = 1;
}, 400);
}

changequote();
setInterval(changequote, 8000);

const particles = document.getElementById("particles");

for (let i = 0; i < 85; i++) {
    const star = document.createElement("span");
    star.classList.add("star");

    // Dimensiuni variate
    const size = Math.random() < 0.12
        ? Math.random() * 2.5 + 3
        : Math.random() * 2 + 0.8;

    const opacity = Math.random() * 0.65 + 0.2;
    const glow = Math.random() * 12 + 3;
    const duration = Math.random() * 25 + 18;
    const delay = Math.random() * -40;
    const drift = (Math.random() - 0.5) * 90;

    star.style.setProperty("--left", Math.random() * 100 + "%");
    star.style.setProperty("--size", size + "px");
    star.style.setProperty("--opacity", opacity);
    star.style.setProperty("--glow", glow + "px");
    star.style.setProperty("--duration", duration + "s");
    star.style.setProperty("--delay", delay + "s");
    star.style.setProperty("--drift", drift + "px");

    particles.appendChild(star);
}

function togglequotes() {
    quotearea.style.display =
        mainmenu.style.display === "none" ? "none" : "block";
}

