// Al hacer clic en una foto de la galería, se abre en grande dentro de la página.
// Si el cuadro tiene data-gallery (varias rutas separadas por comas), es una carpeta:
// se muestran todas sus fotos con flechas (y con las teclas ← →).
(function () {
  var dlg = document.createElement('dialog');
  dlg.className = 'lightbox';
  dlg.innerHTML = '<button class="player-close" type="button" aria-label="Cerrar">×</button>' +
    '<button class="lb-nav lb-prev" type="button" aria-label="Foto anterior">‹</button>' +
    '<button class="lb-nav lb-next" type="button" aria-label="Foto siguiente">›</button>' +
    '<figure style="margin:0"><img alt=""><figcaption></figcaption></figure>';
  document.body.appendChild(dlg);
  var img = dlg.querySelector('img'), cap = dlg.querySelector('figcaption');
  var prev = dlg.querySelector('.lb-prev'), next = dlg.querySelector('.lb-next');
  var list = [], i = 0, title = '';

  function show() {
    img.src = list[i]; img.alt = title;
    cap.textContent = list.length > 1 ? title + ' · ' + (i + 1) + '/' + list.length : title;
    prev.hidden = next.hidden = list.length < 2;
  }
  function go(step) { if (list.length > 1) { i = (i + step + list.length) % list.length; show(); } }

  dlg.querySelector('.player-close').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  prev.addEventListener('click', function () { go(-1); });
  next.addEventListener('click', function () { go(1); });
  dlg.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') go(-1);
    if (e.key === 'ArrowRight') go(1);
  });

  document.querySelectorAll('.tile.photo').forEach(function (el) {
    el.addEventListener('click', function (e) {
      if (typeof dlg.showModal !== 'function') return; // navegador antiguo: abre la imagen
      e.preventDefault();
      title = el.querySelector('h2').textContent;
      var g = el.getAttribute('data-gallery');
      list = g ? g.split(',').map(function (s) { return s.trim(); }) : [el.getAttribute('href')];
      i = 0; show();
      dlg.showModal();
    });
  });
})();
