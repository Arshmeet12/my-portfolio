
// Mobile navigation
const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');

menu?.addEventListener('click', () => {
  nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', nav.classList.contains('open'));
});

nav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('open'));
});

// Scroll reveal animations
const revealElements = document.querySelectorAll(
  '.about, .work, .studio, .contact, .grid article, .split'
);

revealElements.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealElements.forEach(el => observer.observe(el));
// Magical purple sparkle trail
const sparkles = ["✦", "✧", "⋆", "✳", "·"];

document.addEventListener("mousemove", (e) => {
  if (Math.random() > 0.45) return;

  const sparkle = document.createElement("span");
  sparkle.className = "sparkle-dust";

  sparkle.textContent =
    sparkles[Math.floor(Math.random() * sparkles.length)];

  sparkle.style.left = e.clientX + "px";
  sparkle.style.top = e.clientY + "px";

  sparkle.style.setProperty("--x", (Math.random() - 0.5) * 65 + "px");
  sparkle.style.setProperty("--y", (Math.random() - 0.5) * 65 + "px");
  sparkle.style.fontSize = (8 + Math.random() * 13) + "px";

  document.body.appendChild(sparkle);

  setTimeout(() => sparkle.remove(), 900);
});