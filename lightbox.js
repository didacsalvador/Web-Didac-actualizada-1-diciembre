// Al hacer clic en una foto de la galería, se abre en grande dentro de la página.
(function () {
  var dlg = document.createElement('dialog');
  dlg.className = 'lightbox';
  dlg.innerHTML = '<button class="player-close" type="button" aria-label="Cerrar">×</button>' +
    '<figure style="margin:0"><img alt=""><figcaption></figcaption></figure>';
  document.body.appendChild(dlg);
  var img = dlg.querySelector('img'), cap = dlg.querySelector('figcaption');

  dlg.querySelector('.player-close').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });

  document.querySelectorAll('.tile.photo').forEach(function (el) {
    el.addEventListener('click', function (e) {
      if (typeof dlg.showModal !== 'function') return; // navegador antiguo: abre la imagen
      e.preventDefault();
      var title = el.querySelector('h2').textContent;
      img.src = el.getAttribute('href'); img.alt = title; cap.textContent = title;
      dlg.showModal();
    });
  });
})();
