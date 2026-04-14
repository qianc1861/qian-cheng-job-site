(function () {
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  var links = nav ? nav.querySelectorAll("a[href^='#']") : [];

  function setOpen(open) {
    if (!nav || !toggle) return;
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setOpen(!nav.classList.contains("is-open"));
    });
  }

  links.forEach(function (link) {
    link.addEventListener("click", function () {
      setOpen(false);
    });
  });

  var sections = document.querySelectorAll("main section[id]");
  var navAnchors = document.querySelectorAll('.site-nav a[href^="#"]');

  function updateCurrent() {
    var scrollY = window.scrollY + 120;
    var current = "";
    sections.forEach(function (sec) {
      if (sec.offsetTop <= scrollY) current = sec.getAttribute("id") || "";
    });
    navAnchors.forEach(function (a) {
      var href = a.getAttribute("href");
      if (href && href.charAt(0) === "#") {
        if (href.slice(1) === current) a.setAttribute("aria-current", "page");
        else a.removeAttribute("aria-current");
      }
    });
  }

  window.addEventListener("scroll", updateCurrent, { passive: true });
  updateCurrent();
})();
