const root = document.documentElement;
const toggle = document.getElementById('theme-toggle');

function currentTheme() {
  return root.dataset.theme ||
    (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
}

try {
  const saved = localStorage.getItem('theme');
  if (saved) root.dataset.theme = saved;
} catch (e) { /* localStorage может быть недоступен */ }

toggle.addEventListener('click', () => {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (e) {}
});

// ---------- Фильтр проектов ----------
const filters = document.querySelectorAll('.filter');
const projects = document.querySelectorAll('.project');

filters.forEach((btn) => {
  btn.addEventListener('click', () => {
    const tag = btn.dataset.filter;
    filters.forEach((b) => b.classList.toggle('is-active', b === btn));
    projects.forEach((p) => {
      const tags = p.dataset.tags.split(' ');
      p.hidden = !(tag === 'all' || tags.includes(tag));
    });
  });
});

// ---------- Год в подвале ----------
document.getElementById('year').textContent = new Date().getFullYear();