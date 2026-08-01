const cards = document.querySelectorAll('.project-card');
const viewProjectsButton = document.getElementById('view-projects');

if (viewProjectsButton) {
  viewProjectsButton.addEventListener('click', () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  });
}

cards.forEach((card) => {
  card.addEventListener('mouseenter', () => {
    card.style.boxShadow = '0 0 30px rgba(0,255,153,0.35)';
  });

  card.addEventListener('mouseleave', () => {
    card.style.boxShadow = '0 8px 32px rgba(0,255,153,0.2)';
  });
});
