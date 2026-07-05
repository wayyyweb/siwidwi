/* =====================================================
   SIWI DWI NUGROHO — PORTFOLIO SCRIPT
===================================================== */
document.addEventListener('DOMContentLoaded', () => {

  /* ---------- PRELOADER ---------- */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hide');
      document.body.style.overflow = '';
      playHeroIntro();
    }, 500);
  });

  /* ---------- AOS INIT ---------- */
  if (window.AOS) {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
      disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
    });
  }

  /* ---------- SCROLLREVEAL (supplementary reveal for hero eyebrow/desc) ---------- */
  if (window.ScrollReveal) {
    ScrollReveal().reveal('.hero-desc, .hero-actions', {
      distance: '20px',
      duration: 900,
      delay: 300,
      easing: 'cubic-bezier(.16,1,.3,1)',
      origin: 'bottom',
      interval: 120
    });
  }

  /* ---------- CUSTOM CURSOR ---------- */
  const cursorDot = document.querySelector('.cursor-dot');
  const cursorRing = document.querySelector('.cursor-ring');
  const isTouch = window.matchMedia('(hover:none), (pointer:coarse)').matches;

  if (!isTouch && cursorDot && cursorRing) {
    let ringX = 0, ringY = 0, mouseX = 0, mouseY = 0;
    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX; mouseY = e.clientY;
      cursorDot.style.left = mouseX + 'px';
      cursorDot.style.top = mouseY + 'px';
    });
    function animateRing() {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      cursorRing.style.left = ringX + 'px';
      cursorRing.style.top = ringY + 'px';
      requestAnimationFrame(animateRing);
    }
    animateRing();

    document.querySelectorAll('a, button, .magnetic, .tilt').forEach(el => {
      el.addEventListener('mouseenter', () => cursorRing.classList.add('active'));
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('active'));
    });
  }

  /* ---------- SCROLL PROGRESS BAR ---------- */
  const progressBar = document.getElementById('scrollProgressBar');
  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = percent + '%';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  /* ---------- NAVBAR SCROLL STATE ---------- */
  const nav = document.getElementById('mainNav');
  function toggleNavState() {
    if (window.scrollY > 40) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }
  window.addEventListener('scroll', toggleNavState, { passive: true });
  toggleNavState();

  // close mobile menu on link click
  document.querySelectorAll('#navMenu .nav-link').forEach(link => {
    link.addEventListener('click', () => {
      const collapse = document.getElementById('navMenu');
      if (collapse.classList.contains('show') && window.bootstrap) {
        bootstrap.Collapse.getOrCreateInstance(collapse).hide();
      }
    });
  });

  /* ---------- BACK TO TOP ---------- */
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) backToTop.classList.add('show');
    else backToTop.classList.remove('show');
  }, { passive: true });
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- TYPED.JS ROLE ---------- */
  if (window.Typed) {
    new Typed('#typed-role', {
      strings: ['Full Stack Developer', 'PHP Developer', 'Frontend Developer', 'Backend Developer', 'Web Designer'],
      typeSpeed: 55,
      backSpeed: 30,
      backDelay: 1400,
      loop: true,
      showCursor: false
    });
  }

  /* ---------- PARTICLES.JS ---------- */
  if (window.particlesJS) {
    particlesJS('particles-js', {
      particles: {
        number: { value: 46, density: { enable: true, value_area: 900 } },
        color: { value: ['#3B82F6', '#8B5CF6', '#EC4899'] },
        shape: { type: 'circle' },
        opacity: { value: 0.35, random: true },
        size: { value: 3, random: true },
        line_linked: { enable: true, distance: 140, color: '#3B82F6', opacity: 0.15, width: 1 },
        move: { enable: true, speed: 1.1, direction: 'none', random: true, out_mode: 'out' }
      },
      interactivity: {
        detect_on: 'canvas',
        events: {
          onhover: { enable: true, mode: 'grab' },
          onclick: { enable: true, mode: 'push' },
          resize: true
        },
        modes: {
          grab: { distance: 140, line_linked: { opacity: 0.3 } },
          push: { particles_nb: 3 }
        }
      },
      retina_detect: true
    });
  }

  /* ---------- HERO MOUSE PARALLAX ---------- */
  const hero = document.getElementById('hero');
  const blobs = document.querySelectorAll('.hero-blob');
  const shapes = document.querySelectorAll('.hero-shapes .shape');
  if (hero && !isTouch) {
    hero.addEventListener('mousemove', (e) => {
      const { innerWidth: w, innerHeight: h } = window;
      const x = (e.clientX - w / 2) / w;
      const y = (e.clientY - h / 2) / h;
      blobs.forEach((blob, i) => {
        const depth = (i + 1) * 12;
        blob.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
      });
      shapes.forEach((shape, i) => {
        const depth = (i + 1) * 6;
        shape.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
      });
    });
  }

  /* ---------- HERO LOAD ANIMATION (GSAP) ---------- */
  function playHeroIntro() {
    if (!window.gsap) return;
    gsap.from('.eyebrow', { y: 24, opacity: 0, duration: 0.7, ease: 'power3.out' });
    gsap.from('.hero-title', { y: 30, opacity: 0, duration: 0.8, delay: 0.1, ease: 'power3.out' });
    gsap.from('.hero-role', { y: 24, opacity: 0, duration: 0.8, delay: 0.22, ease: 'power3.out' });
    gsap.from('.hero-photo-wrap', { scale: 0.8, opacity: 0, duration: 1, delay: 0.2, ease: 'back.out(1.6)' });
  }

  /* ---------- GSAP SCROLLTRIGGER: SECTION HEADS SUBTLE PARALLAX ---------- */
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    document.querySelectorAll('.hero-blob').forEach((blob, i) => {
      gsap.to(blob, {
        y: (i + 1) * -60,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.6 }
      });
    });
  }

  /* ---------- COUNT UP (ABOUT STATS) ---------- */
  const counters = document.querySelectorAll('.stat-num');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObserver.observe(c));

  function animateCount(el) {
    const target = parseInt(el.dataset.count, 10);
    const duration = 1600;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    }
    requestAnimationFrame(tick);
  }

  /* ---------- SKILL PROGRESS BARS + CIRCULAR ---------- */
  const skillBars = document.querySelectorAll('.progress-skill');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target.querySelector('.progress-skill-fill');
        fill.style.width = entry.target.dataset.percent + '%';
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  skillBars.forEach(bar => skillObserver.observe(bar));

  const circleRadius = 52;
  const circumference = 2 * Math.PI * circleRadius;
  document.querySelectorAll('.circular-progress').forEach(cp => {
    const fillCircle = cp.querySelector('.cp-fill');
    fillCircle.style.strokeDasharray = circumference;
    fillCircle.style.strokeDashoffset = circumference;
  });
  const circleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const percent = parseInt(entry.target.dataset.percent, 10);
        const fillCircle = entry.target.querySelector('.cp-fill');
        const offset = circumference - (percent / 100) * circumference;
        fillCircle.style.strokeDashoffset = offset;
        circleObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  document.querySelectorAll('.circular-progress').forEach(cp => circleObserver.observe(cp));

  /* ---------- TILT EFFECT (TOOLS) ---------- */
  document.querySelectorAll('.tilt').forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `perspective(400px) rotateX(${-y / 8}deg) rotateY(${x / 8}deg) translateY(-4px)`;
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });

  /* ---------- PORTFOLIO FILTER ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      portfolioItems.forEach(item => {
        const match = filter === 'all' || item.dataset.cat === filter;
        item.classList.toggle('hide', !match);
      });
    });
  });

  /* ---------- MAGNETIC BUTTONS ---------- */
  document.querySelectorAll('.magnetic').forEach(el => {
    if (isTouch) return;
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${x * 0.18}px, ${y * 0.35}px)`;
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });

  /* ---------- BUTTON RIPPLE ---------- */
  document.querySelectorAll('.ripple').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const circle = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      circle.className = 'ripple-circle';
      circle.style.width = circle.style.height = size + 'px';
      circle.style.left = (e.clientX - rect.left - size / 2) + 'px';
      circle.style.top = (e.clientY - rect.top - size / 2) + 'px';
      this.appendChild(circle);
      setTimeout(() => circle.remove(), 650);
    });
  });

  /* ---------- DOWNLOAD CV (placeholder) ---------- */
  const downloadBtn = document.getElementById('downloadCvBtn');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.alert('CV akan segera tersedia. Silakan hubungi saya langsung via WhatsApp untuk saat ini.');
    });
  }

  /* ---------- CONTACT FORM (front-end demo only) ---------- */
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }
      formStatus.textContent = 'Mengirim pesan...';
      formStatus.style.color = 'var(--subtext)';
      setTimeout(() => {
        formStatus.textContent = 'Pesan terkirim! Terima kasih, saya akan segera membalas.';
        formStatus.style.color = 'var(--success)';
        contactForm.reset();
      }, 900);
    });
  }

  /* ---------- ACTIVE NAV LINK ON SCROLL ---------- */
  const sections = document.querySelectorAll('main section, .hero');
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { threshold: 0.4, rootMargin: '-80px 0px -60% 0px' });
  sections.forEach(sec => { if (sec.id) sectionObserver.observe(sec); });

});
