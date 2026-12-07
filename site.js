(function () {
  var pieces = [
    { id: 'chair', num: '01', cat: 'Seating', name: 'Stona', type: 'Lounge Chair', img: '01-lounge-chair.jpg', pos: '55% 60%',
      size: 'W 93 × D 79 × H 78 cm · SH 43 cm',
      material: 'Textured bouclé · carved timber base',
      desc: 'A softly sculpted lounge chair that cradles the body, resting on a carved timber base. Made for the moment you sit down and decide to stay.' },
    { id: 'stool', num: '02', cat: 'Seating', name: 'Rock', type: 'Pouf', img: '02-pouf.jpg', pos: '50% 55%', gallery: [{ src: '02-pouf-detail-1.jpg', alt: 'The pouf on a warm stone backdrop, front view', full: true }, { src: '02-pouf-detail-2.jpg', alt: 'Close-up of the woven fabric meeting the hand-carved blackened timber' }, { src: '02-pouf-detail-3.jpg', alt: 'The carved timber layers of the pouf from the side' }, { src: '02-pouf-detail-4.jpg', alt: 'The upholstered top of the pouf in soft light' }, { src: '02-pouf-detail-5.jpg', alt: 'The pouf on a warm stone backdrop, angled view' }],
      size: 'W 63 × D 50 × H 43 cm',
      material: 'Upholstered fabric · hand-carved blackened timber',
      desc: 'A pebble-like pouf that pairs with the lounge chair, stacked in soft and solid layers.' },
    { id: 'coffee', num: '03', cat: 'Tables', name: 'Sunsetta', type: 'Coffee Table', img: '03-coffee-table.jpg', pos: '50% 40%', gallery: [{ src: '03-coffee-table-detail-1.jpg', alt: 'Red marble coffee table with a textured glass inlay, beside the lounge chair and bar cabinet', full: true }, { src: '03-coffee-table-detail-2.jpg', alt: 'Looking down on the coffee table and area rug, with books and glass objects', full: true }, { src: '03-coffee-table-detail-3.jpg', alt: 'Close-up of the carved red marble rim and textured glass centre of the coffee table', full: true}],
      size: 'W 110 × D 78 × H 40 cm',
      material: 'Marble · textured glass',
      desc: 'A low, organic centrepiece in deep red marble, carved with fine lines that radiate like rays of the setting sun. At its heart, a textured glass inlay catches the light like still water.' },
    { id: 'side', num: '04', cat: 'Tables', name: 'Still', type: 'Side Table', img: '04-side-table.jpg', pos: '50% 45%', gallery: [{ src: '04-side-table-detail-1.jpg', alt: 'Close-up of the hammered metallic rim and legs of the side table' }, { src: '04-side-table-detail-2.jpg', alt: 'The side table mother of pearl top framed by its hammered rim' }], isTable: true,
      size: 'Ø 50 × H 55 cm',
      material: 'Hammered frame with metallic paint finish · mother of pearl',
      desc: 'A refined side table with a detachable tray, designed for modern living and hospitality. The tray lifts effortlessly, transforming a sculptural table into a versatile serving piece. Quiet utility, lasting beauty.' },
    { id: 'bar', num: '05', cat: 'Storage', name: 'Cascade Bar', type: 'Bar Cabinet', subject: 'Cascade Bar', img: '05-bar-cabinet.jpg', pos: '50% 40%', heroFull: true, gallery: [{ src: '05-bar-cabinet-detail-handles.jpg', alt: 'Hammered bronze handles on the textured doors of the bar cabinet', tall: true }, { src: '05-bar-cabinet-detail-full.jpg', alt: 'The bar cabinet open in full, with glass shelves, stone counter and door storage', tall: true }],
      size: 'W 110 × D 60 × H 180 cm',
      material: 'Textured timber · hammered metal · Taj Mahal marble · high-gloss dark eucalyptus wood',
      desc: 'Gradient-toned doors in sculpted, textured timber meet hand-hammered metal handles, bringing a sense of quiet elegance. Open them to reveal a high-gloss, piano-lacquered dark eucalyptus interior and a Taj Mahal marble counter, set for the evening ritual of arrival.' },
    { id: 'lamp', num: '06', cat: 'Lighting', name: 'Soluna', type: 'Wall Light', img: '06-wall-lamp.jpg', pos: '50% 40%', heroFull: true,
      size: 'W 15 × L 49.5 × P 11 cm',
      material: 'Alabaster',
      desc: 'A sculpted wall light with a soft, translucent glow, like the last of the evening sun.' },
    { id: 'rug', num: '07', cat: 'Area Rug', name: 'Lucent', type: 'Area Rug', img: '07-area-rug.jpg', pos: '50% 50%',
      size: 'W 230 × L 185 cm',
      material: 'Silk',
      desc: 'An organic, pebble-shaped rug that grounds the collection. Its surface fades from soft ivory to warm sienna like the setting sun, traced with raised veins that recall water moving over sand.' }
  ];
  var cats = ['All', 'Seating', 'Tables', 'Storage', 'Lighting', 'Area Rug'];
  var state = { filter: 'All', tick: 0 };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pillStyle(on) {
    return 'min-height: 44px; padding: 0 18px; border-radius: 999px; cursor: pointer; font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase; border: 1px solid ' +
      (on ? '#D9C2A3' : '#4A372C') + '; background: ' + (on ? '#D9C2A3' : 'transparent') + '; color: ' + (on ? '#1B1411' : '#EFE6DA') + ';';
  }

  var filtersEl = document.getElementById('filters');
  var gridEl = document.getElementById('grid');
  var detailEl = document.getElementById('detail');

  function renderFilters() {
    filtersEl.innerHTML = cats.map(function (c) {
      var on = state.filter === c;
      return '<button class="pill" type="button" data-filter="' + c + '" aria-pressed="' + on + '" style="' + pillStyle(on) + '">' + c + '</button>';
    }).join('');
  }

  function renderGrid() {
    var odd = state.tick % 2 === 1;
    var shown = pieces.filter(function (p) { return state.filter === 'All' || p.cat === state.filter; });
    gridEl.innerHTML = shown.map(function (p, i) {
      var anim = 'animation: ' + (odd ? 'revealB' : 'revealA') + ' 1s cubic-bezier(.2,.7,.2,1) ' + (i * 0.1).toFixed(2) + 's both;';
      var glow = 'background: #D9C2A3; animation-name: ' + (odd ? 'glowB' : 'glowA') + '; animation-delay: ' + (i * 0.1 + 0.15).toFixed(2) + 's;';
      var media = p.img
        ? '<img src="' + p.img + '" alt="" loading="lazy" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: ' + p.pos + '">'
        : '<span aria-hidden="true" style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; background: radial-gradient(90% 70% at 50% 40%, #4A372C 0%, #2A1F1A 60%, #1E1512 100%); color: #B8A595; font-size: 11px; letter-spacing: 0.28em; text-transform: uppercase">Image coming soon</span>';
      return '<button class="card" type="button" data-open="' + p.id + '" aria-label="View ' + esc(p.name + ' ' + p.type) + '" style="position: relative; display: block; padding: 0; border: 0; background: #241A16; color: #EFE6DA; text-align: left; cursor: pointer; overflow: hidden; aspect-ratio: 4 / 5; ' + anim + '">' +
        media +
        '<span aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(27,20,17,.45) 0%, rgba(27,20,17,0) 28%, rgba(27,20,17,0) 58%, rgba(27,20,17,.85) 100%)"></span>' +
        '<span class="glow" aria-hidden="true" style="' + glow + '"></span>' +
        '<span style="position: absolute; left: 22px; right: 22px; bottom: 20px; display: flex; justify-content: space-between; align-items: baseline; gap: 12px">' +
        '<span style="font-family: \'Cormorant Garamond\', serif; font-size: 28px; font-weight: 400">' + esc(p.name) + '</span><span style="font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: #E6D6C2">' + esc(p.type) + '</span></span>' +
        '</button>';
    }).join('');
  }

  var arrowL = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M15 6l-6 6 6 6"></path></svg>';
  var arrowR = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M9 6l6 6-6 6"></path></svg>';
  var dt = 'font-size: 11px; letter-spacing: 0.24em; text-transform: uppercase; color: #B8A595';
  var dd = 'margin: 8px 0 0; font-size: 15px';
  var lastFocus = null;

  function openDetail(id) {
    var idx = pieces.findIndex(function (p) { return p.id === id; });
    if (idx < 0) return;
    var p = pieces[idx];
    var media = p.img
      ? '<img src="' + p.img + '" alt="' + esc(p.name) + '" style="' + (p.img ? 'display: block; width: 100%; height: auto' : 'position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: ' + p.pos) + '">'
      : '<span style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; color: #B8A595; font-size: 12px; letter-spacing: 0.28em; text-transform: uppercase">Image coming soon</span>';
    var steps = p.isTable
      ? '<div class="rise" style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; animation-delay: .45s">' +
        '<div style="padding: 14px 0; border-top: 1px solid #4A372C"><p style="margin: 0; font-family: \'Cormorant Garamond\', serif; font-size: 22px">01 Rest</p><p style="margin: 6px 0 0; font-size: 13px; color: #B8A595">A sculptural side table</p></div>' +
        '<div style="padding: 14px 0; border-top: 1px solid #4A372C"><p style="margin: 0; font-family: \'Cormorant Garamond\', serif; font-size: 22px">02 Lift</p><p style="margin: 6px 0 0; font-size: 13px; color: #B8A595">The tray lifts away</p></div>' +
        '<div style="padding: 14px 0; border-top: 1px solid #4A372C"><p style="margin: 0; font-family: \'Cormorant Garamond\', serif; font-size: 22px">03 Serve</p><p style="margin: 6px 0 0; font-size: 13px; color: #B8A595">A serving piece</p></div></div>'
      : '';
    var story = '';
    var gallery = (p.gallery && p.gallery.length)
      ? '<div class="rise" style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; animation-delay: .5s">' +
        p.gallery.map(function (g) { return '<img src="' + g.src + '" alt="' + esc(g.alt) + '" loading="lazy" style="' + (g.full ? 'display: block; width: 100%; height: auto; grid-column: 1 / -1' : g.tall ? 'display: block; width: 100%; aspect-ratio: 2 / 3; object-fit: cover' : 'display: block; width: 100%; aspect-ratio: 4 / 5; object-fit: cover') + '">'; }).join('') + '</div>'
      : '';
    detailEl.innerHTML =
      '<div class="fade" role="dialog" aria-modal="true" aria-label="' + esc(p.name) + '" style="position: fixed; inset: 0; z-index: 30; background: #1B1411; overflow-y: auto">' +
      '<div style="max-width: 1360px; margin: 0 auto; padding: 24px clamp(20px, 4vw, 64px) 72px">' +
      '<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px">' +
      '<button class="btn" type="button" data-close style="display: inline-flex; align-items: center; gap: 10px; min-height: 44px; padding: 0; border: 0; background: none; color: #D9C2A3; font-size: 12px; letter-spacing: 0.22em; text-transform: uppercase; cursor: pointer">' + arrowL.replace('16" height="16', '18" height="18') + ' Back to collection</button>' +
      '<div style="display: flex; gap: 8px">' +
      '<button class="btn" type="button" data-open="' + pieces[(idx - 1 + pieces.length) % pieces.length].id + '" aria-label="Previous piece" style="width: 44px; height: 44px; border-radius: 999px; border: 1px solid #4A372C; background: none; color: #EFE6DA; cursor: pointer">' + arrowL + '</button>' +
      '<button class="btn" type="button" data-open="' + pieces[(idx + 1) % pieces.length].id + '" aria-label="Next piece" style="width: 44px; height: 44px; border-radius: 999px; border: 1px solid #4A372C; background: none; color: #EFE6DA; cursor: pointer">' + arrowR + '</button>' +
      '</div></div>' +
      '<div style="display: flex; flex-wrap: wrap; gap: clamp(32px, 5vw, 72px); align-items: stretch">' +
      '<div style="flex: 999 1 520px; min-width: 0; display: flex; flex-direction: column; gap: 12px">' +
      '<div class="zoomIn" style="position: relative; ' + (p.img ? '' : 'min-height: 560px; ') + 'overflow: hidden; background: radial-gradient(90% 70% at 50% 40%, #4A372C 0%, #2A1F1A 60%, #1E1512 100%)">' + media + '</div>' + gallery + '</div>' +
      '<div style="flex: 1 1 380px; display: flex; flex-direction: column; justify-content: flex-start; align-self: flex-start; position: sticky; top: 24px; gap: 22px">' +
      '<p class="rise" style="margin: 0; font-size: 12px; letter-spacing: 0.32em; text-transform: uppercase; color: #D9C2A3; animation-delay: .2s">' + p.num + ' · ' + esc(p.type) + '</p>' +
      '<h2 class="rise" style="margin: 0; font-family: \'Cormorant Garamond\', serif; font-weight: 300; font-size: clamp(44px, 5vw, 72px); line-height: 1; animation-delay: .3s">' + esc(p.name) + '</h2>' +
      '<p class="rise" style="margin: 0; font-size: 17px; line-height: 1.75; color: #D8CBBB; animation-delay: .4s">' + esc(p.desc) + '</p>' +
      steps +
      '<dl class="rise" style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; margin: 0; padding: 20px 0; border-top: 1px solid #3A2C25; border-bottom: 1px solid #3A2C25; animation-delay: .5s">' +
      '<div><dt style="' + dt + '">Materials</dt><dd style="' + dd + '">' + esc(p.material) + '</dd></div>' +
      '<div><dt style="' + dt + '">Dimensions</dt><dd style="' + dd + '">' + esc(p.size) + '</dd></div>' +
      '<div><dt style="' + dt + '">Price</dt><dd style="' + dd + '">On request</dd></div>' +
      '</dl>' +
      '<div class="rise" style="display: flex; flex-wrap: wrap; gap: 12px; animation-delay: .6s">' +
      '<a class="btn" href="mailto:info@katiewg.com?subject=' + encodeURIComponent('Enquiry: ' + (p.subject || p.name + ' ' + p.type)) + '" style="display: inline-flex; align-items: center; min-height: 54px; padding: 0 30px; background: #D9C2A3; color: #1B1411; text-decoration: none; font-size: 12px; font-weight: 500; letter-spacing: 0.22em; text-transform: uppercase">Enquire about this piece</a>' +
      '</div></div></div>' + story + '</div></div>';
    document.body.style.overflow = 'hidden';
    var dialog = detailEl.firstChild;
    dialog.scrollTop = 0;
    var closeBtn = detailEl.querySelector('[data-close]');
    if (closeBtn) closeBtn.focus();
  }

  function closeDetail() {
    detailEl.innerHTML = '';
    document.body.style.overflow = '';
    if (lastFocus && document.body.contains(lastFocus)) lastFocus.focus();
  }

  filtersEl.addEventListener('click', function (e) {
    var b = e.target.closest('[data-filter]');
    if (!b || b.dataset.filter === state.filter) return;
    state.filter = b.dataset.filter;
    state.tick += 1;
    renderFilters();
    renderGrid();
  });
  gridEl.addEventListener('click', function (e) {
    var b = e.target.closest('[data-open]');
    if (!b) return;
    lastFocus = b;
    openDetail(b.dataset.open);
  });
  detailEl.addEventListener('click', function (e) {
    var open = e.target.closest('[data-open]');
    if (open) { openDetail(open.dataset.open); return; }
    if (e.target.closest('[data-close]')) closeDetail();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && detailEl.firstChild) closeDetail();
  });

  var v = document.querySelector('video.hero-img');
  if (v) {
    v.muted = true;
    var pr = v.play && v.play();
    if (pr && pr.catch) pr.catch(function () {});
  }

  renderFilters();
  renderGrid();
})();
