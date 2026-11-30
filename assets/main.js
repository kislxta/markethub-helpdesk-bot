// MarketHub case page: screenshot lightbox, language memory, reduced motion.
(function () {
  "use strict";

  // remember the chosen language for the chooser page
  document.querySelectorAll(".langs a[data-lang]").forEach(function (a) {
    a.addEventListener("click", function () {
      try { localStorage.setItem("mh-lang", a.dataset.lang); } catch (e) { /* private mode */ }
    });
  });

  // the hero loop stays still for people who prefer less motion
  var hero = document.querySelector(".hero__video");
  if (hero && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    hero.removeAttribute("autoplay");
    hero.pause();
    hero.controls = true;
  }

  // lightbox
  var dlg = document.querySelector(".lightbox");
  var shots = Array.prototype.slice.call(document.querySelectorAll(".shot"));
  if (!dlg || !shots.length || typeof dlg.showModal !== "function") return;
  var img = dlg.querySelector("img");
  var cap = dlg.querySelector("figcaption");
  var cur = 0, opener = null;

  function show(i) {
    cur = (i + shots.length) % shots.length;
    var b = shots[cur];
    img.src = b.dataset.full;
    img.alt = b.dataset.caption;
    cap.textContent = (cur + 1) + " / " + shots.length + " · " + b.dataset.caption;
  }
  shots.forEach(function (b, i) {
    b.addEventListener("click", function () { opener = b; show(i); dlg.showModal(); });
  });
  dlg.addEventListener("click", function (ev) {
    var act = ev.target.closest("[data-lb]");
    if (act) {
      var a = act.dataset.lb;
      if (a === "close") dlg.close();
      else show(cur + (a === "next" ? 1 : -1));
      return;
    }
    if (ev.target === dlg) dlg.close();          // click on the backdrop
  });
  dlg.addEventListener("keydown", function (ev) {
    if (ev.key === "ArrowRight") show(cur + 1);
    if (ev.key === "ArrowLeft") show(cur - 1);
  });
  dlg.addEventListener("close", function () { if (opener) opener.focus(); });
})();

// no "Save video as…" from the right-click menu
document.querySelectorAll("video").forEach(function (v) {
  v.addEventListener("contextmenu", function (ev) { ev.preventDefault(); });
});
