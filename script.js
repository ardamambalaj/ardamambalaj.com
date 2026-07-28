/* ============================================
   ARDAM AMBALAJ - Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ---------- Page Loader ----------
  const pageLoader = document.getElementById('pageloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      pageLoader.classList.add('loaded');
    }, 600);
  });

  // Fallback: hide loader after 3 seconds
  setTimeout(() => {
    pageLoader.classList.add('loaded');
  }, 3000);

  // ---------- Navbar Scroll Effect ----------
  const navbar = document.getElementById('navbar');
  let lastScrollY = 0;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    if (scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    lastScrollY = scrollY;
  });

  // ---------- Mobile Menu ----------
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');

  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      mobileToggle.classList.toggle('active');
    });
  }

  // Close mobile menu on link click
  document.querySelectorAll('.nav-links a:not(.btn-contact)').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      mobileToggle.classList.remove('active');
    });
  });

  // ---------- Active Nav Link on Scroll ----------
  const sections = document.querySelectorAll('section[id]');
  const navLinkElements = document.querySelectorAll('.nav-links a:not(.btn-contact)');

  function updateActiveNav() {
    const scrollPos = window.scrollY + 150;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinkElements.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav);

  // ---------- Hero Slider ----------
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.slider-dot');
  const prevBtn = document.getElementById('sliderPrev');
  const nextBtn = document.getElementById('sliderNext');
  let currentSlide = 0;
  let slideInterval;

  function goToSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');

    // Reset hero content animation
    resetHeroAnimations();
  }

  function resetHeroAnimations() {
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
      const animatedElements = heroContent.querySelectorAll('h1, .hero-subtitle, .hero-desc, .hero-cta');
      animatedElements.forEach(el => {
        el.style.animation = 'none';
        el.offsetHeight; // Trigger reflow
        el.style.animation = '';
      });
    }
  }

  function nextSlide() {
    goToSlide(currentSlide + 1);
  }

  function prevSlide() {
    goToSlide(currentSlide - 1);
  }

  function startSlideshow() {
    slideInterval = setInterval(nextSlide, 6000);
  }

  function stopSlideshow() {
    clearInterval(slideInterval);
  }

  if (nextBtn) nextBtn.addEventListener('click', () => { stopSlideshow(); nextSlide(); startSlideshow(); });
  if (prevBtn) prevBtn.addEventListener('click', () => { stopSlideshow(); prevSlide(); startSlideshow(); });

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      stopSlideshow();
      goToSlide(parseInt(dot.dataset.index));
      startSlideshow();
    });
  });

  startSlideshow();

  // ---------- Scroll Animations ----------
  const animateElements = document.querySelectorAll('.animate-on-scroll');

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -80px 0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animateElements.forEach(el => observer.observe(el));

  // ---------- Counter Animation ----------
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        animateCounter(el, target);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => counterObserver.observe(el));

  function animateCounter(element, target) {
    let current = 0;
    const increment = target / 60;
    const duration = 2000;
    const stepTime = duration / 60;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      element.textContent = Math.floor(current) + '+';
    }, stepTime);
  }

  // ---------- Parallax Effect ----------
  const parallaxBgs = document.querySelectorAll('.parallax-bg');

  function updateParallax() {
    const scrollY = window.scrollY;

    parallaxBgs.forEach(bg => {
      const section = bg.closest('.parallax-section');
      if (!section) return;

      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const windowHeight = window.innerHeight;

      // Only apply parallax when section is in view
      if (scrollY + windowHeight > sectionTop && scrollY < sectionTop + sectionHeight) {
        const offset = (scrollY - sectionTop + windowHeight) * 0.15;
        bg.style.transform = `translateY(${-offset}px)`;
      }
    });
  }

  window.addEventListener('scroll', updateParallax);
  updateParallax();

  // ---------- Smooth Scroll for Anchor Links ----------
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        e.preventDefault();
        const offsetTop = targetSection.offsetTop - 70;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });

  // ---------- Back to Top ----------
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---------- Contact Form ----------
  // ---------- Contact Form - WhatsApp Button ----------
  const whatsappBtn = document.getElementById('whatsappBtn');
  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', () => {
      const form = document.getElementById('contactForm');
      const name = form.querySelector('[name="name"]').value || '';
      const email = form.querySelector('[name="email"]').value || '';
      const subject = form.querySelector('[name="subject"]').value || '';
      const phone = form.querySelector('[name="phone"]').value || '';
      const message = form.querySelector('[name="message"]').value || '';

      let text = `Merhaba, ardamambalaj.com üzerinden yazıyorum.%0A%0A`;
      if (name) text += `Ad Soyad: ${name}%0A`;
      if (email) text += `E-Posta: ${email}%0A`;
      if (subject) text += `Konu: ${subject}%0A`;
      if (phone) text += `Telefon: ${phone}%0A`;
      if (message) text += `%0AMesaj:%0A${message}`;

      window.open(`https://wa.me/905309408234?text=${text}`, '_blank');
    });
  }

  // ---------- Feature Cards Parallax on Scroll ----------
  const featureCards = document.querySelectorAll('.feature-card');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const windowHeight = window.innerHeight;

    featureCards.forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      if (rect.top < windowHeight && rect.bottom > 0) {
        const offset = (windowHeight - rect.top) * 0.02 * (index + 1);
        card.style.transform = `translateY(${-offset}px)`;
      }
    });
  });

});
