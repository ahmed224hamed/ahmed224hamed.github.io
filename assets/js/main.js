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

    root.innerHTML =
      '<section class="hero"><div class="container hero-grid">' +
        '<div>' +
          '<span class="eyebrow">' + esc(P.tagline || "") + '</span>' +
          '<h1>' + esc(P.name || "") + '</h1>' +
          '<p class="lead">' + esc(P.summary || "") + '</p>' +
          '<div class="hero-cta">' +
            '<a class="btn btn-primary" href="projects.html">View Projects</a>' +
            '<a class="btn btn-outline" href="certificates.html">Certificates</a>' +
            '<a class="btn btn-ghost" href="contact.html">Hire me →</a>' +
          '</div>' +
          '<div class="hero-stats">' + stats + '</div>' +
        '</div>' +
        '<aside class="profile-card reveal">' +
          '<div class="avatar">' + esc(P.initials || "") + '</div>' +
          '<h3 style="margin:0">' + esc(P.title || "") + '</h3>' +
          '<p class="muted" style="margin:.2em 0 0">' + esc(P.location || "") + '</p>' +
          '<ul>' + facts + '</ul>' +
        '</aside>' +
      '</div></section>' +

      '<section><div class="container">' +
        '<div class="section-head center">' +
          '<span class="eyebrow">Explore</span>' +
          '<h2>Where would you like to go?</h2>' +
        '</div>' +
        '<div class="grid grid-3">' +
          card3("🎓", "Certificates", "Verified qualifications from CFI, Coursera and Udacity — each with the official certificate.", "certificates.html") +
          card3("📁", "Projects", "Case studies structured as Problem · Process · Solution · Result.", "projects.html") +
          card3("✉️", "Contact / Hire", "Request a service, discuss a contract, or reach out about a role.", "contact.html") +
        '</div>' +
      '</div></section>' +

      '<section style="padding-top:0"><div class="container">' +
        '<div class="section-head">' +
          '<span class="eyebrow">Core Competencies</span>' +
          '<h2>What I bring to a finance team</h2>' +
        '</div>' +
        '<div class="grid grid-2">' + comps + '</div>' +
      '</div></section>';

    function card3(icon, title, desc, href) {
      return '<a class="nav-card reveal" href="' + href + '">' +
        '<div class="icon">' + icon + '</div>' +
        '<h3>' + title + '</h3>' +
        '<p class="muted">' + desc + '</p>' +
        '<span class="arrow">Open →</span>' +
      '</a>';
    }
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
          '<div class="cert-actions"><a class="btn btn-primary" href="' + certDoc +
            '" target="_blank" rel="noopener">' + certDocLabel + '</a></div>' +
        '</div>' +
        '<aside class="detail-side">' +
          (c.credentialId ?
            '<h4>Credential</h4><ul>' +
              '<li><span class="muted">ID</span><br>' + esc(c.credentialId) + '</li>' +
              (c.year ? '<li><span class="muted">Issued</span><br>' + esc(c.year) + '</li>' : '') +
            '</ul>' : '') +
          '<h4>Skills covered</h4>' + (tags(c.skills) || '<p class="muted">—</p>') +
          '<div style="margin-top:18px"><a class="btn btn-accent" style="width:100%;justify-content:center" href="' + certDoc + '" target="_blank" rel="noopener">' + (c.certificatePdf ? "View certificate (PDF) ↗" : "View official copy ↗") + '</a></div>' +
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

    // Media (photos + optional PDF) shown ABOVE the write-up.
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
    if (p.pdf) {
      media += '<div class="doc-preview">' +
        '<div class="doc-icon">📄</div>' +
        '<div class="doc-meta"><h4>Full model / report</h4><p>Open the complete document in a new tab.</p></div>' +
        '<a class="btn btn-primary" href="' + esc(p.pdf) + '" target="_blank" rel="noopener">View full model ↗</a>' +
      '</div>';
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
  function renderContact(root) {
    var services = (D.services || []).map(function (s) {
      return '<li><span class="s-icon">' + s.icon + '</span><div><h4>' + esc(s.title) + '</h4><p>' + esc(s.desc) + '</p></div></li>';
    }).join("");
    var options = (D.services || []).map(function (s) {
      return '<option value="' + esc(s.title) + '">' + esc(s.title) + '</option>';
    }).join("");

    root.innerHTML =
      '<section><div class="container">' +
        '<div class="section-head"><span class="eyebrow">Get in touch</span>' +
          '<h2>Request a service or discuss a role</h2>' +
          '<p class="lead">Tell me what you need. Your message opens in your email app, pre-filled and ready to send.</p>' +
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
            '<div class="form-field"><label for="cf-name">Your name</label><input id="cf-name" name="name" required></div>' +
            '<div class="form-field"><label for="cf-email">Your email</label><input id="cf-email" name="email" type="email" required></div>' +
            '<div class="form-field"><label for="cf-type">Request type</label><select id="cf-type" name="type">' +
              options + '<option value="Other">Other</option></select></div>' +
            '<div class="form-field"><label for="cf-msg">Details</label><textarea id="cf-msg" name="message" placeholder="Describe the project, role, or question..." required></textarea></div>' +
            '<button class="btn btn-primary" type="submit" style="width:100%;justify-content:center">Send request →</button>' +
            '<p class="muted" id="cf-note" style="font-size:.82rem;margin:12px 0 0"></p>' +
          '</form>' +
        '</div>' +
      '</div></section>';

    var form = el("contact-form");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var name = el("cf-name").value.trim();
        var email = el("cf-email").value.trim();
        var type = el("cf-type").value;
        var msg = el("cf-msg").value.trim();
        if (!name || !email || !msg) {
          el("cf-note").textContent = "Please fill in your name, email and details.";
          return;
        }
        var subject = "[Portfolio] " + type + " — " + name;
        var body = "Name: " + name + "\nEmail: " + email + "\nRequest type: " + type +
                   "\n\n" + msg + "\n";
        var to = P.email || "";
        window.location.href = "mailto:" + encodeURIComponent(to) +
          "?subject=" + encodeURIComponent(subject) +
          "&body=" + encodeURIComponent(body);
        el("cf-note").textContent = "Opening your email app… If nothing happens, email " + to + " directly.";
      });
    }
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
