document.addEventListener('DOMContentLoaded', () => {

  // Navbar Scroll
  const navbar = document.querySelector('.navbar');
  const floatingBtns = document.querySelector('.floating-ctas');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Show floating buttons only after scrolling past 300px (past the initial fold)
    if (floatingBtns) {
      if (window.scrollY > 300) {
        floatingBtns.classList.add('visible');
      } else {
        floatingBtns.classList.remove('visible');
      }
    }
  });

  // Intersection Observer for scroll animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  /* Add stagger fade in class programmatically to sections if needed,
     or we just target .fade-in */
  document.querySelectorAll('.fade-in').forEach((el, index) => {
    // Add staggered delay for sibling elements if desired, though
    // simpler to just observe them all.
    observer.observe(el);
  });

  // FAQ Accordion
  const faqs = document.querySelectorAll('.faq-item');
  faqs.forEach(faq => {
    faq.addEventListener('click', () => {
      const isActive = faq.classList.contains('active');
      
      // Close all
      faqs.forEach(f => f.classList.remove('active'));

      if (!isActive) {
        faq.classList.add('active');
      }
    });
  });

  // Booking Modal
  const modalToggleBtns = document.querySelectorAll('[data-open-modal]');
  const modalCloseBtns = document.querySelectorAll('[data-close-modal]');
  const modalOverlay = document.getElementById('booking-modal');

  modalToggleBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      modalOverlay.classList.add('open');
    });
  });

  modalCloseBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      modalOverlay.classList.remove('open');
    });
  });

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      modalOverlay.classList.remove('open');
    }
  });

  // Before & After Slider
  const slider = document.querySelector('.ba-slider');
  if (slider) {
    const afterImgWrapper = slider.querySelector('.after-img');
    const divider = slider.querySelector('.ba-divider');
    const handle = slider.querySelector('.ba-handle');
    let isDragging = false;

    const moveSlider = (e) => {
      if (!isDragging) return;
      
      let clientX;
      if (e.touches && e.touches.length > 0) {
        clientX = e.touches[0].clientX;
      } else {
        clientX = e.clientX;
      }

      const rect = slider.getBoundingClientRect();
      let position = ((clientX - rect.left) / rect.width) * 100;

      // Clamp between 0 and 100
      position = Math.max(0, Math.min(position, 100));

      divider.style.left = position + '%';
      handle.style.left = position + '%';
      afterImgWrapper.style.clipPath = `inset(0 0 0 ${position}%)`;
    };

    slider.addEventListener('mousedown', () => isDragging = true);
    slider.addEventListener('touchstart', () => isDragging = true);
    
    window.addEventListener('mouseup', () => isDragging = false);
    window.addEventListener('touchend', () => isDragging = false);
    
    window.addEventListener('mousemove', moveSlider);
    window.addEventListener('touchmove', moveSlider);
  }

  // Mobile Menu Toggle
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }
});
