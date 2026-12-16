(function () {
  // Projects with no images yet stay off the site until their work arrives
  var projects = (window.PROJECTS || []).filter(function (p) { return p.images.length; });
  var home = document.getElementById("home");
  var caseEl = document.getElementById("case");
  var grid = document.getElementById("grid");

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function jobNo(i) { return "<b>" + String(i + 1).padStart(2, "0") + "</b>"; }

  // Shows the real image when there is one, otherwise a labeled placeholder
  function art(p, file, label) {
    if (file) return '<img src="images/' + esc(file) + '" alt="' + esc(label || p.title) + '" loading="lazy">';
    return '<div class="ph" aria-hidden="true"><b>' + esc(p.discipline) + '</b><small>Image coming</small></div>';
  }

  // A before/after project with no cover uses its first "after" image
  projects.forEach(function (p) {
    if (!p.images.length && p.pairs && p.pairs[0] && p.pairs[0].after) p.images = [p.pairs[0].after];
  });

  grid.innerHTML = projects.map(function (p, i) {
    var thumb = art(p, p.thumb || p.images[0]);
    if (p.thumbPos) thumb = thumb.replace('<img ', '<img style="object-position:' + esc(p.thumbPos) + '" ');
    return '<li class="tile"><a href="#' + esc(p.slug) + '">' +
      '<div class="img">' + thumb + '</div>' +
      '<p class="ticket"><span>' + jobNo(i) + ' &middot; ' + esc(p.discipline) + '</span><span>' + esc(p.year) + '</span></p>' +
      '<h3>' + esc(p.title) + '</h3><p class="client">' + esc(p.client) + '</p></a></li>';
  }).join("");

  function renderCase(i) {
    var p = projects[i];
    var prev = projects[(i - 1 + projects.length) % projects.length];
    var next = projects[(i + 1) % projects.length];
    var rest = p.images.slice(1);
    var gallery = rest.length
      ? rest.map(function (f) { return '<figure>' + art(p, f) + '</figure>'; }).join("")
      : [0, 1, 2, 3].map(function () { return '<figure>' + art(p) + '</figure>'; }).join("");
    var isDraft = /^Draft\./.test(p.result);
    var ratio = p.pairRatio ? ' style="--pr:' + esc(p.pairRatio) + '"' : '';
    var pairs = (p.pairs || []).map(function (pr) {
      return '<div class="pair">' + (pr.label ? '<h3>' + esc(pr.label) + '</h3>' : '') +
        '<figure' + ratio + '>' + art(p, pr.before, pr.label + ', before') + '<figcaption>Before</figcaption></figure>' +
        '<figure' + ratio + '>' + art(p, pr.after, pr.label + ', after') + '<figcaption>After</figcaption></figure></div>';
    }).join("");

    caseEl.innerHTML =
      '<a class="back" href="#work">&larr; All work</a>' +
      '<p class="slug" style="margin-top:28px">' + jobNo(i) + ' &middot; ' + esc(p.client) + '</p>' +
      '<h1>' + esc(p.title) + '</h1>' +
      '<p class="summary">' + esc(p.summary) + '</p>' +
      '<dl class="meta">' +
        '<div><dt>Client</dt><dd>' + esc(p.client) + '</dd></div>' +
        '<div><dt>Role</dt><dd>' + esc(p.role) + '</dd></div>' +
        '<div><dt>Year</dt><dd>' + esc(p.year) + '</dd></div>' +
        '<div><dt>Deliverables</dt><dd>' + p.deliverables.map(esc).join(", ") + '</dd></div>' +
      '</dl>' +
      '<div class="hero-img">' + art(p, p.images[0]) + '</div>' +
      '<div class="story">' +
        '<div><h2>Challenge</h2><p>' + esc(p.challenge) + '</p></div>' +
        '<div><h2>Approach</h2><p>' + esc(p.approach) + '</p></div>' +
        // Placeholder results ("Draft. ...") stay in projects.js but are not shown.
        (isDraft ? '' : '<div><h2>Result</h2><p>' + esc(p.result) + '</p></div>') +
      '</div>' +
      (pairs ? '<div class="pairs">' + pairs + '</div>' : '') +
      (rest.length || !pairs ? '<div class="gallery">' + gallery + '</div>' : '') +
      '<nav class="next" aria-label="More projects">' +
        '<a href="#' + esc(prev.slug) + '"><span>Previous</span><b>' + esc(prev.title) + '</b></a>' +
        '<a href="#' + esc(next.slug) + '"><span>Next</span><b>' + esc(next.title) + '</b></a>' +
      '</nav>';

    // Very wide pieces (banners, carousels) get a full row so they stay legible
    caseEl.querySelectorAll(".gallery img").forEach(function (img) {
      function check() { if (img.naturalWidth / img.naturalHeight > 2.2) img.parentNode.classList.add("wide"); }
      if (img.complete) check(); else img.addEventListener("load", check);
    });
  }

  function route() {
    var id = decodeURIComponent(location.hash.slice(1));
    var i = projects.findIndex(function (p) { return p.slug === id; });
    if (i >= 0) {
      renderCase(i);
      home.hidden = true;
      caseEl.hidden = false;
      document.title = projects[i].title + " · Joshua Ruby";
      window.scrollTo(0, 0);
      return;
    }
    var wasCase = !caseEl.hidden;
    caseEl.hidden = true;
    home.hidden = false;
    document.title = "Joshua Ruby";
    if (wasCase) {
      var target = id && document.getElementById(id);
      if (target) target.scrollIntoView(); else window.scrollTo(0, 0);
    }
  }
  window.addEventListener("hashchange", route);
  route();

  // Email is assembled on the page so the address never sits in the HTML as plain text.
  var mail = document.getElementById("email-link");
  if (mail) mail.href = "mailto:" + mail.getAttribute("data-u") + "@" + mail.getAttribute("data-d");
})();
