/* Salmon prototype — behaviour demo.
   In the real build these become Angular components/services. */

(function () {
  "use strict";

  /* ---------- Mobile navigation drawer ---------- */
  var toggle = document.querySelector("[data-nav-toggle]");
  var drawer = document.querySelector("[data-nav-drawer]");
  var closeBtn = document.querySelector("[data-nav-close]");
  var lastFocus = null;

  function openDrawer() {
    lastFocus = document.activeElement;
    drawer.setAttribute("data-open", "true");
    document.body.style.overflow = "hidden";
    var first = drawer.querySelector("a, button");
    if (first) first.focus();
  }
  function closeDrawer() {
    drawer.setAttribute("data-open", "false");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  if (toggle && drawer) {
    toggle.addEventListener("click", openDrawer);
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    drawer.addEventListener("click", function (e) {
      if (e.target.tagName === "A") closeDrawer();
    });
  }

  /* ---------- Menu: category filter + debounced search ---------- */
  var menuRoot = document.querySelector("[data-menu]");
  if (menuRoot) {
    var chips = menuRoot.querySelectorAll("[data-cat]");
    var input = menuRoot.querySelector("[data-search]");
    var cards = Array.prototype.slice.call(menuRoot.querySelectorAll("[data-item]"));
    var empty = menuRoot.querySelector("[data-empty]");
    var grid = menuRoot.querySelector("[data-grid]");
    var skeleton = menuRoot.querySelector("[data-skeleton]");
    var activeCat = "all";
    var timer = null;

    function apply() {
      var q = (input && input.value ? input.value : "").trim().toLowerCase();
      var shown = 0;
      cards.forEach(function (card) {
        var catOk = activeCat === "all" || card.getAttribute("data-cat-key") === activeCat;
        var text = (card.getAttribute("data-search-text") || "").toLowerCase();
        var textOk = !q || text.indexOf(q) !== -1;
        var show = catOk && textOk;
        card.hidden = !show;
        if (show) shown++;
      });
      if (empty) empty.hidden = shown !== 0;
    }

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        chips.forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
        chip.setAttribute("aria-pressed", "true");
        activeCat = chip.getAttribute("data-cat");
        apply();
      });
    });

    if (input) {
      input.addEventListener("input", function () {
        clearTimeout(timer);
        timer = setTimeout(apply, 250);
      });
    }

    /* Brief loading state, so the skeleton pattern is visible in the demo. */
    if (skeleton && grid) {
      setTimeout(function () {
        skeleton.hidden = true;
        grid.hidden = false;
        apply();
      }, 450);
    } else {
      apply();
    }
  }

  /* ---------- Gallery lightbox ---------- */
  var lightbox = document.querySelector("[data-lightbox]");
  if (lightbox) {
    var stage = lightbox.querySelector("[data-lightbox-stage]");
    var caption = lightbox.querySelector("[data-lightbox-caption]");
    var lbClose = lightbox.querySelector("[data-lightbox-close]");
    var lbLast = null;

    document.querySelectorAll("[data-gallery-item]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        lbLast = btn;
        stage.innerHTML = btn.innerHTML;
        caption.textContent = btn.getAttribute("data-caption") || "";
        lightbox.setAttribute("data-open", "true");
        document.body.style.overflow = "hidden";
        lbClose.focus();
      });
    });

    function closeLb() {
      lightbox.setAttribute("data-open", "false");
      document.body.style.overflow = "";
      if (lbLast) lbLast.focus();
    }
    lbClose.addEventListener("click", closeLb);
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLb();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && lightbox.getAttribute("data-open") === "true") closeLb();
      if (e.key === "Escape" && drawer && drawer.getAttribute("data-open") === "true") closeDrawer();
    });
  }

  /* ---------- Contact form (client-side demo of the validation contract) ---------- */
  var form = document.querySelector("[data-contact-form]");
  if (form) {
    var status = form.querySelector("[data-form-status]");
    var submit = form.querySelector("[data-submit]");

    function setInvalid(name, invalid) {
      var field = form.querySelector('[data-field="' + name + '"]');
      if (field) field.setAttribute("data-invalid", invalid ? "true" : "false");
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      var phone = form.elements.phone.value.trim();
      var message = form.elements.message.value.trim();
      var consent = form.elements.consent.checked;
      var honeypot = form.elements.company.value;

      var ok = true;
      setInvalid("name", false);
      setInvalid("contact", false);
      setInvalid("message", false);
      setInvalid("consent", false);

      if (name.length < 2) { setInvalid("name", true); ok = false; }
      if (!email && !phone) { setInvalid("contact", true); ok = false; }
      if (message.length < 10) { setInvalid("message", true); ok = false; }
      if (!consent) { setInvalid("consent", true); ok = false; }

      if (honeypot) { return; } /* silent drop — bot */

      if (!ok) {
        status.setAttribute("data-kind", "err");
        status.textContent = "შეავსეთ მონიშნული ველები და სცადეთ ხელახლა.";
        return;
      }

      status.removeAttribute("data-kind");
      submit.disabled = true;
      submit.textContent = "იგზავნება…";

      setTimeout(function () {
        submit.disabled = false;
        submit.textContent = "შეტყობინების გაგზავნა";
        status.setAttribute("data-kind", "ok");
        status.textContent = "შეტყობინება მიღებულია. მადლობა — მალე დაგიკავშირდებით.";
        form.reset();
      }, 700);
    });
  }
})();
