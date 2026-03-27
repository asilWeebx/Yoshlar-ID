(function () {
  function menuAriaLabel(open) {
    var I = window.YoshlarI18n;
    if (!I || !I.STRINGS) return;
    var lang = I.getLang();
    var t = I.STRINGS[lang] || I.STRINGS.uz;
    var toggle = document.querySelector(".menu-toggle");
    if (!toggle) return;
    toggle.setAttribute("aria-label", open ? t.ariaCloseMenu : t.ariaOpenMenu);
  }

  document.addEventListener("DOMContentLoaded", function () {
    var yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    var toggle = document.querySelector(".menu-toggle");
    var mobileNav = document.getElementById("mobile-nav");
    if (!toggle || !mobileNav) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      menuAriaLabel(open);
      if (open) mobileNav.removeAttribute("hidden");
      else mobileNav.setAttribute("hidden", "");
    }

    menuAriaLabel(false);

    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!open);
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });
  });
})();
