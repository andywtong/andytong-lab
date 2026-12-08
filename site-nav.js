document.querySelectorAll('.site-nav-toggle').forEach((toggle) => {
  const menu = document.getElementById(toggle.getAttribute('aria-controls'));
  if (!menu) return;

  const setMenuOpen = (isOpen) => {
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    menu.classList.toggle('is-open', isOpen);
  };

  toggle.addEventListener('click', () => {
    setMenuOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenuOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      toggle.focus();
    }
  });

  const desktopViewport = window.matchMedia('(min-width: 680px)');
  const closeAtDesktop = (event) => {
    if (event.matches) setMenuOpen(false);
  };
  if (desktopViewport.addEventListener) {
    desktopViewport.addEventListener('change', closeAtDesktop);
  } else {
    desktopViewport.addListener(closeAtDesktop);
  }
});