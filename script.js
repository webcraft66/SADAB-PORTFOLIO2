// Professional Portfolio Enhanced Script
// Mobile-first, performant, accessible

class PortfolioApp {
  constructor() {
    this.init();
  }

  init() {
    this.cacheElements();
    this.bindEvents();
    this.createObservers();
    this.initAnimations();
  }

  cacheElements() {
    this.elements = {
      hamburger: document.querySelector('.hamburger'),
      navMenu: document.querySelector('.nav-menu'),
      navbar: document.querySelector('.navbar'),
      sections: document.querySelectorAll('section[id]'),
      skillBars: document.querySelectorAll('.skill-fill'),
      timelineItems: document.querySelectorAll('.timeline-item'),
      stats: document.querySelectorAll('.stat-number'),
      contactForm: document.querySelector('.contact-form'),
      projectCards: document.querySelectorAll('.project-card')
    };
  }

  bindEvents() {
    // Navigation
    if (this.elements.hamburger) {
      this.elements.hamburger.addEventListener('click', this.toggleMenu.bind(this));
    }

    // Smooth scrolling
    document.querySelectorAll('a[href^=\"#"]').forEach(link => {
      link.addEventListener('click', this.handleNavClick.bind(this));
    });

    // Contact form
    if (this.elements.contactForm) {
      this.elements.contactForm.addEventListener('submit', this.handleFormSubmit.bind(this));
    }

    // Window events
    window.addEventListener('scroll', this.handleScroll.bind(this));
    window.addEventListener('resize', this.handleResize.bind(this));
    window.addEventListener('load', this.handleLoad.bind(this));
  }

  toggleMenu() {
    this.elements.hamburger.classList.toggle('active');
    this.elements.navMenu.classList.toggle('active');
    document.body.classList.toggle('no-scroll');
    
    // Close on escape
    document.removeEventListener('keydown', this.escapeHandler);
    if (this.elements.navMenu.classList.contains('active')) {
      document.addEventListener('keydown', this.escapeHandler = (e) => {
        if (e.key === 'Escape') this.toggleMenu();
      });
    }
  }

  handleNavClick(e) {
    e.preventDefault();
    const href = e.target.getAttribute('href');
    const target = document.querySelector(href);
    
    if (target) {
      const offset = 80;
      const targetPosition = target.getAttribute('id') === 'home' ? 0 : target.offsetTop - offset;
      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    }
    
    this.toggleMenu(); // Close mobile menu
  }

  handleFormSubmit(e) {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    const originalHTML = btn.innerHTML;
    
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    btn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-check-circle"></i> Sent Successfully!';
      btn.classList.add('success');
      
      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.classList.remove('success');
        btn.disabled = false;
        e.target.reset();
      }, 3000);
    }, 1200);
  }

  createObservers() {
    // Stats animation
    this.statsObserver = new IntersectionObserver(this.animateStats.bind(this), {
      threshold: 0.7,
      rootMargin: '0px 0px -50px 0px'
    });

    // Skills bars
    this.skillsObserver = new IntersectionObserver(this.animateSkills.bind(this), {
      threshold: 0.3,
      rootMargin: '0px 0px -100px 0px'
    });

    // Timeline items
    this.timelineObserver = new IntersectionObserver(this.animateTimeline.bind(this), {
      threshold: 0.2,
      rootMargin: '0px 0px -80px 0px'
    });

    // Fade in sections
    this.fadeObserver = new IntersectionObserver(this.fadeInSections.bind(this), {
      threshold: 0.15,
      rootMargin: '0px 0px -60px 0px'
    });

    // Observe elements
    this.elements.stats.forEach(stat => this.statsObserver.observe(stat.parentElement));
    this.elements.sections.forEach(section => this.fadeObserver.observe(section));
  }

  animateStats(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const stat = entry.target.querySelector('.stat-number');
        if (stat) {
          const target = parseInt(stat.dataset.target);
          let current = 0;
          const duration = 2000;
          const step = target / (duration / 16);
          
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              stat.textContent = target;
              clearInterval(timer);
            } else {
              stat.textContent = Math.floor(current);
            }
          }, 16);
        }
        this.statsObserver.unobserve(entry.target);
      }
    });
  }

  animateSkills(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        this.elements.skillBars.forEach((bar, index) => {
          setTimeout(() => {
            const width = bar.dataset.width;
            bar.style.width = width + '%';
          }, index * 120);
        });
        this.skillsObserver.unobserve(entry.target);
      }
    });
  }

  animateTimeline(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        this.elements.timelineItems.forEach((item, index) => {
          setTimeout(() => {
            item.classList.add('visible');
          }, index * 200);
        });
        this.timelineObserver.unobserve(entry.target);
      }
    });
  }

  fadeInSections(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
        this.fadeObserver.unobserve(entry.target);
      }
    });
  }

  handleScroll() {
    // Navbar active state
    const scrollY = window.scrollY;
    this.elements.sections.forEach(section => {
      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight / 2 && rect.bottom > window.innerHeight / 2) {
        const id = section.id;
        document.querySelectorAll('.nav-link').forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });

    // Navbar hide/show
    const navbar = this.elements.navbar;
    if (scrollY > 100) {
      navbar.style.background = 'rgba(10,10,15,0.98)';
    }
  }

  handleResize() {
    // Close mobile menu on resize
    document.body.classList.remove('no-scroll');
    this.elements.hamburger?.classList.remove('active');
    this.elements.navMenu?.classList.remove('active');
  }

  handleLoad() {
    document.body.classList.add('loaded');
    // Trigger hero animation
    setTimeout(() => {
      document.querySelector('.hero')?.classList.add('loaded');
    }, 500);
  }

  initAnimations() {
    // Pre-apply loaded class for critical elements
    document.querySelectorAll('.project-card, .timeline-item, .skill-card').forEach((el, index) => {
      el.style.transitionDelay = `${index * 100}ms`;
    });
  }
}

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => new PortfolioApp());
} else {
  new PortfolioApp();
}

// PWA Support
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .catch(() => {}); // Graceful fallback
  });
}

// Reduced motion support
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.style.setProperty('--motion-duration', '0.01ms');
}

// Performance: RequestAnimationFrame for scroll
let ticking = false;
function requestTick() {
  if (!ticking) {
    requestAnimationFrame(() => {
      // Handle scroll updates
      ticking = false;
    });
    ticking = true;
  }
}
