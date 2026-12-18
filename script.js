
/* DARK MODE AND LIGHT MODE */

const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;

// Load saved theme
const savedTheme = localStorage.getItem("portfolio-theme") || "light";

root.setAttribute("data-theme", savedTheme);

// Update theme button icon
function updateThemeIcon() {
    if (!themeToggle) return;

    themeToggle.textContent =
        root.getAttribute("data-theme") === "dark" ? "☀" : "☾";
}

updateThemeIcon();

// Toggle theme
if (themeToggle) {
    themeToggle.addEventListener("click", () => {

        const currentTheme = root.getAttribute("data-theme");

        const newTheme =
            currentTheme === "dark" ? "light" : "dark";

        root.setAttribute("data-theme", newTheme);

        localStorage.setItem("portfolio-theme", newTheme);

        updateThemeIcon();
    });
}
