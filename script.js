// ===== Fade-in elements as you scroll down =====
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

// ===== Click certificate to enlarge (lightbox) =====
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

function openLightbox(src, alt) {
  lightboxImg.src = src;
  lightboxImg.alt = alt || "Enlarged certificate";
  lightbox.classList.add("open");
  document.body.style.overflow = "hidden"; // stop page from scrolling
}

function closeLightbox() {
  lightbox.classList.remove("open");
  document.body.style.overflow = "";
}

// clicking the certificate image
document.querySelectorAll(".zoomable").forEach((img) => {
  img.addEventListener("click", () => openLightbox(img.src, img.alt));
});

// clicking "View certificate" button
document.querySelectorAll(".view-cert").forEach((btn) => {
  btn.addEventListener("click", () => openLightbox(btn.dataset.img));
});

// close by clicking anywhere, the X, or pressing Esc
lightbox.addEventListener("click", closeLightbox);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});
