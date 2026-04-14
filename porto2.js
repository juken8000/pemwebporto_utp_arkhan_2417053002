/* =============================================
   GAME PORTFOLIO — script.js
   Semua animasi & interaksi
============================================= */

/* ── 1. NAVBAR: hamburger & active link ── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('show');
  });
  // tutup menu kalau klik link
  mobileMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('show');
    });
  });
}

// Tandai link yang aktif berdasarkan halaman yang sedang dibuka
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-link').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  } else {
    link.classList.remove('active');
  }
});


/* ── 2. SCROLL REVEAL ── */
// Semua elemen dengan class "reveal" akan muncul saat di-scroll
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      revealObserver.unobserve(entry.target); // animasi hanya sekali
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));

// Langsung tampilkan elemen yang sudah ada di viewport saat halaman dibuka
setTimeout(() => {
  revealEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      el.classList.add('show');
    }
  });
}, 100);


/* ── 3. SKILL BARS ANIMASI ── */
// Bar skill akan mengisi saat terlihat di layar
const skillFills = document.querySelectorAll('.skill-fill[data-w]');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar = entry.target;
      const targetWidth = bar.getAttribute('data-w');
      setTimeout(() => {
        bar.style.width = targetWidth + '%';
      }, 200);
      skillObserver.unobserve(bar);
    }
  });
}, { threshold: 0.5 });

skillFills.forEach(bar => skillObserver.observe(bar));


/* ── 4. EFEK KETIK (Typed Text) ── */
// Dipakai di halaman Home untuk animasi role
const typedEl = document.getElementById('typed-text');
if (typedEl) {
  const texts = [
    'WEB DEVELOPER',
    'UI/UX ENTHUSIAST',
    'CODE CRAFTER',
    'FRONTEND EXPLORER',
  ];
  let textIndex   = 0;
  let charIndex   = 0;
  let isDeleting  = false;
  let typingSpeed = 100;

  function typeEffect() {
    const currentText = texts[textIndex];

    if (isDeleting) {
      // Hapus karakter
      typedEl.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    } else {
      // Tulis karakter
      typedEl.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100;
    }

    // Selesai mengetik — pause lalu hapus
    if (!isDeleting && charIndex === currentText.length) {
      isDeleting  = true;
      typingSpeed = 1500; // jeda sebelum hapus
    }

    // Selesai menghapus — pindah teks berikutnya
    if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex  = (textIndex + 1) % texts.length;
      typingSpeed = 400;
    }

    setTimeout(typeEffect, typingSpeed);
  }
  typeEffect();
}


/* ── 5. PAGE TRANSITION ── */
// Efek slide hitam saat berpindah halaman
const overlay = document.getElementById('page-overlay');

if (overlay) {
  // Masuk halaman: overlay slide keluar
  window.addEventListener('load', () => {
    overlay.style.transition = 'none';
    overlay.style.transformOrigin = 'right';
    overlay.style.transform = 'scaleX(1)';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        overlay.style.transition = 'transform 0.55s cubic-bezier(0.76,0,0.24,1)';
        overlay.style.transform  = 'scaleX(0)';
      });
    });
  });

  // Keluar halaman: overlay slide masuk
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto')) return;
    link.addEventListener('click', (e) => {
      e.preventDefault();
      overlay.style.transition   = 'transform 0.45s cubic-bezier(0.76,0,0.24,1)';
      overlay.style.transformOrigin = 'left';
      overlay.style.transform    = 'scaleX(1)';
      setTimeout(() => { window.location.href = href; }, 450);
    });
  });
}


/* ── 6. ANIMASI COUNTER (angka naik) ── */
// Dipakai untuk stat boxes (3+, 12+, dst)
const counters = document.querySelectorAll('[data-count]');

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el     = entry.target;
    const target = parseInt(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    let current  = 0;
    const step   = Math.ceil(target / 50);
    const timer  = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = current + suffix;
    }, 30);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.5 });

counters.forEach(el => counterObserver.observe(el));


/* ── 7. FILTER PROJECT ── */
// Tombol filter di halaman projects
const filterBtns = document.querySelectorAll('.filter-btn');
if (filterBtns.length) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('on'));
      btn.classList.add('on');
      const filter = btn.dataset.filter;
      document.querySelectorAll('.p-card[data-cat]').forEach(card => {
        const match = filter === 'all' || card.dataset.cat.includes(filter);
        card.style.transition    = 'opacity 0.3s, transform 0.3s';
        card.style.opacity       = match ? '1'    : '0.15';
        card.style.transform     = match ? ''     : 'scale(0.97)';
        card.style.pointerEvents = match ? 'auto' : 'none';
      });
    });
  });
}


/* ── 8. CONTACT FORM VALIDATION ── */
function handleSend() {
  const name    = document.getElementById('fname');
  const email   = document.getElementById('femail');
  const message = document.getElementById('fmessage');

  let valid = true;

  [name, email, message].forEach(el => {
    if (el && !el.value.trim()) {
      el.style.borderColor = '#ff4444';
      el.style.boxShadow   = '0 0 10px rgba(255,68,68,0.3)';
      valid = false;
      setTimeout(() => {
        el.style.borderColor = '';
        el.style.boxShadow   = '';
      }, 1500);
    }
  });

  if (!valid) return;

  // Sembunyikan form, tampilkan pesan sukses
  const form    = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  if (form && success) {
    form.style.display    = 'none';
    success.style.display = 'block';
  }
}


/* ── 9. GLITCH EFFECT LOGO ── */
// Logo di navbar akan glitch setiap beberapa detik
const logo = document.querySelector('.nav-logo');
if (logo) {
  setInterval(() => {
    logo.style.animation = 'none';
    logo.style.transform = `translate(${Math.random()*3-1.5}px, 0)`;
    logo.style.textShadow = `-2px 0 var(--pink), 2px 0 var(--cyan)`;
    setTimeout(() => {
      logo.style.transform  = '';
      logo.style.textShadow = '';
    }, 80);
  }, 4000);
}


/* ── 10. NAVBAR STICKY STYLE ── */
// Tambah background lebih gelap saat scroll
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(5,5,16,0.97)';
  } else {
    navbar.style.background = 'rgba(5,5,16,0.88)';
  }
});