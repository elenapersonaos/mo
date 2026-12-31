(() => {
  'use strict';
  const trigger = document.getElementById('watch-agents');
  const modal = document.getElementById('demo-video');
  const film = modal.querySelector('video');
  const status = modal.querySelector('[role="status"]');

  // The video stays inside the viewport so the close button works on phones.
  // Native controls also offer system fullscreen, seeking, audio and replay.
  trigger.addEventListener('click', () => {
    modal.showModal();
    status.hidden = true;
    if (film.error) film.load();
    film.play().catch(() => {
      // Browsers that block playback can still start from the native controls.
      if (film.error) status.hidden = false;
    });
  });
  film.addEventListener('error', () => {status.hidden = false});
  modal.addEventListener('close', () => {
    if (modal.open) return;
    film.pause();
    film.currentTime = 0;
    trigger.focus({preventScroll:true});
  });
  window.addEventListener('pagehide', () => film.pause());

  for (const dialog of [modal, document.getElementById('agent-preview')]) {
    dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right ||
          event.clientY < r.top || event.clientY > r.bottom) dialog.close();
    });
  }
})();
