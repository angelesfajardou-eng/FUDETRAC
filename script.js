const elements = document.querySelectorAll('.section, .card, .program-card, .impact-grid div');

elements.forEach(el => el.classList.add('reveal'));

function revealOnScroll() {
  elements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 80) {
      el.classList.add('active');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);
