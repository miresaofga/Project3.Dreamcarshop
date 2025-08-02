// Simple form handler and button interaction

// Show alert on "Inquire" button click
document.querySelectorAll('.inquire-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    alert('Thank you for your interest! Please contact us via the form below.');
  });
});

// Contact form submission
document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  alert('Thank you for contacting Dream Car Shop! We will get back to you soon.');
  this.reset();
});

// Animate sidebar in/out instead of just toggling display
// Toggle sidebar visibility with fade animation
/*document.getElementById('toggleSidebar').addEventListener('click', function() {
  const sidebar = document.getElementById('sidebar');
  if (sidebar.style.display === 'none' || sidebar.style.display === '') {
    sidebar.style.display = 'block';
    sidebar.style.opacity = 0;
    setTimeout(() => {
      sidebar.style.transition = 'opacity 0.4s';
      sidebar.style.opacity = 1;
    }, 10);
  } else {
    sidebar.style.transition = 'opacity 0.4s';
    sidebar.style.opacity = 0;
    setTimeout(() => {
      sidebar.style.display = 'none';
    }, 400);
  }
});*/

// Fade-in effect for car cards on page load
window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.car-card').forEach((card, i) => {
    card.style.opacity = 0;
    card.style.transform = 'translateY(30px)';
    setTimeout(() => {
      card.style.transition = 'opacity 0.6s, transform 0.6s';
      card.style.opacity = 1;
      card.style.transform = 'none';
    }, 200 + i * 150);
  });
});

// Highlight nav link on scroll
window.addEventListener('scroll', () => {
  const sections = ['hero', 'cars', 'about', 'contact'];
  let current = '';
  sections.forEach(id => {
    const section = document.getElementById(id);
    if (section && window.scrollY >= section.offsetTop - 60) {
      current = id;
    }
  });
  document.querySelectorAll('nav a').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
});