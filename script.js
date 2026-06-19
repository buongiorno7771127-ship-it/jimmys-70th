const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".global-nav");
const progress = document.querySelector(".scroll-progress span");
const hero = document.querySelector(".hero-image");

menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  document.body.style.overflow = open ? "hidden" : "";
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  });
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

const countObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const element = entry.target;
    const target = Number(element.dataset.count);
    const duration = 1000;
    const started = performance.now();
    const tick = (now) => {
      const ratio = Math.min((now - started) / duration, 1);
      element.textContent = Math.round(target * (1 - Math.pow(1 - ratio, 3)));
      if (ratio < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    countObserver.unobserve(element);
  });
}, { threshold: 0.5 });

document.querySelectorAll(".count-up").forEach((element) => countObserver.observe(element));

window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  if (window.scrollY < window.innerHeight) {
    hero.style.transform = `translateY(${window.scrollY * 0.06}px) scale(1.01)`;
  }
}, { passive: true });

const lineDialog = document.querySelector(".line-dialog");
document.querySelector("[data-line-pending]").addEventListener("click", () => lineDialog.showModal());
document.querySelector(".dialog-close").addEventListener("click", () => lineDialog.close());
lineDialog.addEventListener("click", (event) => {
  if (event.target === lineDialog) lineDialog.close();
});
