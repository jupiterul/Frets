applySiteTheme(localStorage.getItem(THEME_STORAGE_KEY) || SITE_THEMES[0].id);
initThemePopup();
initHeaderMenu();
initParticles();

gamemodearea.style.display = "none";
highscoredisplay.innerHTML = `Your best score was: <span style="color: var(--text-white)">${highscore}</span>`;
generatefretboard();
draw();
start();
loadGuitarSamples();
changequote();
setInterval(changequote, 8000);