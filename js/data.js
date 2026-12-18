const NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const FLAT_NOTES = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];
const STRINGS = ["E", "B", "G", "D", "A", "E"];
const DOTTED_FRETS = [3, 5, 7, 9, 12, 15, 17, 19, 21];
const OPEN_STRING_MIDI = [64, 59, 55, 50, 45, 40];

const ACCIDENTAL_STORAGE_KEY = "frets_accidental_mode";
let accidentalMode = localStorage.getItem(ACCIDENTAL_STORAGE_KEY) === "flat" ? "flat" : "sharp";

function getActiveNotes() {
    return accidentalMode === "flat" ? FLAT_NOTES : NOTES;
}

function getNoteIndex(note) {
    if (typeof note === "number") {
        return ((note % 12) + 12) % 12;
    }
    const sharpIdx = NOTES.indexOf(note);
    if (sharpIdx !== -1) return sharpIdx;
    return FLAT_NOTES.indexOf(note);
}

function formatNoteName(noteOrIndex) {
    const active = getActiveNotes();
    const idx = getNoteIndex(noteOrIndex);
    if (idx !== -1) return active[idx];
    return String(noteOrIndex ?? "");
}

const DISSAPPEAR_DELAY = 1500;
const WRONG_RESET_DELAY = 3000;
const TIMED_DURATION = 60;

const MODES = {
    practice: {
        title: "Practice Mode",
        hsKey: "highscore",
        showHighscore: true
    },
    timed: {
        title: "Timed Mode",
        hsKey: "highscore2",
        showHighscore: false
    },
    whatnote: {
        title: "What note is that?",
        hsKey: "highscore_whatnote",
        showHighscore: true
    },
    allpositions: {
        title: "All positions",
        hsKey: "highscore_allpositions",
        showHighscore: true
    },
    eartrainer: {
        title: "Ear trainer",
        hsKey: "highscore_eartrainer",
        showHighscore: true
    },
    interval: {
        title: "What interval is that?",
        hsKey: "highscore_interval",
        showHighscore: true
    },
    whatinterval: {
        title: "What interval is that?",
        hsKey: "highscore_interval",
        showHighscore: true
    },
    findinterval: {
        title: "Find the interval",
        hsKey: "highscore_findinterval",
        showHighscore: true
    },
    earinterval: {
        title: "Ear interval",
        hsKey: "highscore_earinterval",
        showHighscore: true
    }
};

const STRING_SAMPLE_DEFS = [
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

const QUOTES = [
    { text: "Whatever guitar I pick up I can make sound a certain way. You should be able to pick up a guitar and make it sound like you.", author: "Gary Moore" },
    { text: "It's fairly easy to coax tones out of a Les Paul, whereas a Telecaster won't give it up unless you put a lot of physical muscle into it.", author: "Gary Moore" },
    { text: "I'm a huge fan of the blues because it's honest. You can't fake it.", author: "Gary Moore" },
    { text: "I locked myself in my room, played guitar, wrote songs, and hoped to God I got somewhere.", author: "Eddie Van Halen" },
    { text: "I'd rather bomb with my own songs than make it with someone else's.", author: "Eddie Van Halen" },
    { text: "Everything I do is simple. That's why people trip, because everyone tries to do the cosmic trip.", author: "Eddie Van Halen" },
    { text: "There's always a difference between a person who has the feel and those who don't. The difference is in the amount of emotion expressed in your playing.", author: "Eddie Van Halen" },
    { text: "I used to sit on the edge of my bed with a six-pack of Schlitz malt talls and practice.", author: "Eddie Van Halen" },
    { text: "If you want to be a rock star or just be famous, then run down the street naked, you'll make the news or something. But if you want music to be your livelihood, then play, play, play and play!", author: "Eddie Van Halen" },
    { text: "You can tell your guitar things that you can't tell people. And it will answer you with things people can't tell you.", author: "Paul McCartney" },
    { text: "Music is like a psychiatrist.", author: "Paul McCartney" },
    { text: "A great guitar riff is like a great hook in a song — it grabs you immediately.", author: "Jimmy Page" },
    { text: "Sometimes those things can be a glorious success or...", author: "Jimmy Page" },
    { text: "Music doesn't lie. If there is something to be changed in this world, then it can only happen through music.", author: "Jimi Hendrix" },
    { text: "Sometimes you want to give up the guitar, you'll hate the guitar. But if you stick with it, you're gonna be rewarded.", author: "Jimi Hendrix" },
    { text: "Knowledge speaks, but wisdom listens.", author: "Jimi Hendrix" },
    { text: "Music is a safe kind of high.", author: "Jimi Hendrix" },
    { text: "The beautiful thing about learning is nobody can take it away from you.", author: "B.B. King" },
    { text: "Every note you play has to mean something.", author: "B.B. King" },
    { text: "The best way to learn is to play with people who are better than you.", author: "B.B. King" },
    { text: "The guitar is a small orchestra. It is polyphonic. Every string is a different color, a different voice.", author: "Andrés Segovia" },
    { text: "The guitar is the easiest instrument to play badly and the hardest to play well.", author: "Andrés Segovia" },
    { text: "Music is the shorthand of emotion.", author: "Leo Tolstoy" },
    { text: "One good thing about music, when it hits you, you feel no pain.", author: "Bob Marley" },
    { text: "Speed is a byproduct of accuracy.", author: "Guthrie Govan" },
    { text: "I started out playing guitar because Jimi Hendrix was my hero.", author: "Joe Satriani" },
    { text: "The first electric guitar I ever bought was a Les Paul copy.", author: "Slash" },
    { text: "I just wanted to play rhythm guitar — hide in the back and just play.", author: "Kurt Cobain" },
    { text: "To play a wrong note is insignificant; to play without passion is inexcusable.", author: "Ludwig van Beethoven" },
    { text: "Music is the mediator between the spiritual and the sensual life.", author: "Ludwig van Beethoven" },
    { text: "Mistakes are part of the dues one pays for a full life.", author: "Sophia Loren" },
    { text: "Don't play what's there, play what's not there.", author: "Miles Davis" },
    { text: "If you hit a wrong note, it's the next note that you play that determines if it's good or bad.", author: "Miles Davis" },
    { text: "It's not the notes you play, it's the notes you don't play.", author: "Miles Davis" },
    { text: "There are no wrong notes in jazz: only notes in the wrong places.", author: "Thelonious Monk" },
    { text: "I'm not a virtuoso, I'm just a guy who plays from the heart.", author: "Stevie Ray Vaughan" },
    { text: "When you're playing from your heart, you're not thinking about notes or scales.", author: "Stevie Ray Vaughan" },
    { text: "It's all about feeling and timing. A single note can say more than a hundred notes.", author: "David Gilmour" },
    { text: "My fingers have never been particularly fast, so I have to rely on melody and phrasing.", author: "David Gilmour" },
    { text: "I always felt the guitar was a voice.", author: "Brian May" },
    { text: "The guitar has a kind of grit and excitement possessed by nothing else.", author: "Brian May" },
    { text: "I wanted to be the best guitar player I could possibly be, and I practiced day and night.", author: "Randy Rhoads" },
    { text: "When you play the guitar, you're speaking another language.", author: "Carlos Santana" },
    { text: "I don't know anything about music. In my line you don't have to.", author: "Elvis Presley" },
    { text: "Rhythm is something you either have or don't have, but when you have it, you have it all over.", author: "Elvis Presley" },
    { text: "Without music, life would be a mistake.", author: "Friedrich Nietzsche" },
    { text: "Where words fail, music speaks.", author: "Hans Christian Andersen" },
    { text: "Life is like a beautiful melody, only the lyrics are messed up.", author: "Hans Christian Andersen" },
    { text: "Practice does not make perfect. Only perfect practice makes perfect.", author: "Vince Lombardi" },
    { text: "Amateurs practice until they get it right; professionals practice until they can't get it wrong.", author: "Julie Andrews" },
    { text: "The only thing better than singing is more singing.", author: "Ella Fitzgerald" },
    { text: "I'm still learning. Every time I pick up the guitar, I discover something new.", author: "Eric Clapton" },
    { text: "The blues are the roots and the other musics are the fruits.", author: "Willie Dixon" },
    { text: "You can't copy anybody and end with anything. If you copy, it means you're working without any real feeling.", author: "Billie Holiday" },
    { text: "If it sounds good, it is good.", author: "Duke Ellington" },
    { text: "Music is enough for a lifetime, but a lifetime is not enough for music.", author: "Sergei Rachmaninoff" },
    { text: "I never practice my guitar — from time to time I just open the case and throw in a piece of raw meat.", author: "Wes Montgomery" },
    { text: "When you love something, you don't mind putting in the hours.", author: "John Frusciante" },
    { text: "Music can change the world because it can change people.", author: "Bono" },
    { text: "I'm a musician because I couldn't do anything else.", author: "Mark Knopfler" },
    { text: "Practice is the price you pay for proficiency.", author: "John Petrucci" },
    { text: "A great riff is timeless.", author: "Tony Iommi" },
    { text: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" },
    { text: "Music expresses that which cannot be put into words and that which cannot remain silent.", author: "Victor Hugo" },
    { text: "After silence, that which comes nearest to expressing the inexpressible is music.", author: "Aldous Huxley" },
    { text: "One ought, every day at least, to hear a little song, read a good poem, see a fine picture, and, if it were possible, to speak a few reasonable words.", author: "Johann Wolfgang von Goethe" },
    { text: "Music is a moral law. It gives soul to the universe, wings to the mind, flight to the imagination, and charm and gaiety to life and to everything.", author: "Plato" },
    { text: "When words leave off, music begins.", author: "Heinrich Heine" },
    { text: "It's easy to play any musical instrument: all you have to do is touch the right key at the right time and the instrument will play itself.", author: "Johann Sebastian Bach" },
    { text: "The true beauty of music is that it connects people.", author: "Roy Ayers" },
    { text: "Creativity is intelligence having fun.", author: "Albert Einstein" },
    { text: "Melody is the essence of music.", author: "Wolfgang Amadeus Mozart" },
    { text: "The music is not in the notes, but in the silence between.", author: "Wolfgang Amadeus Mozart" },
    { text: "To stop the flow of music would be like the stopping of time itself, incredible and inconceivable.", author: "Aaron Copland" },
    { text: "Music is the universal language of mankind.", author: "Henry Wadsworth Longfellow" },
    { text: "He who sings scares away his woes.", author: "Miguel de Cervantes" },
    { text: "There are two means of refuge from the miseries of life: music and cats.", author: "Albert Schweitzer" },
    { text: "Tone is in your fingers.", author: "Ted Nugent" },
    { text: "If I don't practice one day, I know it; two days, the critics know it; three days, the public knows it.", author: "Jascha Heifetz" },
    { text: "There is no top. There are always further heights to reach.", author: "Jascha Heifetz" },
    { text: "Music is the wine that fills the cup of silence.", author: "Robert Fripp" },
    { text: "When I hear music, I fear no danger. I am invulnerable. I see no foe.", author: "Henry David Thoreau" },
    { text: "The guitar is a very personal instrument. You can't hide behind it.", author: "Paul Gilbert" },
    { text: "Every great player has their own touch, their own fingerprint on the string.", author: "Jeff Beck" },
    { text: "I always try to make the guitar sound like something other than a guitar.", author: "Tom Morello" },
    { text: "You can never play too slowly when you're learning something new.", author: "Paul Gilbert" },
    { text: "Technique is just a means to an end. The end is music.", author: "Steve Vai" },
    { text: "A musician should play music, not the instrument.", author: "Steve Vai" },
    { text: "If you're not making mistakes, you're not taking enough risks.", author: "Herbie Hancock" },
    { text: "You don't shoot the blues, you let it breathe.", author: "Albert King" }
];