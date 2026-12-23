/* Backup UPI QR: used only if qr.jpg fails to load.
   Draws the QR in the browser (assets/qrcode.min.js, MIT, loaded on demand) — no outside service.
   The backup QR carries the selected amount and redraws when the amount changes. */
(function(){
  var lib = null, active = [];
  function load(cb){
    if (window.qrcode) return cb();
    if (lib) return lib.push(cb);
    lib = [cb];
    var s = document.createElement('script');
    s.src = '/assets/qrcode.min.js';
    s.onload = function(){ lib.forEach(function(f){ f(); }); };
    document.head.appendChild(s);
  }
  function draw(item){
    var text = item.getUpi();
    if (text === item.last) return;
    item.last = text;
    var q = window.qrcode(0, 'M'); q.addData(text); q.make();
    item.img.style.imageRendering = 'pixelated';
    item.img.src = q.createDataURL(6, 4);
  }
  window.drQRFallback = function(img, getUpi){
    if (!img || img.dataset.qrFallback) return;
    img.dataset.qrFallback = '1';
    img.onerror = null;
    var item = { img: img, getUpi: getUpi, last: null };
    active.push(item);
    load(function(){ draw(item); });
  };
  function redraw(){ setTimeout(function(){ if (window.qrcode) active.forEach(draw); }, 0); }
  document.addEventListener('click', function(){ if (active.length) redraw(); });
  document.addEventListener('input', function(){ if (active.length) redraw(); });
})();
