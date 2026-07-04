const searchInput = document.getElementById('searchInput');
const clearSearch = document.getElementById('clearSearch');
const resultCount = document.getElementById('resultCount');
const letterButtons = [...document.querySelectorAll('.letter-btn')];
const cards = [...document.querySelectorAll('.term-card')];
const sections = [...document.querySelectorAll('.letter-section')];

let activeLetter = 'all';

function normalize(text) {
  return text.toLowerCase()
    .replaceAll('ä','ae')
    .replaceAll('ö','oe')
    .replaceAll('ü','ue')
    .replaceAll('ß','ss');
}

function applyFilters() {
  const query = normalize(searchInput.value.trim());
  let visible = 0;

  cards.forEach(card => {
    const letter = card.dataset.letter;
    const text = normalize(card.dataset.text || '');
    const matchesLetter = activeLetter === 'all' || letter === activeLetter;
    const matchesQuery = !query || text.includes(query);
    const show = matchesLetter && matchesQuery;
    card.classList.toggle('hidden', !show);
    if (show) visible++;
  });

  sections.forEach(section => {
    const hasVisibleCards = [...section.querySelectorAll('.term-card')].some(card => !card.classList.contains('hidden'));
    section.classList.toggle('hidden', !hasVisibleCards);
  });

  resultCount.textContent = `${visible} Begriff${visible === 1 ? '' : 'e'} werden angezeigt.`;
}

letterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    activeLetter = btn.dataset.letter;
    letterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    applyFilters();
  });
});

searchInput.addEventListener('input', applyFilters);
clearSearch.addEventListener('click', () => {
  searchInput.value = '';
  activeLetter = 'all';
  letterButtons.forEach(b => b.classList.toggle('active', b.dataset.letter === 'all'));
  applyFilters();
});
