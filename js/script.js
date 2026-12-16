const menuButton = document.querySelector(".menu-toggle");
const menuLinks = document.querySelector(".nav-links");
const menuLabel = menuButton.querySelector(".sr-only");

function setMenuOpen(isOpen) {
  menuLinks.classList.toggle("open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuLabel.textContent = isOpen ? "Lukk meny" : "Åpne meny";
}

menuButton.addEventListener("click", () => {
  setMenuOpen(!menuLinks.classList.contains("open"));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuLinks.classList.contains("open")) {
    setMenuOpen(false);
    menuButton.focus();
  }
});

function closeMenuOutside(event) {
  if (!menuButton.contains(event.target) && !menuLinks.contains(event.target)) {
    setMenuOpen(false);
  }
}

document.addEventListener("click", closeMenuOutside);
document.addEventListener("focusin", closeMenuOutside);
menuButton.hidden = false;
