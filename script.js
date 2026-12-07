const welcomeModal = document.getElementById('welcomeModal');
const welcomeClose = welcomeModal.querySelector('.welcome-close');
let previousFocus = null;

function closeWelcome() {
  welcomeModal.hidden = true;
  if (previousFocus) previousFocus.focus();
}

previousFocus = document.activeElement;
welcomeModal.hidden = false;
welcomeClose.focus();
welcomeClose.addEventListener('click', closeWelcome);
welcomeModal.addEventListener('click', (event) => {
  if (event.target === welcomeModal) closeWelcome();
});
welcomeModal.querySelector('.welcome-action').addEventListener('click', closeWelcome);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !welcomeModal.hidden) closeWelcome();
});

const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  menuToggle.textContent = isOpen ? '×' : '☰';
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
    menuToggle.textContent = '☰';
  });
});

document.querySelectorAll('.tip-card').forEach((card) => {
  card.addEventListener('click', () => {
    const expanded = card.getAttribute('aria-expanded') === 'true';
    card.setAttribute('aria-expanded', String(!expanded));
  });
});

const carousel = document.querySelector('.carousel');
const carouselTrack = carousel.querySelector('.carousel-track');
const slides = [...carousel.querySelectorAll('.carousel-slide')];
const dots = [...carousel.querySelectorAll('.carousel-dots button')];
const slideCount = slides.length;
let currentSlide = 0;

function showSlide(index) {
  currentSlide = (index + slideCount) % slideCount;
  carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
  dots.forEach((dot, dotIndex) => {
    dot.setAttribute('aria-current', String(dotIndex === currentSlide));
  });
  carousel.querySelector('.carousel-count').textContent = `0${currentSlide + 1} / 0${slideCount}`;
}

carousel.querySelector('.carousel-prev').addEventListener('click', () => showSlide(currentSlide - 1));
carousel.querySelector('.carousel-next').addEventListener('click', () => showSlide(currentSlide + 1));
dots.forEach((dot, index) => dot.addEventListener('click', () => showSlide(index)));

let touchStartX = 0;
carousel.querySelector('.carousel-viewport').addEventListener('touchstart', (event) => {
  touchStartX = event.changedTouches[0].clientX;
}, { passive: true });
carousel.querySelector('.carousel-viewport').addEventListener('touchend', (event) => {
  const distance = event.changedTouches[0].clientX - touchStartX;
  if (Math.abs(distance) > 45) showSlide(currentSlide + (distance < 0 ? 1 : -1));
}, { passive: true });

document.querySelectorAll('.faq-question').forEach((button) => {
  button.addEventListener('click', () => {
    const expanded = button.getAttribute('aria-expanded') === 'true';
    const answer = document.getElementById(button.getAttribute('aria-controls'));
    button.setAttribute('aria-expanded', String(!expanded));
    answer.style.maxHeight = expanded ? '0px' : `${answer.scrollHeight}px`;
  });
});

document.getElementById('pledgeButton').addEventListener('click', () => {
  document.getElementById('pledgeMessage').textContent = 'You’re in! Your fresh habit starts today.';
});

document.getElementById('year').textContent = new Date().getFullYear();
