"use strict";

const themeButton = document.querySelector(".theme-button");
const themeKey = "coursework-portfolio-theme";

function readTheme() {
    try {
        return localStorage.getItem(themeKey);
    } catch {
        return null;
    }
}

function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    themeButton.textContent = theme === "dark" ? "Light mode" : "Dark mode";
}

applyTheme(readTheme() === "dark" ? "dark" : "light");
themeButton.hidden = false;

themeButton.addEventListener("click", () => {
    const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(theme);

    try {
        localStorage.setItem(themeKey, theme);
    } catch {
        // The theme still works when browser storage is unavailable.
    }
});

const promptButton = document.querySelector(".prompt-button");
const promptText = document.querySelector(".prompt-text");
const prompts = [
    promptText.textContent,
    "Take the scenic route. The shortest route gets plenty of attention.",
    "Let one favorite song set your pace. Save the sprint for the chorus.",
    "Give your walk a dramatic title. “A Trip Around the Block” can be the subtitle.",
    "Look for a bench with a good view. Give it an unnecessarily detailed review.",
];
let currentPrompt = 0;

promptButton.hidden = false;
promptButton.addEventListener("click", () => {
    currentPrompt = (currentPrompt + 1) % prompts.length;
    promptText.textContent = prompts[currentPrompt];
});
