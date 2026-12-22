(function () {
  const legalPages = new Map([
    ['privacy.html', 'Privacy Notice'],
    ['terms.html', 'Terms of Participation'],
  ]);

  const dialog = document.createElement('dialog');
  dialog.className = 'max-h-[90vh] w-11/12 max-w-5xl overflow-hidden rounded-2xl border-0 bg-white p-0 shadow-2xl backdrop:bg-slate-900/70';
  dialog.setAttribute('aria-labelledby', 'legal-modal-title');

  const header = document.createElement('div');
  header.className = 'flex items-center justify-between gap-4 border-b border-slate-200 bg-slate-50 px-4 py-3';

  const title = document.createElement('h2');
  title.id = 'legal-modal-title';
  title.className = 'font-display text-sm font-bold text-slate-900 sm:text-base';

  const closeButton = document.createElement('button');
  closeButton.type = 'button';
  closeButton.className = 'shrink-0 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100';
  closeButton.textContent = 'Close';
  closeButton.setAttribute('aria-label', 'Close legal information');

  const frame = document.createElement('iframe');
  frame.className = 'block h-[78vh] w-full border-0 bg-white';
  frame.title = 'Legal information';

  header.append(title, closeButton);
  dialog.append(header, frame);
  document.body.append(dialog);

  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element) || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    const link = event.target.closest('a[href]');
    if (!link || link.hasAttribute('download')) return;

    const url = new URL(link.href, window.location.href);
    if (url.origin !== window.location.origin) return;

    const pageName = url.pathname.split('/').pop();
    const pageTitle = legalPages.get(pageName);
    if (!pageTitle) return;

    event.preventDefault();
    title.textContent = pageTitle;
    frame.title = pageTitle;
    frame.src = url.href;
    dialog.showModal();
  });
})();
