(() => {
  const burger = document.querySelector('.header__burger');
  const menu = document.querySelector('.mobile-menu');
  const body = document.body;

  if (!burger || !menu) {
    return;
  }

  const firstLink = menu.querySelector('a, button');
  let lastFocusedElement = null;

  const setMenuState = (isOpen) => {
    burger.classList.toggle('header__burger--active', isOpen);
    menu.classList.toggle('mobile-menu--open', isOpen);
    body.classList.toggle('page--locked', isOpen);

    burger.setAttribute('aria-expanded', String(isOpen));
    burger.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
    menu.setAttribute('aria-hidden', String(!isOpen));
    menu.inert = !isOpen;
  };

  const openMenu = () => {
    lastFocusedElement = document.activeElement;
    setMenuState(true);
    firstLink?.focus();
  };

  const closeMenu = () => {
    if (!menu.classList.contains('mobile-menu--open')) {
      return;
    }

    setMenuState(false);

    if (lastFocusedElement instanceof HTMLElement) {
      lastFocusedElement.focus();
    }
  };

  menu.inert = true;

  burger.addEventListener('click', () => {
    const isOpen = burger.getAttribute('aria-expanded') === 'true';
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 992) {
      closeMenu();
    }
  });
})();
