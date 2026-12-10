(() => {
  const header = document.querySelector('.site-header');
  const nav = document.getElementById('navLinks');
  const openButton = document.querySelector('.menu-button');
  const closeButton = document.querySelector('.menu-close');
  const backdrop = document.getElementById('navBackdrop');
  const mobile = matchMedia('(max-width:960px)');
  function setMenu(open, focus = true) {
    if (!nav || !openButton) return;
    nav.classList.toggle('open', open);
    if (backdrop) { backdrop.hidden = !open; backdrop.classList.toggle('open', open); }
    openButton.setAttribute('aria-expanded', String(open));
    openButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.setAttribute('aria-hidden', String(mobile.matches && !open));
    document.body.classList.toggle('menu-open', open);
    if (open) closeButton?.focus(); else if (focus) openButton.focus();
  }
  if (nav) {
    nav.setAttribute('aria-hidden', String(mobile.matches));
    openButton?.addEventListener('click', () => setMenu(openButton.getAttribute('aria-expanded') !== 'true'));
    closeButton?.addEventListener('click', () => setMenu(false));
    backdrop?.addEventListener('click', () => setMenu(false));
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false, false)));
    mobile.addEventListener('change', event => { setMenu(false, false); nav.setAttribute('aria-hidden', String(event.matches)); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && openButton?.getAttribute('aria-expanded') === 'true') setMenu(false); });
  }
  if (header) {
    let previous = window.scrollY;
    let ticking = false;
    const updateHeader = () => {
      const y = window.scrollY;
      const down = y > previous;
      header.classList.toggle('is-scrolled', y > 60);
      if (openButton?.getAttribute('aria-expanded') !== 'true') header.classList.toggle('is-hidden', down && y > 140);
      previous = Math.max(0, y);
      ticking = false;
    };
    window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(updateHeader); ticking = true; } }, { passive: true });
  }
  document.querySelectorAll('.filter[data-filter]').forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    document.querySelectorAll('.filter[data-filter]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    document.querySelectorAll('.service-grid [data-kind]').forEach(card => { card.hidden = filter !== 'all' && card.dataset.kind !== filter; });
  }));
  const dialog = document.getElementById('articleDialog');
  const dialogContent = document.getElementById('articleContent');
  document.querySelectorAll('[data-article]').forEach(button => button.addEventListener('click', () => {
    const template = document.getElementById(`story-${button.dataset.article}`);
    if (!template || !dialog || !dialogContent) return;
    dialogContent.replaceChildren(template.content.cloneNode(true));
    dialog.showModal();
  }));
  document.querySelector('.dialog-close')?.addEventListener('click', () => dialog?.close());
  dialog?.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  document.querySelectorAll('.rise').forEach(item => { item.style.opacity = 1; item.style.transform = 'none'; });
  document.querySelectorAll('[data-count]').forEach(item => { item.textContent = `${item.dataset.count}${item.dataset.suffix || ''}`; });

})();
