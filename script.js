// --- 1. SLIDER HERO (BAGIAN ATAS) ---
let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slider .slide');

function showSlide(index) {
  slides.forEach(s => s.style.display = 'none');
  if (index >= slides.length) currentSlide = 0;
  else if (index < 0) currentSlide = slides.length - 1;
  else currentSlide = index;
  slides[currentSlide].style.display = 'block';
}
setInterval(() => showSlide(currentSlide + 1), 3000);

// --- 2. GALERI BERJALAN OTOMATIS ---
const gallery = document.querySelector('.gallery-grid');
let autoScroll = setInterval(() => {
  gallery.scrollLeft += 1;
  // Jika sudah sampai ujung, balik ke awal
  if (gallery.scrollLeft >= (gallery.scrollWidth - gallery.clientWidth)) {
    gallery.scrollLeft = 0;
  }
}, 20);

// Berhenti scroll saat kursor menyentuh galeri
gallery.addEventListener('mouseenter', () => clearInterval(autoScroll));
gallery.addEventListener('mouseleave', () => {
  autoScroll = setInterval(() => {
    gallery.scrollLeft += 1;
    if (gallery.scrollLeft >= (gallery.scrollWidth - gallery.clientWidth)) {
      gallery.scrollLeft = 0;
    }
  }, 20);
});

// --- 3. KLIK GAMBAR (LIGHTBOX) ---
const modal = document.getElementById("galleryModal");
const modalImg = document.getElementById("imgFull");
const closeBtn = document.querySelector(".close-modal");
const galleryImages = document.querySelectorAll(".gallery-item img");

galleryImages.forEach(img => {
  img.onclick = function() {
    modal.style.display = "block";
    modalImg.src = this.src;
  }
});

closeBtn.onclick = () => modal.style.display = "none";
window.onclick = (e) => { if (e.target == modal) modal.style.display = "none"; };