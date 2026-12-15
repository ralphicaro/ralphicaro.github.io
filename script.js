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

// ===== LOGO: click to go back to the very top =====
document.querySelector(".logo").addEventListener("click", (e) => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
  history.replaceState(null, "", location.pathname); // removes #top from the link
});

// ===== MOUSE EFFECTS =====

// --- Cards tilt in 3D + light follows the cursor ---
// maxTilt = how far it tilts (degrees), lift = how high it rises, zoom = how much it grows
function addTilt(el, maxTilt, lift, zoom) {
  el.addEventListener("mousemove", (e) => {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;   // 0 (left) to 1 (right)
    const y = (e.clientY - r.top) / r.height;   // 0 (top) to 1 (bottom)
    const rotateX = (0.5 - y) * maxTilt * 2;
    const rotateY = (x - 0.5) * maxTilt * 2;

    el.style.transition = "transform 0.08s linear, box-shadow 0.35s, border-color 0.35s";
    el.style.transform =
      `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(${lift}px) scale(${zoom})`;
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
  });

  el.addEventListener("mouseleave", () => {
    el.style.transition = "transform 0.6s cubic-bezier(0.2, 0.9, 0.3, 1.2), box-shadow 0.35s, border-color 0.35s";
    el.style.transform = ""; // springs back to normal
  });
}

document.querySelectorAll(".project").forEach((card) => addTilt(card, 10, -8, 1.03));
document.querySelectorAll(".skill").forEach((card) => addTilt(card, 18, -5, 1.06));

// --- About & Contact boxes: light only, no tilt ---
document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  });
});

// --- Profile picture follows the mouse anywhere in the top section ---
const hero = document.querySelector(".hero");
const heroImg = document.querySelector(".hero-img");

hero.addEventListener("mousemove", (e) => {
  const r = heroImg.getBoundingClientRect();
  const centerX = r.left + r.width / 2;
  const centerY = r.top + r.height / 2;

  // how far the mouse is from the picture (-1 to 1)
  const dx = Math.max(-1, Math.min(1, (e.clientX - centerX) / (window.innerWidth / 2)));
  const dy = Math.max(-1, Math.min(1, (e.clientY - centerY) / (window.innerHeight / 2)));

  heroImg.style.transition = "transform 0.15s ease-out";
  heroImg.style.transform =
    `perspective(700px) rotateY(${dx * 20}deg) rotateX(${-dy * 20}deg) translate(${dx * 14}px, ${dy * 14}px)`;
});

hero.addEventListener("mouseleave", () => {
  heroImg.style.transition = "transform 0.6s ease";
  heroImg.style.transform = "";
});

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
