document.addEventListener("DOMContentLoaded", () => {
  // --- Smooth nav scrolling (navbar links) ---
  document.querySelectorAll("nav a").forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (!target) return;
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: "smooth",
      });
    });
  });

  // --- Fade-up reveal for elements with .fade-up ---
  const fadeEls = document.querySelectorAll(".fade-up");
  if (fadeEls.length) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible"); // triggers CSS transition
            obs.unobserve(entry.target); // animate only once
          }
        });
      },
      {
        root: null,
        rootMargin: "0px 0px -10% 0px", // start a little before element fully enters
        threshold: 0.12,
      }
    );

    fadeEls.forEach((el) => {
      // ensure the element starts hidden (in case CSS didn't)
      el.style.willChange = "opacity, transform";
      observer.observe(el);
    });
  }
});

function toggleMenu() {
  const menu = document.getElementById("mobileMenu");
  const icon = document.getElementById("hamburger");

  if (!menu || !icon) {
    console.error("Missing #mobileMenu or #hamburger element");
    return;
  }

  menu.classList.toggle("show");
  icon.classList.toggle("active");
}

function closeMenu() {
  const menu = document.getElementById("mobileMenu");
  const icon = document.getElementById("hamburger");

  if (!menu || !icon) return;

  menu.classList.remove("show");
  icon.classList.remove("active");
}

// Close mobile menu when clicking any nav link
document.querySelectorAll("nav a").forEach((link) => {
  link.addEventListener("click", () => {
    closeMenu();
  });
});
