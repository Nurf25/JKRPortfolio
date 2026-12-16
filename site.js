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

  // Long-form case study: original design, competitor research, then the new design with numbered notes
  function shotRows(p, shots, label) {
    var n = 0;
    return shots.map(function (sh) {
      var notes = sh.notes.map(function (nt) {
        n += 1;
        return '<li><span class="num" aria-hidden="true">' + n + '</span><div><h4>' + esc(nt.title) + '</h4><p>' + esc(nt.text) + '</p>' +
          (nt.seen ? '<p class="seen">Seen at: ' + esc(nt.seen) + '</p>' : '') + '</div></li>';
      }).join("");
      return '<div class="shot"><figure>' + art(p, sh.img, label + ': ' + sh.notes[0].title) + '</figure>' +
        '<ol class="notes" start="' + (n - sh.notes.length + 1) + '">' + notes + '</ol></div>';
    }).join("");
  }
  function studyHtml(p) {
    var st = p.study, r = st.research;
    var table = '<div class="table-wrap" tabindex="0"><table><thead><tr>' + r.cols.map(function (c) { return '<th scope="col">' + esc(c) + '</th>'; }).join("") +
      '</tr></thead><tbody>' + r.rows.map(function (row, k) {
        return '<tr' + (k === 0 ? ' class="ours"' : '') + '>' + row.map(function (c, j) { return j ? '<td>' + esc(c) + '</td>' : '<th scope="row">' + esc(c) + '</th>'; }).join("") + '</tr>';
      }).join("") + '</tbody></table></div>';
    var takeaways = '<ul class="takeaways">' + r.takeaways.map(function (t) {
      return '<li><h4>' + esc(t.title) + '</h4><p>' + esc(t.text) + '</p></li>';
    }).join("") + '</ul>';
    function head(no, title, intro) {
      return '<header class="study-head"><p class="slug"><b>' + no + '</b> &middot; ' + title + '</p><h2>' + title + '</h2><p>' + esc(intro) + '</p></header>';
    }
    return '<section class="study">' + head("01", "The original page", st.before.intro) + shotRows(p, st.before.shots, "Original page") + '</section>' +
      '<section class="study">' + head("02", "The research", r.intro) + table + takeaways + '</section>' +
      '<section class="study">' + head("03", "The redesign", st.after.intro) + shotRows(p, st.after.shots, "Redesign") + '</section>';
  }

  function renderCase(i) {
    var p = projects[i];
    var prev = projects[(i - 1 + projects.length) % projects.length];
    var next = projects[(i + 1) % projects.length];
    var rest = p.images.slice(1);
    var gallery = rest.length
      ? rest.map(function (f) { return '<figure>' + art(p, f) + '</figure>'; }).join("") +
        (p.note ? '<div class="g-note"><h2>' + esc(p.note.title) + '</h2><p>' + esc(p.note.text) + '</p></div>' : '')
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
      (p.prototype ? '<p class="proto"><a class="btn" href="' + esc(p.prototype) + '" target="_blank" rel="noopener">Try the working prototype &rsaquo;</a></p>' : '') +
      (pairs ? '<div class="pairs">' + pairs + '</div>' : '') +
      (p.study ? studyHtml(p) : (p.feature ? '<section class="feature"><p class="slug"><b>&#9733;</b> ' + esc(p.feature.kicker || "Spotlight") + '</p><h2>' + esc(p.feature.title) + '</h2><p class="feature-text">' + esc(p.feature.text) + '</p>' +
        p.feature.images.map(function (f) { return '<figure>' + art(p, f, p.feature.title) + '</figure>'; }).join("") + '</section>' : '') +
      (p.galleryTitle && rest.length ? '<h2 class="gallery-title">' + esc(p.galleryTitle) + '</h2>' : '') +
      (rest.length || !pairs ? '<div class="gallery' + (p.layout === "pairs-wide" || p.layout === "two" ? ' two' : '') + '">' + gallery + '</div>' : '')) +
      '<nav class="next" aria-label="More projects">' +
        '<a href="#' + esc(prev.slug) + '"><span>Previous</span><b>' + esc(prev.title) + '</b></a>' +
        '<a href="#' + esc(next.slug) + '"><span>Next</span><b>' + esc(next.title) + '</b></a>' +
      '</nav>';

    // Every image can be opened full size (see the lightbox below)
    caseEl.querySelectorAll("img").forEach(function (img) {
      img.tabIndex = 0;
      img.setAttribute("role", "button");
      img.setAttribute("aria-label", "View full size: " + img.alt);
    });

    // Very wide pieces (banners, carousels) get a full row so they stay legible
    caseEl.querySelectorAll(".gallery img").forEach(function (img) {
      // In the two-up layout, anything clearly landscape (wider than 1.6:1) takes the full row
      var limit = p.layout === "pairs-wide" ? 1.6 : 2.2;
      function check() { if (img.naturalWidth / img.naturalHeight > limit) img.parentNode.classList.add("wide"); }
      if (img.complete) check(); else img.addEventListener("load", check);
    });
  }

  // Lightbox: any image on a case page opens full size, with arrows, keyboard and swipe to move between them
  var box = document.createElement("dialog");
  box.className = "lightbox";
  box.setAttribute("aria-label", "Image viewer");
  box.innerHTML =
    '<button type="button" class="lb-close" aria-label="Close">&times;</button>' +
    '<button type="button" class="lb-prev" aria-label="Previous image">&lsaquo;</button>' +
    '<figure><img alt=""><figcaption></figcaption></figure>' +
    '<button type="button" class="lb-next" aria-label="Next image">&rsaquo;</button>';
  document.body.appendChild(box);
  var lbImg = box.querySelector("img"), lbCap = box.querySelector("figcaption");
  var lbList = [], lbAt = 0;
  function lbShow(n) {
    lbAt = (n + lbList.length) % lbList.length;
    var src = lbList[lbAt];
    lbImg.src = src.currentSrc || src.src;
    lbImg.alt = src.alt;
    lbCap.textContent = (lbAt + 1) + " / " + lbList.length;
    box.classList.toggle("single", lbList.length < 2);
  }
  function lbOpen(img) {
    lbList = Array.prototype.slice.call(caseEl.querySelectorAll("img"));
    lbShow(lbList.indexOf(img));
    if (box.showModal) box.showModal(); else box.setAttribute("open", "");
    document.documentElement.style.overflow = "hidden";
  }
  box.addEventListener("close", function () { document.documentElement.style.overflow = ""; });
  box.querySelector(".lb-close").addEventListener("click", function () { box.close(); });
  box.querySelector(".lb-prev").addEventListener("click", function () { lbShow(lbAt - 1); });
  box.querySelector(".lb-next").addEventListener("click", function () { lbShow(lbAt + 1); });
  box.addEventListener("click", function (e) { if (e.target === box || e.target.tagName === "FIGURE") box.close(); });
  box.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") lbShow(lbAt + 1);
    if (e.key === "ArrowLeft") lbShow(lbAt - 1);
  });
  var touchX = null;
  box.addEventListener("touchstart", function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX; touchX = null;
    if (Math.abs(dx) > 50) lbShow(lbAt + (dx < 0 ? 1 : -1));
  });
  caseEl.addEventListener("click", function (e) {
    var img = e.target.closest("img");
    if (img && caseEl.contains(img)) lbOpen(img);
  });
  caseEl.addEventListener("keydown", function (e) {
    if ((e.key === "Enter" || e.key === " ") && e.target.tagName === "IMG") { e.preventDefault(); lbOpen(e.target); }
  });

  function route() {
    if (box.open) box.close();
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
