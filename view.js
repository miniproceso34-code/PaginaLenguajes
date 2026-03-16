const View = (() => {

  const focusSection = document.getElementById('focus-section');
  const previewSection = document.getElementById('preview-section');

  function renderPreviewCards(languages, selectedId, onCardClick) {
    previewSection.innerHTML = '';
    languages.forEach(lang => {
      const card = document.createElement('div');
      card.className = 'preview-card' + (lang.id === selectedId ? ' active' : '');
      card.dataset.id = lang.id;
      card.style.setProperty('--neon', lang.neon);
      card.innerHTML = `
        <span class="card-icon">${lang.icon}</span>
        <span class="card-name">${lang.name}</span>
        <span class="card-year">${lang.year}</span>
      `;
      card.addEventListener('click', () => onCardClick(lang.id));
      previewSection.appendChild(card);
    });
  }

  function renderFocusCard(lang) {
    focusSection.style.setProperty('--neon', lang.neon);
    focusSection.innerHTML = `
      <div class="focus-card">
        <div class="focus-header">
          <span class="focus-icon">${lang.icon}</span>
          <div class="focus-title">
            <h1 class="focus-name">${lang.name}</h1>
            <span class="focus-year">Est. ${lang.year}</span>
          </div>
        </div>
        <div class="focus-tags">
          ${lang.tags.map(t => `<span class="tag" style="border-color:${lang.neon};color:${lang.neon}">${t}</span>`).join('')}
        </div>
        <div class="focus-bio">
          ${lang.bio.map(p => `<p>${p}</p>`).join('')}
        </div>
      </div>
    `;
  }

  return { renderPreviewCards, renderFocusCard };
})();
