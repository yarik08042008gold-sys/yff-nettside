
for (const yearText of document.querySelectorAll("[data-year]")) {
  yearText.textContent = new Date().getFullYear();
}


const menuButton = document.querySelector(".menu-toggle");
const menuLinks = document.querySelector(".nav-links");
const menuLabel = menuButton.querySelector(".sr-only");

function setMenuOpen(isOpen) {
  menuLinks.classList.toggle("open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuLabel.textContent = isOpen ? "Lukk meny" : "Åpne meny";
}

menuButton.addEventListener("click", () => {
  const menuIsOpen = menuLinks.classList.contains("open");
  setMenuOpen(!menuIsOpen);
});

menuButton.closest("nav").addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuLinks.classList.contains("open")) {
    setMenuOpen(false);
    menuButton.focus();
  }
});

menuButton.hidden = false;

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!prefersReducedMotion && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12 },
  );

  for (const element of document.querySelectorAll(".reveal")) {
    observer.observe(element);
  }
}
