const slides = [
  {
    title: "Precision molding systems for tomorrow's production.",
    copy: "Integrated elastomer production cells, automation, controls, and lifecycle service from one engineering partner."
  },
  {
    title: "Automation cells shaped around your parts.",
    copy: "From handling to quality data, each production concept is configured around practical factory workflows."
  },
  {
    title: "Service continuity from startup to retrofit.",
    copy: "Remote diagnostics, spare parts planning, operator training, and modernization support keep equipment productive."
  }
];

const titleEl = document.querySelector("[data-slide-title]");
const copyEl = document.querySelector("[data-slide-copy]");
const dots = Array.from(document.querySelectorAll(".hero-dots button"));
const prevBtn = document.querySelector(".hero-prev");
const nextBtn = document.querySelector(".hero-next");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const searchToggle = document.querySelector(".search-toggle");
const searchPanel = document.querySelector(".site-search");
const toTop = document.querySelector(".to-top");
let slideIndex = 0;

function showSlide(index) {
  slideIndex = (index + slides.length) % slides.length;
  titleEl.textContent = slides[slideIndex].title;
  copyEl.textContent = slides[slideIndex].copy;
  dots.forEach((dot, dotIndex) => {
    dot.classList.toggle("is-active", dotIndex === slideIndex);
  });
}

prevBtn?.addEventListener("click", () => showSlide(slideIndex - 1));
nextBtn?.addEventListener("click", () => showSlide(slideIndex + 1));
dots.forEach((dot, index) => dot.addEventListener("click", () => showSlide(index)));

menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("menu-open", isOpen);
});

navLinks?.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    navLinks.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  }
});

searchToggle?.addEventListener("click", () => {
  const isOpen = searchPanel.classList.toggle("is-open");
  searchToggle.setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("search-open", isOpen);
  if (isOpen) {
    document.querySelector("#search-input")?.focus();
  }
});

searchPanel?.addEventListener("submit", (event) => {
  event.preventDefault();
  const input = searchPanel.querySelector("input");
  if (input.value.trim()) {
    input.value = "";
    input.placeholder = "Search request sent";
  }
});

document.querySelector(".newsletter")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const input = event.currentTarget.querySelector("input");
  input.value = "";
  input.placeholder = "Subscription captured";
});

toTop?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function updateScrollState() {
  document.body.classList.toggle("has-scrolled", window.scrollY > 420);
}

window.addEventListener("scroll", updateScrollState, { passive: true });
updateScrollState();

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    navLinks?.classList.remove("is-open");
    searchPanel?.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
    searchToggle?.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open", "search-open");
  }
});

if (window.lucide) {
  window.lucide.createIcons();
}
