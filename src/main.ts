// Handle Navbar Scroll Effect
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar?.classList.add('scrolled');
  } else {
    navbar?.classList.remove('scrolled');
  }
});

// Intersection Observer for Scroll Animations
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      
      // Counting effect for stats
      if (entry.target.classList.contains('stat-item')) {
        const numEl = entry.target.querySelector('.stat-number') as HTMLElement;
        if (numEl) {
          const target = parseFloat(numEl.getAttribute('data-count') || '0');
          const suffix = numEl.getAttribute('data-suffix') || '';
          const isDecimal = numEl.getAttribute('data-decimal') === 'true';
          
          let count = 0;
          const duration = 2000;
          const increment = target / (duration / 16); // 60 FPS
          
          const updateCount = () => {
            count += increment;
            if (count < target) {
              numEl.innerText = (isDecimal ? count.toFixed(1) : Math.ceil(count)) + suffix;
              requestAnimationFrame(updateCount);
            } else {
              numEl.innerText = (isDecimal ? target.toFixed(1) : target) + suffix;
            }
          };
          updateCount();
        }
      }
      
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Add fade-up class to sections and elements to animate them
const elementsToAnimate = [
  ...document.querySelectorAll('.section-header'),
  ...document.querySelectorAll('.service-card'),
  ...document.querySelectorAll('.objections-list li'),
  ...document.querySelectorAll('.testimonial-card'),
  ...document.querySelectorAll('.stat-item')
];

elementsToAnimate.forEach(el => {
  el.classList.add('fade-up');
  observer.observe(el);
});

// Form Submissions
const primaryForm = document.getElementById('primary-form') as HTMLFormElement;
const secondaryForm = document.getElementById('secondary-form') as HTMLFormElement;

const handleFormSubmit = (e: Event) => {
  e.preventDefault();
  // Here we would normally send data to a backend or CRM (HubSpot/Zoho/etc)
  const form = e.target as HTMLFormElement;
  const btn = form.querySelector('button');
  
  if (btn) {
    btn.innerHTML = 'Sending...';
    btn.disabled = true;
    
    // Simulate network request
    setTimeout(() => {
      window.location.href = '/thank-you.html';
    }, 1000);
  }
};

if (primaryForm) primaryForm.addEventListener('submit', handleFormSubmit);
if (secondaryForm) secondaryForm.addEventListener('submit', handleFormSubmit);

// Smooth scrolling for anchor links (handled mostly by CSS scroll-behavior, but good to have fallback if needed)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e: Event) => {
    e.preventDefault();
    const targetEl = e.currentTarget as HTMLAnchorElement;
    const href = targetEl.getAttribute('href');
    if (href) {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth'
        });
      }
    }
  });
});

// Testimonial Carousel Logic
const prevBtn = document.getElementById('test-prev');
const nextBtn = document.getElementById('test-next');
const carousel = document.getElementById('testimonial-carousel');

if (prevBtn && nextBtn && carousel) {
  const scrollAmount = () => carousel.clientWidth / 1.2;
  
  prevBtn.addEventListener('click', () => {
    carousel.scrollBy({ left: -scrollAmount(), behavior: 'smooth' });
  });
  
  nextBtn.addEventListener('click', () => {
    carousel.scrollBy({ left: scrollAmount(), behavior: 'smooth' });
  });
}
