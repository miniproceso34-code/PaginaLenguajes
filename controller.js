const Controller = (() => {

  let selectedId = languages[0].id;

  function selectLanguage(id) {
    selectedId = id;
    const lang = languages.find(l => l.id === id);
    View.renderFocusCard(lang);
    View.renderPreviewCards(languages, selectedId, selectLanguage);
  }

  function init() {
    selectLanguage(selectedId);
  }

  return { init };
})();

document.addEventListener('DOMContentLoaded', () => Controller.init());
