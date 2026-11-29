document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (menuButton && nav) menuButton.addEventListener('click', () => nav.classList.toggle('open'));

  const themeButton = document.querySelector('.theme-toggle');
  if (themeButton) {
    if (localStorage.getItem('portfolio-theme') === 'dark') document.body.classList.add('dark');
    themeButton.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      localStorage.setItem('portfolio-theme', document.body.classList.contains('dark') ? 'dark' : 'light');
    });
  }

  document.querySelectorAll('.year').forEach(el => el.textContent = new Date().getFullYear());

  const form = document.getElementById('contactForm');
  if (form) form.addEventListener('submit', event => {
    event.preventDefault();
    const message = form.querySelector('.form-message');
    if (!form.checkValidity()) {
      message.textContent = 'Барлық өрістерді дұрыс толтырыңыз.';
      return;
    }
    message.textContent = 'Рақмет! Бұл демонстрациялық форма, хабарлама серверге жіберілген жоқ.';
    form.reset();
  });
});