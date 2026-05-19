// ========================================
// PROFESSIONAL THEME MANAGER
// ========================================

class ThemeManager {
  constructor() {
    this.themeToggle = document.getElementById('themeToggle');
    this.body = document.body;
    this.THEME_KEY = 'portfolio-theme';
    this.init();
  }

  init() {
    // Load saved theme or system preference
    const savedTheme = this.getSavedTheme();
    this.applyTheme(savedTheme);
    
    // Attach click event
    if (this.themeToggle) {
      this.themeToggle.addEventListener('click', () => this.toggleTheme());
      this.updateToggleIcon();
    }

    // Listen for system theme changes
    if (window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem(this.THEME_KEY)) {
          this.applyTheme(e.matches ? 'dark' : 'light');
        }
      });
    }
  }

  getSavedTheme() {
    try {
      const saved = localStorage.getItem(this.THEME_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (e) {
      // Ignore localStorage errors
    }
    
    // Detect system preference
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  }

  applyTheme(theme) {
    if (theme === 'dark') {
      this.body.classList.add('dark-mode');
    } else {
      this.body.classList.remove('dark-mode');
    }
    this.updateToggleIcon();
  }

  toggleTheme() {
    const isDark = this.body.classList.contains('dark-mode');
    const newTheme = isDark ? 'light' : 'dark';
    this.applyTheme(newTheme);
    this.saveTheme(newTheme);
  }

  saveTheme(theme) {
    try {
      localStorage.setItem(this.THEME_KEY, theme);
    } catch (e) {
      // Ignore localStorage errors
    }
  }

  updateToggleIcon() {
    if (!this.themeToggle) return;
    
    const isDark = this.body.classList.contains('dark-mode');
    if (isDark) {
      this.themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
      this.themeToggle.setAttribute('aria-label', 'Switch to light theme');
    } else {
      this.themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
      this.themeToggle.setAttribute('aria-label', 'Switch to dark theme');
    }
  }
}

// ========================================
// NAVIGATION MANAGER
// ========================================

class NavigationManager {
  constructor() {
    this.navLinks = document.querySelectorAll('nav a');
    this.init();
  }

  init() {
    // Set active link based on current page
    this.setActiveLink();
    
    // Add smooth scroll to anchor links
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', (e) => this.handleAnchorClick(e));
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => this.updateNavbarOnScroll());
  }

  setActiveLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    this.navLinks.forEach(link => {
      const href = link.getAttribute('href');
      const isActive = href === currentPage || 
                       (href === 'index.html' && currentPage === '') ||
                       (currentPage === '' && href === '/');
      
      if (isActive) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  handleAnchorClick(e) {
    const href = e.currentTarget.getAttribute('href');
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }

  updateNavbarOnScroll() {
    const nav = document.querySelector('nav');
    if (!nav) return;
    
    if (window.scrollY > 50) {
      nav.classList.add('nav-scrolled');
    } else {
      nav.classList.remove('nav-scrolled');
    }
  }
}

// ========================================
// SKILL BARS ANIMATION
// ========================================

class SkillAnimator {
  constructor() {
    this.init();
  }

  init() {
    const options = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateSkill(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, options);

    document.querySelectorAll('.skill-item').forEach(item => {
      observer.observe(item);
    });
  }

  animateSkill(skillItem) {
    const skillValue = skillItem.getAttribute('data-skill');
    const progressBar = skillItem.querySelector('.skill-progress');
    
    if (progressBar) {
      setTimeout(() => {
        progressBar.style.width = skillValue + '%';
      }, 100);
    }
  }
}

// ========================================
// SCROLL REVEAL ANIMATION
// ========================================

class ScrollReveal {
  constructor() {
    this.init();
  }

  init() {
    const options = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in', 'show');
          observer.unobserve(entry.target);
        }
      });
    }, options);

    const revealElements = document.querySelectorAll(
      '.card, .certificate-card, .skill-item, .step, ' +
      '.location-card, .journey-card, .education-card'
    );

    revealElements.forEach(element => observer.observe(element));
  }
}

// ========================================
// BACK TO TOP BUTTON
// ========================================

class BackToTopButton {
  constructor() {
    this.button = document.querySelector('.back-to-top') || this.createButton();
    this.init();
  }

  createButton() {
    const btn = document.createElement('button');
    btn.innerHTML = '↑';
    btn.className = 'back-to-top';
    btn.setAttribute('aria-label', 'Back to top');
    document.body.appendChild(btn);
    return btn;
  }

  init() {
    window.addEventListener('scroll', () => this.toggleVisibility());
    this.button.addEventListener('click', () => this.scrollToTop());
  }

  toggleVisibility() {
    if (window.scrollY > 300) {
      this.button.classList.add('show-top');
    } else {
      this.button.classList.remove('show-top');
    }
  }

  scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
}

// ========================================
// IMAGE PREVIEW
// ========================================

class ImagePreview {
  constructor() {
    this.init();
  }

  init() {
    const images = document.querySelectorAll('.certificate-card img');
    
    images.forEach(image => {
      image.addEventListener('click', () => this.openPreview(image.src));
      image.style.cursor = 'pointer';
    });
  }

  openPreview(src) {
    const overlay = document.createElement('div');
    overlay.className = 'image-preview';
    overlay.innerHTML = `<img src="${src}" alt="Certificate preview">`;
    
    document.body.appendChild(overlay);
    
    overlay.addEventListener('click', () => {
      overlay.remove();
    });
  }
}

// ========================================
// TYPING EFFECT (if .typing-text exists)
// ========================================

class TypingEffect {
  constructor() {
    this.element = document.querySelector('.typing-text');
    if (this.element) {
      this.init();
    }
  }

  init() {
    this.words = [
      'Full Stack Developer',
      'Frontend Specialist',
      'Backend Engineer',
      'UI/UX Developer'
    ];
    
    this.currentWord = 0;
    this.currentChar = 0;
    this.isDeleting = false;
    
    this.type();
  }

  type() {
    const word = this.words[this.currentWord];
    
    if (!this.isDeleting) {
      // Typing
      if (this.currentChar < word.length) {
        this.element.textContent += word[this.currentChar];
        this.currentChar++;
        setTimeout(() => this.type(), 100);
      } else {
        // Word complete, start deleting after delay
        setTimeout(() => {
          this.isDeleting = true;
          this.type();
        }, 1500);
      }
    } else {
      // Deleting
      if (this.currentChar > 0) {
        this.element.textContent = word.substring(0, this.currentChar - 1);
        this.currentChar--;
        setTimeout(() => this.type(), 50);
      } else {
        // Move to next word
        this.isDeleting = false;
        this.currentWord = (this.currentWord + 1) % this.words.length;
        setTimeout(() => this.type(), 300);
      }
    }
  }
}

// ========================================
// CONTACT FORM HANDLER
// ========================================

class ContactForm {
  constructor() {
    this.form = document.querySelector('.contact-form');
    if (this.form) {
      this.init();
    }
  }

  init() {
    this.form.addEventListener('submit', (e) => this.handleSubmit(e));
  }

  handleSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(this.form);
    const statusDiv = this.form.querySelector('.form-status') || this.createStatusDiv();
    
    // Simulate form submission
    statusDiv.classList.remove('error', 'success');
    statusDiv.classList.add('show');
    statusDiv.textContent = 'Sending...';
    
    // Simulate API delay
    setTimeout(() => {
      statusDiv.classList.add('success');
      statusDiv.textContent = '✓ Message sent successfully! Thank you for contacting me.';
      this.form.reset();
      
      // Auto-hide after 5 seconds
      setTimeout(() => {
        statusDiv.classList.remove('show');
      }, 5000);
    }, 1500);
  }

  createStatusDiv() {
    const div = document.createElement('div');
    div.className = 'form-status';
    this.form.appendChild(div);
    return div;
  }
}

// ========================================
// INITIALIZE ALL ON DOM READY
// ========================================

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all components
  new ThemeManager();
  new NavigationManager();
  new SkillAnimator();
  new ScrollReveal();
  new BackToTopButton();
  new ImagePreview();
  new TypingEffect();
  new ContactForm();
  
  console.log('✓ All components initialized');
});

// ========================================
// ERROR HANDLING
// ========================================

window.addEventListener('error', (event) => {
  console.error('Global error:', event.error);
});

window.addEventListener('unhandledrejection', (event) => {
  console.error('Unhandled promise rejection:', event.reason);
});
