// Simple expand/collapse interaction for each tip card.

const toggles = document.querySelectorAll('.toggle');

for (const toggle of toggles) {
  toggle.addEventListener('click', () => {
    const card = toggle.closest('.card');
    const details = card.querySelector('.details');
    const isOpen = details.classList.toggle('open');

    toggle.textContent = isOpen ? 'Show Less' : 'Read More';
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
}
