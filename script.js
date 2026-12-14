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

// ===== PROJECTS: click card to expand =====
const modal = document.getElementById("project-modal");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalChips = document.getElementById("modal-chips");
const modalDetails = document.getElementById("modal-details");

function openModal(card) {
  const img = card.querySelector("img");
  modalImg.src = img.src;
  modalImg.alt = img.alt;
  modalTitle.textContent = card.querySelector("h3").textContent;
  modalChips.innerHTML = card.querySelector(".chips").innerHTML;
  modalDetails.innerHTML = card.querySelector(".project-details").innerHTML;
  modal.querySelector(".modal-panel").scrollTop = 0; // start at top
  modal.classList.add("open");
  document.body.style.overflow = "hidden"; // stop page from scrolling
}

function closeModal() {
  modal.classList.remove("open");
  document.body.style.overflow = "";
}

document.querySelectorAll(".project.clickable").forEach((card) => {
  card.addEventListener("click", () => openModal(card));
});

// close by clicking the dark background or the X
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
modal.querySelector(".modal-close").addEventListener("click", closeModal);

// ===== CERTIFICATES: click to enlarge image =====
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

function openLightbox(src, alt) {
  lightboxImg.src = src;
  lightboxImg.alt = alt || "Enlarged certificate";
  lightbox.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.remove("open");
  document.body.style.overflow = "";
}

document.querySelectorAll(".zoomable").forEach((img) => {
  img.addEventListener("click", () => openLightbox(img.src, img.alt));
});

document.querySelectorAll(".view-cert").forEach((btn) => {
  btn.addEventListener("click", () => openLightbox(btn.dataset.img));
});

// close by clicking the dark background or the X
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.getElementById("lightbox-close").addEventListener("click", closeLightbox);

// ===== Esc key closes any popup =====
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
    closeLightbox();
  }
});
