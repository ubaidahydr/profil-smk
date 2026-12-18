// script.js
document.addEventListener('DOMContentLoaded', function () {

  // ===== 1. HAMBURGER MENU TOGGLE =====
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      navLinks.classList.toggle('active');
    });

    // Tutup menu saat link diklik (opsional, biar lebih nyaman di mobile)
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('active');
      });
    });
  }

  // ===== 2. FORM KONTAK – SEND ALERT (simulasi) =====
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault(); // Mencegah reload halaman

      // Ambil nilai input
      const name = this.querySelector('input[type="text"]').value.trim();
      const email = this.querySelector('input[type="email"]').value.trim();
      const message = this.querySelector('textarea').value.trim();

      // Validasi sederhana
      if (name === '' || email === '' || message === '') {
        alert('⚠️ Semua kolom harus diisi!');
        return;
      }

      // Tampilkan pesan sukses
      alert('✅ Pesan berhasil dikirim!\n\nNama: ' + name + '\nEmail: ' + email + '\nPesan: ' + message);

      // Reset form (opsional)
      this.reset();
    });
  }

  // ===== 3. BONUS: SMOOTH SCROLL UNTUK NAV LINK (tanpa tambahan library) =====
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const offsetTop = targetElement.getBoundingClientRect().top + window.pageYOffset - 70; // 70px = tinggi navbar
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });

});