const menu = document.querySelector(".menu");
const links = document.querySelector(".links");

if (menu && links) {
  menu.addEventListener("click", () => {
    const isOpen = links.classList.toggle("open");

    menu.setAttribute("aria-expanded", String(isOpen));
    menu.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  });

  links.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      links.classList.remove("open");
      menu.setAttribute("aria-expanded", "false");
      menu.setAttribute("aria-label", "Open navigation menu");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      links.classList.remove("open");
      menu.setAttribute("aria-expanded", "false");
      menu.setAttribute("aria-label", "Open navigation menu");
    }
  });
}

// Automatically update copyright year
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

// Back-to-top button
const topButton = document.querySelector(".top");

if (topButton) {
  window.addEventListener(
    "scroll",
    () => {
      topButton.classList.toggle("show", window.scrollY > 450);
    },
    { passive: true }
  );

  topButton.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}