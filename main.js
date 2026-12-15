// Launch Dept. — tiny helper script (no frameworks).
// 1) mobile menu  2) footer year  3) Team page motion  4) contact form (Netlify Forms)

(function () {
  // ---- Mobile menu ----
  var btn = document.getElementById("menu-btn");
  var menu = document.getElementById("mobile-menu");
  var iconOpen = document.getElementById("icon-open");
  var iconClose = document.getElementById("icon-close");

  function setMenu(open) {
    if (!btn || !menu) return;
    menu.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    if (iconOpen) iconOpen.classList.toggle("hidden", open);
    if (iconClose) iconClose.classList.toggle("hidden", !open);
  }
  if (btn && menu) {
    btn.addEventListener("click", function () {
      setMenu(menu.hidden);
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenu(false);
    });
  }

  // ---- Footer year ----
  var year = String(new Date().getFullYear());
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = year;
  });


  // ---- Motion helpers (Team page) ----
  // All of this is decoration. With "reduce motion" on, content just shows.
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var canObserve = "IntersectionObserver" in window;
  if (window.__rt) clearTimeout(window.__rt); // script loaded, so cancel the 3-second safety net

  // Scroll-in entrance for anything marked data-reveal
  var reveals = document.querySelectorAll("[data-reveal]");
  if (reveals.length) {
    if (!canObserve || reduce) {
      reveals.forEach(function (el) { el.classList.add("is-visible"); });
    } else {
      var revealIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("is-visible");
            revealIO.unobserve(en.target);
          }
        });
      }, { threshold: 0.15, rootMargin: "0px 0px -5% 0px" });
      reveals.forEach(function (el) { revealIO.observe(el); });
    }
  }

  // Numbers that count up once when scrolled into view (final text is already in the HTML)
  document.querySelectorAll("[data-count]").forEach(function (el) {
    if (!canObserve || reduce) return;
    var target = parseFloat(el.getAttribute("data-count"));
    var prefix = el.getAttribute("data-prefix") || "";
    var suffix = el.getAttribute("data-suffix") || "";
    function render(v) { el.textContent = prefix + Math.round(v) + suffix; }
    render(0);
    var countIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        countIO.disconnect();
        var start = null, duration = 1400;
        (function tick(t) {
          if (start === null) start = t;
          var p = Math.min((t - start) / duration, 1);
          render(target * (1 - Math.pow(1 - p, 3))); // ease-out
          if (p < 1) requestAnimationFrame(tick); else render(target);
        })(performance.now());
      });
    }, { threshold: 0.6 });
    countIO.observe(el);
  });

  // Soft glow that follows the cursor across cards (mouse devices only)
  if (window.matchMedia && window.matchMedia("(hover: hover)").matches) {
    document.querySelectorAll(".glow-card").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", e.clientX - r.left + "px");
        card.style.setProperty("--my", e.clientY - r.top + "px");
      });
    });
  }

  // ---- Contact form ----
  // Submits to Netlify Forms in the background and swaps in a thank-you message.
  // If the send fails, the visitor sees an error instead of a false "Message Sent!".
  var form = document.getElementById("contact-form");
  var success = document.getElementById("form-success");
  var error = document.getElementById("form-error");
  if (form && success) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var submit = form.querySelector('button[type="submit"]');
      if (submit) submit.disabled = true;
      if (error) error.hidden = true;

      fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString(),
      })
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          form.hidden = true;
          success.hidden = false;
          success.focus();
        })
        .catch(function () {
          if (error) error.hidden = false;
          if (submit) submit.disabled = false;
        });
    });
  }
})();
