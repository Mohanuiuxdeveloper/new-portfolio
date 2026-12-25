'use strict';
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
function closeMenu() {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}
menuToggle.addEventListener('click', () => {
  const opened = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(opened));
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navLinks.classList.contains('open')) {
    closeMenu();
    menuToggle.focus();
  }
});
window.matchMedia('(min-width: 761px)').addEventListener('change', closeMenu);
const filterButtons = [...document.querySelectorAll('.filter')];
const projects = [...document.querySelectorAll('.project')];
const count = document.getElementById('projectCount');
function applyFilter(filter) {
  filterButtons.forEach(button => {
    const active = button.dataset.filter === filter;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  let visible = 0;
  projects.forEach(project => {
    project.hidden = filter !== 'all' && !project.dataset.category.split(' ').includes(filter);
    if (!project.hidden) visible++;
  });
  count.textContent = visible + (visible === 1 ? ' project shown' : ' projects shown');
}
filterButtons.forEach(button => button.addEventListener('click', () => applyFilter(button.dataset.filter)));
applyFilter('all');
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const values = new FormData(event.currentTarget);
  const subject = encodeURIComponent('Portfolio enquiry from ' + values.get('name'));
  const body = encodeURIComponent('Hi Mohan,\n\n' + values.get('message') + '\n\nFrom: ' + values.get('name') + '\nEmail: ' + values.get('email'));
  window.location.href = 'mailto:mmuiuxdeveloper@gmail.com?subject=' + subject + '&body=' + body;
});
