// Thin reading-progress bar at the top of long posts.
(function () {
  var bar = document.querySelector('.progress span');
  if (!bar || !document.body.classList.contains('post')) return;
  function update() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
  }
  document.addEventListener('scroll', update, { passive: true });
  update();
})();
