(() => {
  'use strict';
  const block = document.querySelector('.article-share');
  if (!block) return;
  const copy = block.querySelector('[data-share-copy]');
  const native = block.querySelector('[data-share-native]');
  const field = block.querySelector('.article-share-manual');
  const input = field.querySelector('input');
  const status = block.querySelector('[role="status"]');
  const url = input.value;
  const title = document.querySelector('article h1')?.textContent.trim() || document.title;
  const manual = () => {
    field.hidden = false;
    status.textContent = 'Select and copy the link below.';
    input.focus();
    input.select();
  };

  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      if (!navigator.clipboard?.writeText) return manual();
      await navigator.clipboard.writeText(url);
      field.hidden = true;
      status.textContent = 'Link copied.';
    } catch {
      manual();
    }
  });

  const payload = {title, url};
  if (typeof navigator.share === 'function' && (!navigator.canShare || navigator.canShare(payload))) {
    native.hidden = false;
    native.addEventListener('click', async () => {
      try {
        await navigator.share(payload);
      } catch (error) {
        if (error.name !== 'AbortError') {
          status.textContent = 'The share menu could not open. Use one of the other options.';
        }
      }
    });
  }
})();
