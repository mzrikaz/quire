/* Quire: runs before paint (blocking, tiny) so a saved dark/light choice never flashes. */
(function () {
  var r = document.documentElement;
  r.classList.add('js');
  try {
    var t = localStorage.getItem('quire-theme');
    if (t === 'dark' || t === 'light') r.setAttribute('data-theme', t);
  } catch (e) { /* storage blocked: follow the system setting */ }
})();
