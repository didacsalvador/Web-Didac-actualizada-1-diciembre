// Abre el reproductor de Spotify en una ventana dentro de la web
// en lugar de salir a open.spotify.com. Uso: <a data-spotify="ID_DE_LA_CANCION" href="...">
(function () {
  var dlg = document.createElement('dialog');
  dlg.className = 'player';
  dlg.innerHTML = '<button class="player-close" type="button" aria-label="Cerrar">×</button><div class="player-frame"></div>';
  document.body.appendChild(dlg);
  var frame = dlg.querySelector('.player-frame');

  function close() { dlg.close(); }
  dlg.addEventListener('close', function () { frame.innerHTML = ''; }); // para la música al cerrar
  dlg.querySelector('.player-close').addEventListener('click', close);
  dlg.addEventListener('click', function (e) { if (e.target === dlg) close(); }); // clic fuera

  document.querySelectorAll('[data-spotify]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      if (typeof dlg.showModal !== 'function') return; // navegador antiguo: sigue el enlace
      e.preventDefault();
      frame.innerHTML = '<iframe src="https://open.spotify.com/embed/track/' + el.dataset.spotify +
        '?utm_source=generator&theme=0" width="100%" height="352" frameborder="0" allowfullscreen ' +
        'allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" ' +
        'title="Reproductor de Spotify"></iframe>';
      dlg.showModal();
    });
  });
})();
