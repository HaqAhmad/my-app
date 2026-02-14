// Dynamic asset rendering and search filter
(function () {
  const hero = document.getElementById('hero');
  if (hero) {
    hero.style.backgroundImage = `linear-gradient(rgba(15,23,42,0.4), rgba(15,23,42,0.7)), url('/screen.png')`;
    hero.style.backgroundSize = 'cover';
    hero.style.backgroundPosition = 'center';
  }

  let assets = [];

  function createCard(a) {
    const link = document.createElement('a');
    link.href = `/asset.html?id=${encodeURIComponent(a.id)}`;
    link.className = 'block';

    const card = document.createElement('div');
    card.className = 'group flex flex-col glass-effect rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-white/40';
    card.innerHTML = `
      <div class="relative aspect-square overflow-hidden bg-slate-200">
        <img src="${a.image}" alt="${a.title}" class="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700" />
        ${a.featured ? '<div class="absolute top-4 right-4 bg-primary text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">Featured</div>' : ''}
        <div class="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span class="material-symbols-outlined text-white text-5xl">visibility</span>
        </div>
      </div>
      <div class="p-6 flex flex-col gap-4">
        <div class="flex flex-col">
          <span class="text-[10px] font-bold text-primary dark:text-teal-accent uppercase tracking-widest">${a.category}</span>
          <h3 class="text-xl font-extrabold leading-tight">${a.title}</h3>
        </div>
        <div class="flex items-center justify-between gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
          <div class="flex flex-col">
            <span class="text-[10px] text-slate-400 font-bold uppercase">Format</span>
            <span class="text-xs font-bold">${a.format}</span>
          </div>
          <a class="flex items-center gap-2 bg-primary text-white px-5 py-3 rounded-xl font-black text-xs hover:bg-cobalt transition-colors shadow-lg" href="/downloads/${a.id}.txt" download>
            <span class="material-symbols-outlined text-sm">download</span>
            DOWNLOAD
          </a>
        </div>
      </div>
    `;

    link.appendChild(card);
    return link;
  }

  function renderGrid(list) {
    const container = document.querySelector('.grid.grid-cols-1');
    if (!container) return;
    container.innerHTML = '';
    list.forEach(a => container.appendChild(createCard(a)));
  }

  function setupSearch() {
    const input = document.querySelector('#hero input[type="text"]');
    if (!input) return;
    input.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      if (!q) return renderGrid(assets);
      const filtered = assets.filter(a => (a.title + ' ' + a.category + ' ' + (a.tags || '').join(' ')).toLowerCase().includes(q));
      renderGrid(filtered);
    });
  }

  fetch('/data/assets.json')
    .then(r => r.json())
    .then(data => {
      assets = data;
      renderGrid(assets);
      setupSearch();
    })
    .catch(err => {
      console.error('Failed to load assets.json', err);
    });
})();
