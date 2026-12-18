
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const currentYear = document.getElementById("currentYear");

const savedTheme = localStorage.getItem("portfolio-theme") || "light";
root.setAttribute("data-theme", savedTheme);

function updateThemeIcon() {
    if (!themeToggle) return;

    const isDark = root.getAttribute("data-theme") === "dark";
    if (themeIcon) themeIcon.textContent = isDark ? "☀" : "☾";
    themeToggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
    themeToggle.setAttribute("aria-pressed", isDark ? "true" : "false");
}

updateThemeIcon();

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const newTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", newTheme);
        localStorage.setItem("portfolio-theme", newTheme);
        updateThemeIcon();
    });
}

function setMenuOpen(open) {
    if (!menuToggle || !navLinks) return;

    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    navLinks.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
}

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") setMenuOpen(false);
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 700) setMenuOpen(false);
    });
}

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}
