/* =============================================
   DNT COMPLIANCE — MAIN SCRIPT
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
  /* ---- Theme Management ---- */
  const initTheme = () => {
    const savedTheme = localStorage.getItem('dnt-theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
  };
  
  // Run immediately to avoid flash
  initTheme();

  const themeToggleBtns = document.querySelectorAll('.theme-toggle');
  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('dnt-theme', newTheme);
      
      // Optional: Add haptic feedback or sound if desired
    });
  });

  /* ---- Scroll Progress Bar ---- */
  const progressBar = document.getElementById('scroll-progress');
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      const total = document.body.scrollHeight - window.innerHeight;
      const pct = total > 0 ? scrolled / total : 0;
      progressBar.style.transform = `scaleX(${pct})`;
    }, { passive: true });
  }

  /* ---- Sticky Nav ---- */
  const nav = document.getElementById('main-nav');
  if (nav) {
    const onScroll = () => {
      if (window.scrollY > 20) nav.classList.add('scrolled');
      else nav.classList.remove('scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---- Mobile Menu Toggle ---- */
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');

  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      if (menuIconOpen) menuIconOpen.classList.toggle('hidden');
      if (menuIconClose) menuIconClose.classList.toggle('hidden');
    });
  }

  /* ---- Desktop Services Dropdown: click-to-lock ---- */
  const servicesWrap = document.querySelector('.nav-services-wrap');
  const servicesBtn  = servicesWrap ? servicesWrap.querySelector('.nav-services-btn') : null;
  if (servicesWrap && servicesBtn) {
    // Click toggles pinned state
    servicesBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      servicesWrap.classList.toggle('pinned');
    });

    // Clicking a link inside the dropdown closes the pin
    servicesWrap.querySelectorAll('.services-dropdown a').forEach(link => {
      link.addEventListener('click', () => {
        servicesWrap.classList.remove('pinned');
      });
    });

    // Click outside the wrap → remove pin
    document.addEventListener('click', (e) => {
      if (!servicesWrap.contains(e.target)) {
        servicesWrap.classList.remove('pinned');
      }
    });

    // Escape key → remove pin
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') servicesWrap.classList.remove('pinned');
    });
  }

  /* ---- Mobile Services Sub-menu ---- */
  const mobileServicesBtn = document.getElementById('mobile-services-btn');
  const mobileServicesSub = document.getElementById('mobile-services-sub');
  if (mobileServicesBtn && mobileServicesSub) {
    mobileServicesBtn.addEventListener('click', () => {
      mobileServicesBtn.classList.toggle('open');
      mobileServicesSub.classList.toggle('open');
    });
  }

  /* ---- Accordion / FAQ ---- */
  document.querySelectorAll('.accordion-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.accordion-item');
      const body = item.querySelector('.accordion-body');
      const isOpen = item.classList.contains('open');

      // Close others (optional single-open behavior)
      const accordion = item.closest('.accordion');
      if (accordion) {
        accordion.querySelectorAll('.accordion-item.open').forEach(openItem => {
          if (openItem !== item) {
            openItem.classList.remove('open');
            openItem.querySelector('.accordion-body').classList.remove('open');
          }
        });
      }

      item.classList.toggle('open', !isOpen);
      body.classList.toggle('open', !isOpen);
    });
  });

  /* ---- Tabs (Comparison Table) ---- */
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');
      const container = btn.closest('.tabs-wrapper');
      if (!container) return;

      container.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      container.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      const content = container.querySelector(`[data-tab-content="${target}"]`);
      if (content) content.classList.add('active');
    });
  });

  /* ---- Blog Filters ---- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const blogCards = document.querySelectorAll('.blog-card-wrap');
  if (filterBtns.length && blogCards.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.getAttribute('data-category');
        blogCards.forEach(card => {
          const cardCat = card.getAttribute('data-category');
          card.style.display = (cat === 'All' || cat === cardCat) ? 'block' : 'none';
        });
      });
    });
  }

  /* ---- Blog Search ---- */
  const blogSearch = document.getElementById('blog-search');
  if (blogSearch) {
    blogSearch.addEventListener('input', () => {
      const q = blogSearch.value.toLowerCase();
      blogCards.forEach(card => {
        const title = card.getAttribute('data-title') || '';
        const excerpt = card.getAttribute('data-excerpt') || '';
        card.style.display = (title.includes(q) || excerpt.includes(q)) ? 'block' : 'none';
      });
    });
  }

  /* ---- Scroll Reveal (Staggered IntersectionObserver) ---- */
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (entry.target.classList.contains('animate-stagger')) {
          const children = entry.target.querySelectorAll('.reveal');
          children.forEach((child, index) => {
            setTimeout(() => {
              child.classList.add('visible');
            }, index * 150);
          });
        } else {
          entry.target.classList.add('visible');
        }
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.reveal, .animate-stagger').forEach(el => revealObserver.observe(el));

  /* ---- Hero Parallax (Mouse Tracking) ---- */
  const hero = document.getElementById('hero');
  if (hero) {
    hero.addEventListener('mousemove', (e) => {
      const { clientX, clientY } = e;
      const xPos = (clientX / window.innerWidth - 0.5) * 30;
      const yPos = (clientY / window.innerHeight - 0.5) * 30;
      
      const particles = hero.querySelector('.aurora-particles');
      if (particles) {
        particles.style.transform = `translate(${xPos}px, ${yPos}px)`;
      }
    });
  }

  /* ---- Animated Number Counters ---- */
  const counters = document.querySelectorAll('.counter');
  if (counters.length) {
    const animateCounter = (el) => {
      const target = parseInt(el.getAttribute('data-target'), 10);
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 1800;
      const step = 16;
      const increment = target / (duration / step);
      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        el.textContent = Math.floor(current) + suffix;
      }, step);
    };

    const counterObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(el => counterObserver.observe(el));
  }

  /* ---- Cookie Consent ---- */
  const cookieBanner = document.getElementById('cookie-consent');
  if (cookieBanner && !localStorage.getItem('dnt-cookie-accepted')) {
    setTimeout(() => cookieBanner.classList.add('show'), 1500);
  }
  const acceptBtn = document.getElementById('cookie-accept');
  const declineBtn = document.getElementById('cookie-decline');
  if (acceptBtn) {
    acceptBtn.addEventListener('click', () => {
      localStorage.setItem('dnt-cookie-accepted', '1');
      cookieBanner.classList.remove('show');
    });
  }
  if (declineBtn) {
    declineBtn.addEventListener('click', () => {
      cookieBanner.classList.remove('show');
    });
  }

  // Active Link Detection
  const currentPath = window.location.pathname;
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;
    
    // Normalize href for comparison (remove ../)
    const normalizedHref = href.replace(/\.\.\//g, '');
    
    if (currentPath.endsWith(href) || 
       (href === 'index.html' && (currentPath.endsWith('/') || currentPath === '')) ||
       (currentPath.includes(normalizedHref) && normalizedHref !== 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ---- Magnetic Button Effect ---- */
  const magneticBtns = document.querySelectorAll('.btn-magnetic');
  magneticBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0, 0)';
    });
  });

  /* ---- 3D Tilt Effect ---- */
  const tiltCards = document.querySelectorAll('.tilt-card');
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
    });
  });

  /* ---- Contact Form Submission Feedback ---- */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      const btn = contactForm.querySelector('button[type="submit"]');
      if (btn) {
        btn.textContent = 'Sending...';
        btn.disabled = true;
      }
    });
  }

});
