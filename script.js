document.getElementById("y").textContent = new Date().getFullYear();

const root = document.documentElement;
const themeButton = document.getElementById("theme-toggle");
const metaTheme = document.querySelector('meta[name="theme-color"]');
const storedTheme = localStorage.getItem("portfolio-theme");

function applyTheme(theme) {
  root.dataset.theme = theme;
  metaTheme.setAttribute("content", theme === "dark" ? "#17112f" : "#17112f");
  themeButton.setAttribute("aria-label", theme === "dark" ? "Activar tema claro" : "Activar tema oscuro");
}

if (storedTheme) {
  applyTheme(storedTheme);
}

themeButton.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  localStorage.setItem("portfolio-theme", nextTheme);
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const carouselTrack = document.querySelector(".carousel-track");
const carouselSlides = Array.from(document.querySelectorAll(".carousel-slide"));
const carouselDots = Array.from(document.querySelectorAll(".carousel-dots button"));
const previousButton = document.getElementById("carousel-prev");
const nextButton = document.getElementById("carousel-next");
let carouselIndex = 0;
let carouselTimer;

function showCarouselSlide(index) {
  if (!carouselTrack || carouselSlides.length === 0) return;
  carouselIndex = (index + carouselSlides.length) % carouselSlides.length;
  carouselTrack.style.transform = `translateX(-${carouselIndex * 100}%)`;
  carouselSlides.forEach((slide, slideIndex) => {
    slide.setAttribute("aria-hidden", slideIndex === carouselIndex ? "false" : "true");
  });
  carouselDots.forEach((dot, dotIndex) => {
    dot.classList.toggle("active", dotIndex === carouselIndex);
    dot.setAttribute("aria-selected", dotIndex === carouselIndex ? "true" : "false");
  });
}

function restartCarouselTimer() {
  window.clearInterval(carouselTimer);
  carouselTimer = window.setInterval(() => showCarouselSlide(carouselIndex + 1), 7000);
}

previousButton?.addEventListener("click", () => {
  showCarouselSlide(carouselIndex - 1);
  restartCarouselTimer();
});
nextButton?.addEventListener("click", () => {
  showCarouselSlide(carouselIndex + 1);
  restartCarouselTimer();
});
carouselDots.forEach((dot) => {
  dot.addEventListener("click", () => {
    showCarouselSlide(Number(dot.dataset.index));
    restartCarouselTimer();
  });
});

showCarouselSlide(0);
restartCarouselTimer();
