
// DARK & LIGHT MODE

const themeToggle = document.getElementById("theme-toggle");

// Load saved theme
const savedTheme = localStorage.getItem("website-theme");

if (savedTheme === "light") {
    document.body.classList.add("light-mode");
}

// Update theme icon
function updateThemeIcon() {

    if (!themeToggle) return;

    if (document.body.classList.contains("light-mode")) {
        themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
        themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }
}

updateThemeIcon();

// Toggle theme
if (themeToggle) {

    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("light-mode");

        if (document.body.classList.contains("light-mode")) {
            localStorage.setItem("website-theme", "light");
        } else {
            localStorage.setItem("website-theme", "dark");
        }

        updateThemeIcon();

    });

}
