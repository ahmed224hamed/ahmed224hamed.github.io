/* =========================================================================
   main.js — renders the shared header/footer and each page from SITE_DATA.
   You normally don't need to edit this file; edit data.js instead.
   ========================================================================= */
(function () {
  "use strict";

  var D = window.SITE_DATA || {};
  var P = D.profile || {};

  /* ---------- tiny helpers ---------- */
  function el(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function qparam(name) {
    return new URLSearchParams(window.location.search).get(name);
  }
  // Detail-page id: prefer the #hash (survives static hosting & previews),
  // fall back to ?id= for older links.
  function getId() {
    var h = (window.location.hash || "").replace(/^#/, "");
    if (h) return decodeURIComponent(h);
    return qparam("id");
  }
  // Badge sources for a certificate: official PNG first, SVG fallback.
  // Empty array when the certificate has no badge at all.
  function certSources(c) {
    return [c.image, c.badgeSvg].filter(Boolean);
  }
  function tags(list, cls) {
    if (!list || !list.length) return "";
    return '<div class="tag-row">' + list.map(function (t) {
      return '<span class="' + (cls || "tag") + '">' + esc(t) + "</span>";
    }).join("") + "</div>";
  }

  /* ---------- certificate image fallback chain (photo -> badge -> svg -> link) ---------- */
  window.__certImgError = function (img) {
    var list = (img.getAttribute("data-fallbacks") || "").split("|").filter(Boolean);
    if (list.length) {
      img.src = list.shift();
      img.setAttribute("data-fallbacks", list.join("|"));
      return;
    }
    var frame = img.closest(".cert-frame");
    if (!frame) { img.style.display = "none"; return; }  // mini icon: just hide it
    var link = img.closest("a"); if (link) link.style.display = "none";
    var ph = frame.querySelector(".placeholder");
    if (ph) ph.style.display = "grid";
  };

  /* ---------- lightbox for project images ---------- */
  window.__lb = {
    el: null,
    ensure: function () {
      if (this.el) return;
      var d = document.createElement("div");
      d.className = "lightbox";
      d.innerHTML = '<span class="lb-close" aria-label="Close">&times;</span><img alt="">';
      d.addEventListener("click", function () { d.classList.remove("open"); });
      document.body.appendChild(d);
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") d.classList.remove("open"); });
      this.el = d;
    },
    open: function (ev, src) {
      if (ev) ev.preventDefault();
      this.ensure();
      this.el.querySelector("img").src = src;
      this.el.classList.add("open");
      return false;
    }
  };

  /* ---------- theme (persisted) ---------- */
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem("theme", t); } catch (e) {}
    // Colour the mobile browser toolbar to match the header, so there's no
    // visible line between the browser chrome and the page header.
    var tc = document.querySelector('meta[name="theme-color"]');
    if (!tc) { tc = document.createElement("meta"); tc.setAttribute("name", "theme-color"); document.head.appendChild(tc); }
    tc.setAttribute("content", t === "dark" ? "#10223b" : "#ffffff");
  }
  (function initTheme() {
    var saved;
    try { saved = localStorage.getItem("theme"); } catch (e) {}
    if (!saved) {
      saved = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    applyTheme(saved);
  })();

  /* ---------- header + footer ---------- */
  function currentPage() {
    var p = window.location.pathname.split("/").pop();
    return p || "index.html";
  }
  function renderChrome() {
    var page = currentPage();
    var isCert = page === "certificates.html" || page === "certificate.html";
    var isProj = page === "projects.html" || page === "project.html";
    function active(cond) { return cond ? " active" : ""; }

    var header = el("site-header");
    if (header) {
      header.className = "site-header";
      header.innerHTML =
        '<div class="container nav">' +
          '<a class="brand" href="index.html">' +
            '<span class="mark">' + esc(P.initials || "") + '</span>' +
            '<span class="brand-name">' + esc(P.name || "") +
              '<small>' + esc(P.title || "") + '</small>' +
            '</span>' +
          '</a>' +
          '<nav class="nav-links" id="nav-links">' +
            '<a href="index.html" class="' + (page === "index.html" ? "active" : "") + '">Home</a>' +
            '<a href="certificates.html" class="' + (isCert ? "active" : "") + '">Certificates</a>' +
            '<a href="projects.html" class="' + (isProj ? "active" : "") + '">Projects</a>' +
            '<a href="contact.html" class="' + (page === "contact.html" ? "active" : "") + '">Contact</a>' +
          '</nav>' +
          '<div class="nav-actions">' +
            '<button class="theme-toggle" id="theme-toggle" aria-label="Toggle theme" title="Toggle light/dark">◐</button>' +
            '<a class="btn btn-accent" href="contact.html">Hire / Request</a>' +
            '<button class="nav-toggle" id="nav-toggle" aria-label="Menu">☰</button>' +
          '</div>' +
        '</div>';

      el("theme-toggle").addEventListener("click", function () {
        var now = document.documentElement.getAttribute("data-theme");
        applyTheme(now === "dark" ? "light" : "dark");
      });
      var nt = el("nav-toggle");
      if (nt) nt.addEventListener("click", function () { el("nav-links").classList.toggle("open"); });

      // Solidify the sticky header once the page is scrolled.
      var onScroll = function () {
        if (window.scrollY > 8) header.classList.add("scrolled");
        else header.classList.remove("scrolled");
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    var footer = el("site-footer");
    if (footer) {
      footer.className = "site-footer";
      var links = [];
      if (P.email)    links.push('<a href="mailto:' + esc(P.email) + '">Email</a>');
      if (P.linkedin) links.push('<a href="' + esc(P.linkedin) + '" target="_blank" rel="noopener">LinkedIn</a>');
      links.push('<a href="certificates.html">Certificates</a>');
      links.push('<a href="projects.html">Projects</a>');
      links.push('<a href="contact.html">Contact</a>');
      footer.innerHTML =
        '<div class="container footer-grid">' +
          '<div class="muted">© <span id="year"></span> ' + esc(P.name || "") + ' · ' + esc(P.title || "") + '</div>' +
          '<div class="footer-links">' + links.join("") + '</div>' +
        '</div>';
      var y = el("year"); if (y) y.textContent = new Date().getFullYear();
    }
  }

  /* ---------- scroll reveal ---------- */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || !items.length) {
      items.forEach(function (i) { i.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (i) { io.observe(i); });
  }

  /* ---------- HOME ---------- */
  function renderHome(root) {
    var stats = (P.stats || []).map(function (s) {
      return '<div class="stat"><strong>' + esc(s.value) + '</strong><span>' + esc(s.label) + '</span></div>';
    }).join("");
    var facts = (P.facts || []).map(function (f) {
      return '<li><span class="k">' + esc(f.k) + '</span><span>' + esc(f.v) + '</span></li>';
    }).join("");
    var comps = (P.competencies || []).map(function (c) {
      return '<div class="nav-card reveal">' +
        '<h3>' + esc(c.title) + '</h3>' + tags(c.items) + '</div>';
    }).join("");
    var exp = (P.experience || []).map(function (e) {
      var roles = (e.roles || []).map(function (r) {
        return '<div class="exp-role">' +
          '<div class="exp-role-head"><h4>' + esc(r.title) + '</h4>' +
            '<span class="exp-span">' + esc(r.span) + '</span></div>' +
          '<p class="muted" style="margin:0">' + esc(r.desc) + '</p>' +
        '</div>';
      }).join("");
      return '<div class="exp-company reveal">' +
        '<div class="exp-company-head"><h3 style="margin:0">' + esc(e.company) + '</h3>' +
          '<span class="muted">' + esc(e.location) + ' · ' + esc(e.span) + '</span></div>' +
        // Official job title (as held on record). The entries below it are
        // scope phases, not separate titles — keep this matching the CV.
        (e.title ? '<div style="font-weight:600;color:var(--accent);margin:.15em 0 .6em">' +
                   esc(e.title) + '</div>' : '') +
        roles + '</div>';
    }).join("");
    // Career narrative + "at a glance" highlights above the timeline.
    var J = P.journey || {};
    var journeyHtml = (J.paragraphs || []).map(function (t) {
      return '<p>' + esc(t) + '</p>';
    }).join("");
    var glanceHtml = (J.glance || []).length
      ? '<ul class="glance">' + J.glance.map(function (g) {
          return '<li>' + esc(g) + '</li>';
        }).join("") + '</ul>'
      : '';
    // Role boxes behave like tabs: one panel shown at a time, first open.
    var roleTabs = (P.roleBoxes || []).map(function (b, i) {
      return '<button type="button" class="role-box' + (i === 0 ? ' active' : '') + '" ' +
        'data-role="' + esc(b.id) + '" aria-expanded="' + (i === 0 ? 'true' : 'false') + '">' +
        '<span class="role-box-icon">' + b.icon + '</span>' +
        '<span class="role-box-title">' + esc(b.title) + '</span>' +
        '<span class="role-box-cue">See how it applies</span>' +
      '</button>';
    }).join("");
    var rolePanels = (P.roleBoxes || []).map(function (b, i) {
      return '<div class="role-panel' + (i === 0 ? ' active' : '') + '" data-panel="' + esc(b.id) + '">' +
        '<p>' + esc(b.text) + '</p></div>';
    }).join("");
    // Top 3 projects, shown as real work right after the hero.
    var featured = (D.projects || []).slice(0, 3).map(function (p) {
      return '<a class="card reveal" href="project.html#' + encodeURIComponent(p.id) + '">' +
        '<div class="card-top project">' +
          '<div class="issuer">' + esc(p.category || "Project") + '</div>' +
          '<h3>' + esc(p.name) + '</h3>' +
        '</div>' +
        '<div class="card-body">' +
          (p.highlight ? '<p class="proj-highlight">' + esc(p.highlight) + '</p>' : '') +
          '<p>' + esc(p.summary) + '</p>' +
          tags((p.tools || []).slice(0, 3)) +
          '<div class="card-foot"><span class="badge">Case study</span>' +
          '<span class="arrow" style="color:var(--accent);font-weight:600">Read →</span></div>' +
        '</div>' +
      '</a>';
    }).join("");
    var certStrip = (D.certificates || []).map(function (c) {
      var badge = c.image
        ? '<img class="cert-chip-badge" src="' + esc(c.image) + '" alt="" onerror="this.style.display=\'none\'">'
        : '';
      return '<a class="cert-chip reveal" href="certificate.html#' + encodeURIComponent(c.id) + '">' +
        badge +
        '<span class="cert-chip-text"><span class="cert-chip-name">' + esc(c.name) + '</span>' +
        '<span class="cert-chip-issuer">' + esc(c.issuer) + '</span></span></a>';
    }).join("");

    root.innerHTML =
      '<section class="hero"><div class="container hero-grid">' +
        '<div>' +
          '<span class="eyebrow">' + esc(P.tagline || "") + '</span>' +
          '<h1>' + esc(P.name || "") + '</h1>' +
          '<p class="lead">' + esc(P.summary || "") + '</p>' +
          (P.summarySub ? '<p class="hero-sub">' + esc(P.summarySub) + '</p>' : '') +
          '<div class="hero-cta">' +
            '<a class="btn btn-primary" href="projects.html">View Projects</a>' +
            '<a class="btn btn-outline" href="certificates.html">Certificates</a>' +
            '<a class="btn btn-ghost" href="contact.html">Request my CV →</a>' +
          '</div>' +
          '<div class="hero-stats">' + stats + '</div>' +
        '</div>' +
        '<aside class="profile-card reveal">' +
          (P.photo
            ? '<img class="avatar-photo" src="' + esc(P.photo) + '" alt="' + esc(P.name || "") + '" ' +
              'onerror="this.outerHTML=\'<div class=&quot;avatar&quot;>' + esc(P.initials || "") + '</div>\'">'
            : '<div class="avatar">' + esc(P.initials || "") + '</div>') +
          '<h3 style="margin:0">' + esc(P.title || "") + '</h3>' +
          '<p class="muted" style="margin:.2em 0 0">' + esc(P.location || "") + '</p>' +
          '<ul>' + facts + '</ul>' +
        '</aside>' +
      '</div></section>' +

      '<section><div class="container">' +
        '<div class="section-head">' +
          '<span class="eyebrow">Featured work</span>' +
          '<h2>Models and analysis that drive decisions</h2>' +
          '<p class="lead">Each case study walks through the problem, the approach, and the result.</p>' +
        '</div>' +
        '<div class="grid grid-3">' + featured + '</div>' +
        '<div style="margin-top:24px"><a class="btn btn-outline" href="projects.html">View all projects →</a></div>' +
      '</div></section>' +

      '<section style="padding-top:0"><div class="container">' +
        '<div class="section-head">' +
          '<span class="eyebrow">Core Competencies</span>' +
          '<h2>What I bring to a finance team</h2>' +
        '</div>' +
        '<div class="grid grid-2">' + comps + '</div>' +
      '</div></section>' +

      (exp ?
      '<section style="padding-top:0"><div class="container">' +
        '<div class="section-head">' +
          '<span class="eyebrow">Experience</span>' +
          '<h2>' + esc(J.heading || "10+ years in a regulated banking environment") + '</h2>' +
        '</div>' +
        '<div class="journey">' + journeyHtml + '</div>' +
        glanceHtml +
        '<div class="exp-list" style="margin-top:30px">' + exp + '</div>' +
      '</div></section>' : '') +

      (roleTabs ?
      '<section style="padding-top:0"><div class="container">' +
        '<div class="section-head">' +
          '<span class="eyebrow">Where I fit</span>' +
          '<h2>Three ways this experience applies</h2>' +
          '<p class="lead">Pick a role to see how the last ten years map onto it.</p>' +
        '</div>' +
        '<div class="role-boxes">' + roleTabs + '</div>' +
        '<div class="role-panels">' + rolePanels + '</div>' +
      '</div></section>' : '') +

      (certStrip ?
      '<section style="padding-top:0"><div class="container">' +
        '<div class="section-head">' +
          '<span class="eyebrow">Certifications</span>' +
          '<h2>Verified credentials</h2>' +
        '</div>' +
        '<div class="cert-strip">' + certStrip + '</div>' +
        '<div style="margin-top:20px"><a class="btn btn-outline" href="certificates.html">View all certificates →</a></div>' +
      '</div></section>' : '');

    // Role boxes act as tabs — selecting one reveals its paragraph below.
    var allBoxes = root.querySelectorAll(".role-box");
    [].forEach.call(allBoxes, function (box) {
      box.addEventListener("click", function () {
        var id = box.getAttribute("data-role");
        [].forEach.call(allBoxes, function (x) {
          var on = (x === box);
          x.classList.toggle("active", on);
          x.setAttribute("aria-expanded", on ? "true" : "false");
        });
        [].forEach.call(root.querySelectorAll(".role-panel"), function (p) {
          p.classList.toggle("active", p.getAttribute("data-panel") === id);
        });
      });
    });
  }

  /* ---------- CERTIFICATES list ---------- */
  function renderCertList(root) {
    var cards = (D.certificates || []).map(function (c) {
      var s = certSources(c);
      var mini = s.length
        ? '<img class="cert-mini" src="' + esc(s[0]) + '" data-fallbacks="' + esc(s.slice(1).join("|")) +
          '" alt="" onerror="window.__certImgError(this)">'
        : '';
      return '<a class="card reveal" href="certificate.html#' + encodeURIComponent(c.id) + '">' +
        '<div class="card-top">' +
          '<div class="card-top-row">' +
            '<div class="card-top-text">' +
              '<div class="issuer">' + esc(c.issuer) + (c.year ? " · " + esc(c.year) : "") + '</div>' +
              '<h3>' + esc(c.name) + '</h3>' +
            '</div>' +
            mini +
          '</div>' +
        '</div>' +
        '<div class="card-body">' +
          '<p>' + esc(c.summary) + '</p>' +
          tags((c.skills || []).slice(0, 4)) +
          '<div class="card-foot"><span class="badge">Certificate</span><span class="arrow" style="color:var(--accent);font-weight:600">View →</span></div>' +
        '</div>' +
      '</a>';
    }).join("");

    root.innerHTML =
      '<section><div class="container">' +
        '<div class="section-head"><span class="eyebrow">Qualifications</span>' +
          '<h2>Certificates</h2>' +
          '<p class="lead">Click any certificate to read what it covers and view the official copy.</p>' +
        '</div>' +
        (cards ? '<div class="grid grid-3">' + cards + '</div>'
               : '<div class="empty">No certificates yet. Add them in <code>assets/js/data.js</code>.</div>') +
      '</div></section>';
  }

  /* ---------- CERTIFICATE detail ---------- */
  function renderCertDetail(root) {
    var id = getId();
    var c = (D.certificates || []).filter(function (x) { return x.id === id; })[0];
    if (!c) { root.innerHTML = notFound("certificate", "certificates.html"); return; }
    document.title = c.name + " · " + (P.name || "Portfolio");

    var verify = esc(c.verifyUrl || "#");
    var bar = '<div class="frame-bar"><span class="dot"></span><span class="dot"></span><span class="dot"></span>&nbsp;';

    // Badge shown as a small icon next to the title (PNG if saved, else SVG).
    var badgeSrc = certSources(c);
    var headerBadge = badgeSrc.length
      ? '<img class="cert-head-badge" src="' + esc(badgeSrc[0]) + '" data-fallbacks="' +
        esc(badgeSrc.slice(1).join("|")) + '" alt="" onerror="window.__certImgError(this)">'
      : '';

    // Certificate shown BEFORE the official link: an image, an embedded PDF,
    // or a short note (never a broken image) when nothing is added yet.
    var note =
      '<div class="placeholder"NOTESTYLE><div>' +
        '<div style="font-size:2rem;margin-bottom:8px">🎓</div>' +
        '<p style="margin:0">Certificate not added yet — use the button below to view the official copy.</p>' +
      '</div></div>';
    var frame;
    if (c.certificatePdf) {
      // Hide the PDF viewer's toolbar + thumbnail pane and fit page 1 to the
      // frame width so it reads like a certificate image, not a document viewer.
      // <object> shows the fallback (a button) on browsers that can't embed PDFs.
      var pdfHash = '#toolbar=0&navpanes=0&scrollbar=0&view=FitH&page=1';
      frame = '<div class="cert-frame">' + bar + esc(c.name) + '</div>' +
              '<object class="cert-pdf" data="' + esc(c.certificatePdf) + pdfHash + '" type="application/pdf">' +
                '<div class="pdf-fallback"><div style="font-size:2rem;margin-bottom:8px">📄</div>' +
                  '<p style="margin:0 0 14px">Your browser can\'t preview the certificate here.</p>' +
                  '<a class="btn btn-primary" href="' + esc(c.certificatePdf) + '" target="_blank" rel="noopener">Open certificate (PDF) ↗</a>' +
                '</div>' +
              '</object></div>';
    } else if (c.certificate) {
      frame = '<div class="cert-frame">' + bar + esc(c.name) + '</div>' +
              '<a href="' + verify + '" target="_blank" rel="noopener" title="Open official certificate">' +
                '<img class="cert-img" src="' + esc(c.certificate) + '" alt="' + esc(c.name) +
                ' certificate" onerror="window.__certImgError(this)">' +
              '</a>' + note.replace('NOTESTYLE', ' style="display:none"') + '</div>';
    } else {
      frame = '<div class="cert-frame">' + bar + 'Official certificate</div>' +
              note.replace('NOTESTYLE', '') + '</div>';
    }

    // Primary action button: the actual certificate PDF if present, else the
    // official (verifiable) link.
    var certDoc = esc(c.certificatePdf || c.verifyUrl || "#");
    var certDocLabel = c.certificatePdf ? "View certificate (PDF) ↗" : "Open the official certificate ↗";
    // Nothing to open yet (no PDF and no verify link) -> don't render a dead button.
    var hasDoc = !!(c.certificatePdf || c.verifyUrl);
    // Separate online-verification link, shown only when it's a real, distinct URL.
    var hasVerify = !!c.verifyUrl && esc(c.verifyUrl) !== certDoc;
    var verifyBtn = hasVerify
      ? '<div style="margin-top:10px"><a class="btn btn-outline" style="width:100%;justify-content:center" href="' +
        esc(c.verifyUrl) + '" target="_blank" rel="noopener">Verify credential ↗</a></div>'
      : '';

    root.innerHTML =
      '<section class="detail-hero"><div class="container">' +
        '<div class="breadcrumbs"><a href="index.html">Home</a> / <a href="certificates.html">Certificates</a> / <span>' + esc(c.name) + '</span></div>' +
        '<span class="eyebrow">' + esc(c.issuer) + (c.year ? " · " + esc(c.year) : "") + '</span>' +
        '<div class="detail-title"><h1>' + esc(c.name) + '</h1>' + headerBadge + '</div>' +
      '</div></section>' +
      '<section style="padding-top:12px"><div class="container detail-layout">' +
        '<div class="detail-main prose">' +
          '<h2>About this certificate</h2>' +
          '<p>' + esc(c.about || c.summary) + '</p>' +
          '<h2>Certificate</h2>' + frame +
          (hasDoc ? '<div class="cert-actions"><a class="btn btn-primary" href="' + certDoc +
            '" target="_blank" rel="noopener">' + certDocLabel + '</a></div>' : '') +
        '</div>' +
        '<aside class="detail-side">' +
          (c.credentialId ?
            '<h4>Credential</h4><ul>' +
              '<li><span class="muted">ID</span><br>' + esc(c.credentialId) + '</li>' +
              (c.year ? '<li><span class="muted">Issued</span><br>' + esc(c.year) + '</li>' : '') +
            '</ul>' : '') +
          '<h4>Skills covered</h4>' + (tags(c.skills) || '<p class="muted">—</p>') +
          (hasDoc ? '<div style="margin-top:18px"><a class="btn btn-accent" style="width:100%;justify-content:center" href="' + certDoc + '" target="_blank" rel="noopener">' + (c.certificatePdf ? "View certificate (PDF) ↗" : "View official copy ↗") + '</a></div>' : '') +
          verifyBtn +
          '<div style="margin-top:10px"><a class="btn btn-outline" style="width:100%;justify-content:center" href="certificates.html">← All certificates</a></div>' +
        '</aside>' +
      '</div></section>';
  }

  /* ---------- PROJECTS list ---------- */
  function renderProjList(root) {
    var cards = (D.projects || []).map(function (p) {
      return '<a class="card reveal" href="project.html#' + encodeURIComponent(p.id) + '">' +
        '<div class="card-top project">' +
          '<div class="issuer">' + esc(p.category || "Project") + (p.year ? " · " + esc(p.year) : "") + '</div>' +
          '<h3>' + esc(p.name) + '</h3>' +
        '</div>' +
        '<div class="card-body">' +
          '<p>' + esc(p.summary) + '</p>' +
          tags((p.tools || []).slice(0, 4)) +
          '<div class="card-foot"><span class="badge">Case study</span><span class="arrow" style="color:var(--accent);font-weight:600">Read →</span></div>' +
        '</div>' +
      '</a>';
    }).join("");

    root.innerHTML =
      '<section><div class="container">' +
        '<div class="section-head"><span class="eyebrow">Case Studies</span>' +
          '<h2>Projects</h2>' +
          '<p class="lead">Each project is structured as Problem · Process · Solution · Result.</p>' +
        '</div>' +
        (cards ? '<div class="grid grid-3">' + cards + '</div>'
               : '<div class="empty">No projects yet. Add them in <code>assets/js/data.js</code>.</div>') +
      '</div></section>';
  }

  /* ---------- PROJECT detail ---------- */
  function renderProjDetail(root) {
    var id = getId();
    var p = (D.projects || []).filter(function (x) { return x.id === id; })[0];
    if (!p) { root.innerHTML = notFound("project", "projects.html"); return; }
    document.title = p.name + " · " + (P.name || "Portfolio");

    function block(cls, label, icon, content) {
      var body;
      if (Array.isArray(content)) {
        body = "<ul>" + content.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>";
      } else {
        body = "<p>" + esc(content) + "</p>";
      }
      return '<div class="case-block ' + cls + '"><div class="label">' + icon + " " + label + "</div>" + body + "</div>";
    }

    // Media (photos + embedded PDFs + document list) shown ABOVE the write-up.
    var media = "";
    if (p.images && p.images.length) {
      media += '<div class="gallery">' + p.images.map(function (im) {
        return '<figure>' +
          '<a href="' + esc(im.src) + '" onclick="return window.__lb.open(event, this.href)">' +
            '<img src="' + esc(im.src) + '" alt="' + esc(im.caption || p.name) + '" ' +
            'onerror="this.closest(\'figure\').style.display=\'none\'">' +
          '</a>' +
          (im.caption ? '<figcaption>' + esc(im.caption) + '</figcaption>' : '') +
          '</figure>';
      }).join("") + '</div>';
    }
    // Embed the first document as a preview, then list all documents as buttons.
    if (p.documents && p.documents.length) {
      var d0 = p.documents[0];
      media += '<div class="cert-frame">' +
        '<div class="frame-bar"><span class="dot"></span><span class="dot"></span><span class="dot"></span>&nbsp;' + esc(d0.label || p.name) + '</div>' +
        '<object class="cert-pdf" data="' + esc(d0.file) + '#toolbar=0&navpanes=0&scrollbar=0&view=FitH" type="application/pdf">' +
          '<div class="pdf-fallback"><div style="font-size:2rem;margin-bottom:8px">📄</div>' +
            '<p style="margin:0 0 14px">Preview unavailable here — open the file below.</p>' +
            '<a class="btn btn-primary" href="' + esc(d0.file) + '" target="_blank" rel="noopener">Open ' + esc(d0.label || "PDF") + ' ↗</a>' +
          '</div></object></div>';
      media += '<div class="doc-list">' + p.documents.map(function (dc) {
        return '<a class="doc-row" href="' + esc(dc.file) + '" target="_blank" rel="noopener">' +
          '<span class="doc-icon">📄</span><span class="doc-row-label">' + esc(dc.label) + '</span>' +
          '<span class="doc-row-cta">View ↗</span></a>';
      }).join("") + '</div>';
    }
    if (p.pdf) {
      media += '<div class="doc-preview">' +
        '<div class="doc-icon">📄</div>' +
        '<div class="doc-meta"><h4>Full model / report</h4><p>Open the complete document in a new tab.</p></div>' +
        '<a class="btn btn-primary" href="' + esc(p.pdf) + '" target="_blank" rel="noopener">View full model ↗</a>' +
      '</div>';
    }
    if (p.downloads && p.downloads.length) {
      media += '<div class="doc-list">' + p.downloads.map(function (dl) {
        return '<a class="doc-row" href="' + esc(dl.file) + '" download>' +
          '<span class="doc-icon">⬇️</span><span class="doc-row-label">' + esc(dl.label) + '</span>' +
          '<span class="doc-row-cta">Download</span></a>';
      }).join("") + '</div>';
    }

    root.innerHTML =
      '<section class="detail-hero"><div class="container">' +
        '<div class="breadcrumbs"><a href="index.html">Home</a> / <a href="projects.html">Projects</a> / <span>' + esc(p.name) + '</span></div>' +
        '<span class="eyebrow">' + esc(p.category || "Project") + (p.year ? " · " + esc(p.year) : "") + '</span>' +
        '<h1>' + esc(p.name) + '</h1>' +
        '<p class="lead">' + esc(p.summary) + '</p>' +
      '</div></section>' +
      '<section style="padding-top:12px"><div class="container detail-layout">' +
        '<div class="detail-main">' +
          media +
          block("problem",  "Problem",  "🔴", p.problem) +
          block("process",  "Process",  "🔵", p.process) +
          block("solution", "Solution", "🟡", p.solution) +
          block("result",   "Result",   "🟢", p.result) +
        '</div>' +
        '<aside class="detail-side">' +
          '<h4>Tools & methods</h4>' + (tags(p.tools) || '<p class="muted">—</p>') +
          '<div style="margin-top:18px"><a class="btn btn-accent" style="width:100%;justify-content:center" href="contact.html">Discuss a similar project</a></div>' +
          '<div style="margin-top:10px"><a class="btn btn-outline" style="width:100%;justify-content:center" href="projects.html">← All projects</a></div>' +
        '</aside>' +
      '</div></section>';
  }

  /* ---------- CONTACT ---------- */
  var HIRING = "Company Hiring / Interview";
  // Country dial codes (UAE default). Add more as needed — {c: country, d: dial}.
  var CCODES = [
    { c: "UAE", d: "+971" }, { c: "Saudi Arabia", d: "+966" }, { c: "Egypt", d: "+20" },
    { c: "Qatar", d: "+974" }, { c: "Kuwait", d: "+965" }, { c: "Bahrain", d: "+973" },
    { c: "Oman", d: "+968" }, { c: "Jordan", d: "+962" }, { c: "Lebanon", d: "+961" },
    { c: "United States", d: "+1" }, { c: "United Kingdom", d: "+44" }, { c: "Germany", d: "+49" },
    { c: "France", d: "+33" }, { c: "India", d: "+91" }, { c: "Pakistan", d: "+92" },
    { c: "Philippines", d: "+63" }, { c: "Turkey", d: "+90" }, { c: "Australia", d: "+61" },
    { c: "Canada", d: "+1 " }, { c: "South Africa", d: "+27" }
  ];

  function renderContact(root) {
    var services = (D.services || []).map(function (s) {
      return '<li><span class="s-icon">' + s.icon + '</span><div><h4>' + esc(s.title) + '</h4><p>' + esc(s.desc) + '</p></div></li>';
    }).join("");

    var typeOptions =
      '<option value="" disabled selected>Select…</option>' +
      '<option value="' + HIRING + '">Company Hiring / Interview</option>' +
      '<option value="Service Request">Service Request</option>' +
      '<option value="Other">Other</option>';

    var ccOptions = CCODES.map(function (x) {
      return '<option value="' + esc(x.d.trim()) + '"' + (x.c === "UAE" ? ' selected' : '') +
        '>' + esc(x.c + " (" + x.d.trim() + ")") + '</option>';
    }).join("");

    root.innerHTML =
      '<section><div class="container">' +
        '<div class="section-head"><span class="eyebrow">Get in touch</span>' +
          '<h2>Request a service or discuss a role</h2>' +
          '<p class="lead">Share a few details and your request comes straight to my inbox. I usually reply within a day.</p>' +
        '</div>' +
        '<div class="contact-layout">' +
          '<div>' +
            '<ul class="service-list">' + services + '</ul>' +
            '<div class="contact-direct">' +
              '<p class="muted" style="margin:0 0 6px">Prefer direct contact?</p>' +
              (P.email ? '<div>✉️ <a href="mailto:' + esc(P.email) + '">' + esc(P.email) + '</a></div>' : '') +
              (P.phone ? '<div style="margin-top:4px">📞 ' + esc(P.phone) + '</div>' : '') +
              (P.linkedin ? '<div style="margin-top:4px">🔗 <a href="' + esc(P.linkedin) + '" target="_blank" rel="noopener">LinkedIn</a></div>' : '') +
            '</div>' +
          '</div>' +
          '<form id="contact-form" class="profile-card" novalidate>' +
            '<div class="form-field"><label for="cf-name">Full name *</label>' +
              '<input id="cf-name" autocomplete="name" required></div>' +
            '<div class="form-field"><label for="cf-type">Request type *</label>' +
              '<select id="cf-type" required>' + typeOptions + '</select></div>' +
            '<div class="form-field" id="cf-company-wrap" style="display:none"><label for="cf-company">Company name *</label>' +
              '<input id="cf-company" autocomplete="organization"></div>' +
            '<div class="form-field"><label for="cf-email">Email *</label>' +
              '<input id="cf-email" type="email" autocomplete="email" required></div>' +
            '<div class="form-field"><label for="cf-phone" id="cf-phone-label">Phone *</label>' +
              '<div class="form-row">' +
                '<select id="cf-cc" class="cf-cc" aria-label="Country code">' + ccOptions + '</select>' +
                '<input id="cf-phone" class="cf-phone" type="tel" inputmode="tel" placeholder="55 123 4567" autocomplete="tel">' +
              '</div></div>' +
            '<div class="form-field"><label for="cf-msg" id="cf-msg-label">Details *</label>' +
              '<textarea id="cf-msg" placeholder="Tell me about the role, project, or how I can help..." required></textarea></div>' +
            '<div class="form-field" id="cf-jd-wrap" style="display:none"><label for="cf-jd">Job description — attach a file (optional)</label>' +
              '<input id="cf-jd" type="file" accept=".pdf,.doc,.docx,.txt,.rtf,image/*"></div>' +
            '<label class="check-field" id="cf-jd-check-wrap" style="display:none">' +
              '<input type="checkbox" id="cf-jd-confirm"><span>I have attached the job description above, or written it in the details.</span>' +
            '</label>' +
            '<input type="text" id="cf-gotcha" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">' +
            '<button class="btn btn-primary" id="cf-submit" type="submit" style="width:100%;justify-content:center">Send request →</button>' +
            '<p class="muted" id="cf-note" style="font-size:.82rem;margin:12px 0 0"></p>' +
          '</form>' +
        '</div>' +
      '</div></section>';

    // Hiring/interview requests reveal Company + Job Description + a confirm box,
    // make phone optional, and relabel the submit button.
    var typeSel = el("cf-type");
    typeSel.addEventListener("change", function () {
      var hiring = this.value === HIRING;
      el("cf-company-wrap").style.display = hiring ? "" : "none";
      el("cf-jd-wrap").style.display = hiring ? "" : "none";
      el("cf-jd-check-wrap").style.display = hiring ? "" : "none";
      el("cf-phone-label").textContent = hiring ? "Phone (optional)" : "Phone *";
      el("cf-msg-label").textContent = hiring ? "Details (role, seniority, notes)" : "Details *";
      el("cf-submit").textContent = hiring ? "Request updated CV →" : "Send request →";
      if (!hiring) el("cf-jd-confirm").checked = false;
    });

    var form = el("contact-form");
    var endpoint = P.formEndpoint || "";
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var note = el("cf-note");
      function v(id) { return (el(id).value || "").trim(); }
      var name = v("cf-name"), type = el("cf-type").value, company = v("cf-company"),
          email = v("cf-email"), cc = el("cf-cc").value, phone = v("cf-phone"), msg = v("cf-msg");

      var hiring = type === HIRING;
      if (el("cf-gotcha").value) { return; }               // honeypot: silently drop bots
      // phone is required for service requests, optional for hiring
      if (!name || !type || !email || !msg || (!hiring && !phone)) {
        note.style.color = ""; note.textContent = "Please fill in all required fields (*)."; return;
      }
      if (hiring && !company) {
        note.style.color = ""; note.textContent = "Please enter the company name."; return;
      }
      if (hiring && !el("cf-jd-confirm").checked) {
        note.style.color = "";
        note.textContent = "Please confirm you've attached or written the job description.";
        return;
      }

      var payload = {
        "Name": name,
        "Request type": type,
        "Email": email,
        "Phone": phone ? (cc + " " + phone) : "(not provided)",
        "Details": msg,
        "_subject": "[Portfolio] " + type + " — " + name
      };
      if (hiring) {
        payload["Company"] = company;
        payload["Job description provided"] = "Yes";
      }

      // No endpoint configured -> fall back to opening the email app.
      if (!endpoint) {
        var body = Object.keys(payload).filter(function (k) { return k[0] !== "_"; })
          .map(function (k) { return k + ": " + payload[k]; }).join("\n");
        window.location.href = "mailto:" + encodeURIComponent(P.email || "") +
          "?subject=" + encodeURIComponent(payload._subject) + "&body=" + encodeURIComponent(body);
        return;
      }

      var btn = form.querySelector('button[type="submit"]');
      btn.disabled = true; btn.textContent = "Sending…"; note.textContent = "";
      var fd = new FormData();
      Object.keys(payload).forEach(function (k) { fd.append(k, payload[k]); });
      // Attach the uploaded job description, if any (hiring requests).
      var jd = el("cf-jd");
      if (hiring && jd && jd.files && jd.files[0]) { fd.append("Job Description", jd.files[0]); }

      fetch(endpoint, { method: "POST", body: fd, headers: { Accept: "application/json" } })
        .then(function (r) {
          if (r.ok) {
            var okMsg = hiring
              ? "Thanks, " + esc(name) + ". I've received your request and the job description — " +
                "I'll send a tailored CV to " + esc(email) + " shortly."
              : "Thanks, " + esc(name) + ". Your request has been received — " +
                "I'll get back to you at " + esc(email) + " soon.";
            form.innerHTML =
              '<div class="form-success">' +
                '<div style="font-size:2.4rem;line-height:1">✅</div>' +
                '<h3 style="margin:.4em 0 .2em">Request sent</h3>' +
                '<p class="muted" style="margin:0">' + okMsg + '</p>' +
              '</div>';
            return;
          }
          return r.json().then(function (d) {
            note.style.color = "#d9534f";
            note.textContent = (d && d.errors && d.errors.length)
              ? d.errors.map(function (x) { return x.message; }).join(", ")
              : "Something went wrong. Please email " + (P.email || "") + " directly.";
          });
        })
        .catch(function () {
          note.style.color = "#d9534f";
          note.textContent = "Network error — please email " + (P.email || "") + " directly.";
        })
        .then(function () {
          if (btn && form.contains(btn)) { btn.disabled = false; btn.textContent = hiring ? "Request updated CV →" : "Send request →"; }
        });
    });
  }

  function notFound(kind, back) {
    return '<section><div class="container"><div class="empty">' +
      '<h3>That ' + kind + ' was not found</h3>' +
      '<p>It may have been renamed or removed.</p>' +
      '<a class="btn btn-outline" href="' + back + '">← Go back</a>' +
      '</div></div></section>';
  }

  /* ---------- boot ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    renderChrome();
    var root = el("page");
    if (root) {
      var view = root.getAttribute("data-view");
      ({
        home:        renderHome,
        "cert-list": renderCertList,
        "cert":      renderCertDetail,
        "proj-list": renderProjList,
        "proj":      renderProjDetail,
        contact:     renderContact
      }[view] || function () {})(root);
    }
    initReveal();
  });
})();
