const themeButton = document.querySelector("#theme-toggle");
const themeKey = "portfolio-theme";

function updateButton(isDark) {
    themeButton.textContent = isDark
        ? "Switch to light mode"
        : "Switch to dark mode";
}

try {
    if (localStorage.getItem(themeKey) === "dark") {
        document.body.classList.add("dark-mode");
    }
} catch {
}

updateButton(document.body.classList.contains("dark-mode"));
themeButton.hidden = false;

themeButton.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-mode");
    updateButton(isDark);

    try {
        localStorage.setItem(themeKey, isDark ? "dark" : "light");
    } catch {
    }
});