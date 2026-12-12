// Before/after slider (replaces Framer "SplitReveal")
document.querySelectorAll('.split').forEach(function (el) {
  var after = el.querySelector('.after');
  var handle = el.querySelector('.handle');
  var dragging = false;
  function set(clientX) {
    var r = el.getBoundingClientRect();
    var p = Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100));
    after.style.clipPath = 'inset(0 0 0 ' + p + '%)';
    handle.style.left = p + '%';
  }
  el.addEventListener('pointerdown', function (e) { dragging = true; el.setPointerCapture(e.pointerId); set(e.clientX); });
  el.addEventListener('pointermove', function (e) { if (dragging) set(e.clientX); });
  el.addEventListener('pointerup', function () { dragging = false; });
  el.addEventListener('pointercancel', function () { dragging = false; });
});

// Light / dark phone: click to switch (replaces Framer "phone" component)
document.querySelectorAll('.toggle-stage').forEach(function (el) {
  var top = el.querySelector('img.top');
  el.addEventListener('click', function () {
    top.style.opacity = top.style.opacity === '1' ? '0' : '1';
  });
});
