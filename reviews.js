// Asli customer reviews yahan likhein (Notepad se). Sirf wahi jo customer ne sach mein diya ho.
// Ek review = ek line. Line ke shuru se // hata kar apni jaankari bharein.
var REVIEWS = [
  // page mein likhein: index, about, services, contact, blog, ac-repair, ac-installation,
  // washing-machine-repair, refrigerator-repair, microwave-oven-repair
  // { page: "ac-repair", name: "Customer ka naam", area: "Area", stars: 5, text: "Customer ke apne shabd" },
];
(function () {
  var main = document.querySelector('main');
  var page = location.pathname.split('/').pop().replace('.html', '') || 'index';
  var list = REVIEWS.filter(function (r) { return r.page === page; });
  if (!main || !list.length) return;
  var s = document.createElement('section'), w = document.createElement('div'), h = document.createElement('h2'), g = document.createElement('div');
  s.className = 'section'; w.className = 'wrap'; g.className = 'rv-grid'; h.textContent = 'Customer Feedback'; h.className = 'rv-title';
  list.forEach(function (r) {
    var c = document.createElement('div'); c.className = 'rv';
    function add(parent, tag, text, cls) { var e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; parent.appendChild(e); return e; }
    add(c, 'b', '★★★★★☆☆☆☆☆'.slice(5 - r.stars, 10 - r.stars));
    add(c, 'p', '“' + r.text + '”');
    var who = add(c, 'div', '', 'who'); add(who, 'i', r.name.charAt(0));
    var t = add(who, 'div', ''); add(t, 'strong', r.name); add(t, 'small', r.area);
    g.appendChild(c);
  });
  w.appendChild(h); w.appendChild(g); s.appendChild(w); main.appendChild(s);
})();
