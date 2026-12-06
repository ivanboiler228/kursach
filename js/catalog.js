(() => {
  const filterRoot = document.querySelector('.catalog-filter');
  const grid = document.querySelector('.catalog__grid');
  const extra = document.querySelector('.catalog__extra');
  const moreButton = document.querySelector('.catalog__more');

  if (!filterRoot || !grid) {
    return;
  }

  const filterButtons = Array.from(filterRoot.querySelectorAll('.catalog-filter__item'));
  const cards = Array.from(grid.querySelectorAll('.car-card'));

  const applyFilter = (filter) => {
    filterButtons.forEach((button) => {
      const isActive = button.dataset.filter === filter;
      button.classList.toggle('catalog-filter__item--active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });

    cards.forEach((card) => {
      const matches = filter === 'all' || card.dataset.category === filter;
      card.hidden = !matches;
    });

    if (filter !== 'all') {
      if (extra) {
        extra.hidden = true;
      }
      if (moreButton) {
        moreButton.hidden = true;
        moreButton.setAttribute('aria-expanded', 'false');
        moreButton.textContent = 'Больше моделей';
      }
    } else if (moreButton) {
      moreButton.hidden = false;
    }
  };

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      applyFilter(button.dataset.filter || 'all');
    });
  });

  if (moreButton && extra) {
    moreButton.addEventListener('click', () => {
      const isHidden = extra.hasAttribute('hidden');
      extra.hidden = !isHidden;
      moreButton.setAttribute('aria-expanded', String(isHidden));
      moreButton.textContent = isHidden ? 'Скрыть модели' : 'Больше моделей';
    });
  }

  applyFilter('all');
})();
