// Fade-in elements as you scroll down
const items = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // small delay so grid items pop in one by one
      setTimeout(() => entry.target.classList.add("show"), i * 100);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

items.forEach((item) => observer.observe(item));
