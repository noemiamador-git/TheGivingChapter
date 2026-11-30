
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".navigation");

// Mobile navigation toggle
toggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");

  toggle.setAttribute("aria-expanded", String(isOpen));
});

// Close navigation after clicking a link
nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");

    toggle.setAttribute("aria-expanded", "false");
  });
});
