const toggle = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    toggle.src = "./icons/mode.svg";
}

toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        toggle.src = "./icons/mode.svg";
        localStorage.setItem("theme", "dark");
    } else {
        toggle.src = "./icons/mode.svg";
        localStorage.setItem("theme", "light");
    }
});