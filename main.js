/*!
 * TiTö lounge bar — main.js
 * Script clásico (sin módulos). Cada función de inicio va envuelta en safe()
 * para que un fallo aislado no tumbe el resto de la web.
 */
(function () {
  "use strict";

  function safe(fn, name) {
    try {
      fn();
    } catch (err) {
      if (window.console && console.warn) {
        console.warn("[TiTö] fallo en " + (name || "init") + ":", err);
      }
    }
  }

  function ready(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else {
      fn();
    }
  }

  var FINE_POINTER = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ===================== Splash ===================== */
  function initSplash() {
    var splash = document.getElementById("splash");
    if (!splash) return;
    var hidden = false;
    function hide() {
      if (hidden) return;
      hidden = true;
      splash.classList.add("splash--done");
    }
    window.addEventListener("load", function () {
      setTimeout(hide, 550);
    });
    // Red de seguridad JS independiente del evento load.
    setTimeout(hide, 2600);
  }

  /* ===================== Cursor personalizado ===================== */
  function initCursor() {
    if (!FINE_POINTER) return;
    var ring = document.getElementById("cursor-ring");
    var label = document.getElementById("cursor-label");
    if (!ring) return;

    var mx = -100, my = -100, rx = -100, ry = -100;
    document.addEventListener("mousemove", function (e) {
      mx = e.clientX;
      my = e.clientY;
    });

    function loop() {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = "translate3d(" + rx + "px," + ry + "px,0)";
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);

    document.addEventListener("mouseover", function (e) {
      var target = e.target.closest ? e.target.closest("[data-cursor]") : null;
      if (!target) return;
      ring.classList.add("is-active");
      if (label) label.textContent = target.getAttribute("data-cursor") || "";
    });
    document.addEventListener("mouseout", function (e) {
      var target = e.target.closest ? e.target.closest("[data-cursor]") : null;
      if (!target) return;
      var related = e.relatedTarget;
      if (related && target.contains(related)) return;
      ring.classList.remove("is-active");
      if (label) label.textContent = "";
    });
  }

  /* ===================== Nav ===================== */
  function initNav() {
    var nav = document.getElementById("site-nav");
    var burger = document.getElementById("nav-burger");
    var links = document.getElementById("site-nav-links");
    if (!nav) return;

    function onScroll() {
      if (window.scrollY > 30) nav.classList.add("is-scrolled");
      else nav.classList.remove("is-scrolled");
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (burger && links) {
      burger.addEventListener("click", function () {
        var open = links.classList.toggle("is-open");
        burger.setAttribute("aria-expanded", open ? "true" : "false");
        document.body.style.overflow = open ? "hidden" : "";
      });
      links.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () {
          links.classList.remove("is-open");
          burger.setAttribute("aria-expanded", "false");
          document.body.style.overflow = "";
        });
      });
    }
  }

  /* ===================== Reveals (GSAP + fallback) ===================== */
  function initReveals() {
    var els = Array.prototype.slice.call(document.querySelectorAll(".reveal[data-split]"));
    if (!els.length) return;

    var hasGsap = !!window.gsap;
    var revealed = typeof WeakSet !== "undefined" ? new WeakSet() : null;

    function markSeen(el) {
      if (revealed) {
        if (revealed.has(el)) return false;
        revealed.add(el);
      }
      return true;
    }

    function revealEl(el) {
      if (!markSeen(el)) return;
      el.classList.remove("reveal--armed");
      if (hasGsap) {
        gsap.fromTo(el, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" });
      } else {
        el.classList.add("reveal--in");
      }
    }

    els.forEach(function (el) {
      el.classList.add("reveal--armed");
    });

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              revealEl(entry.target);
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.05 }
      );
      els.forEach(function (el) {
        io.observe(el);
      });
    } else {
      els.forEach(revealEl);
    }

    // Red de seguridad: a los 6s, todo visible pase lo que pase.
    setTimeout(function () {
      els.forEach(function (el) {
        el.classList.remove("reveal--armed");
        el.style.opacity = "1";
        el.style.transform = "none";
      });
    }, 6000);
  }

  /* ===================== Datos del manifest (enriquecimiento) ===================== */
  function applyManifest() {
    var data = window.__TITO__;
    if (!data) return;

    // Enlaces de WhatsApp — número centralizado en manifest.js
    if (data.brand && data.brand.whatsappNumber) {
      document.querySelectorAll("[data-wa-link]").forEach(function (a) {
        var msg = a.getAttribute("data-wa-message") || "";
        var url = "https://wa.me/" + data.brand.whatsappNumber;
        if (msg) url += "?text=" + encodeURIComponent(msg);
        a.setAttribute("href", url);
      });
    }

    // Cócteles: texto editable desde manifest.js sin tocar el HTML.
    if (Array.isArray(data.cocktails)) {
      data.cocktails.forEach(function (c) {
        var card = document.querySelector('.cocktail-card[data-cocktail-id="' + c.id + '"]');
        if (!card) return;
        card.style.setProperty("--card-accent", c.accent || "");
        var series = card.querySelector(".cocktail-series");
        var name = card.querySelector(".cocktail-name");
        var subtitle = card.querySelector(".cocktail-subtitle");
        var desc = card.querySelector(".cocktail-desc");
        var ingList = card.querySelector(".cocktail-ingredients");
        if (series) series.textContent = c.series;
        if (name) name.textContent = c.name;
        if (subtitle) subtitle.textContent = c.subtitle + (c.glassLabel ? " · " + c.glassLabel.toLowerCase() : "");
        if (desc) desc.textContent = c.description;
        if (ingList && Array.isArray(c.ingredients)) {
          ingList.innerHTML = "";
          c.ingredients.forEach(function (ing) {
            var li = document.createElement("li");
            li.textContent = ing;
            ingList.appendChild(li);
          });
        }
      });
    }

    // Sesiones de música
    if (Array.isArray(data.sessions)) {
      data.sessions.forEach(function (s) {
        var row = document.querySelector('.musica-row[data-day="' + s.day + '"]');
        if (!row) return;
        if (s.accent) row.style.setProperty("--row-accent", s.accent);
        var genre = row.querySelector(".musica-genre");
        var note = row.querySelector(".musica-note");
        if (genre) genre.textContent = s.genre;
        if (note) note.textContent = s.note;
      });
    }
  }

  /* ===================== Carrusel horizontal de cócteles ===================== */
  function initCocktailCarousel() {
    var viewport = document.getElementById("cocteles-viewport");
    var track = document.getElementById("cocteles-track");
    var section = document.getElementById("cocteles");
    if (!viewport || !track || !section) return;

    var cards = Array.prototype.slice.call(track.querySelectorAll(".cocktail-card"));
    var progressEl = document.getElementById("cocktail-progress-current");
    var current = 0;

    function setActive(index) {
      if (index === current) return;
      current = index;
      if (progressEl) progressEl.textContent = String(index + 1).padStart(2, "0");
    }

    function armGlassDraw(card) {
      if (card.dataset.drawn === "1") return;
      card.dataset.drawn = "1";
      var accent = card.getAttribute("data-accent");
      var svg = card.querySelector(".cocktail-glass-svg");
      if (svg && accent) svg.style.color = accent;
      var outline = card.querySelector(".glass-outline");
      var liquid = card.querySelector(".glass-liquid");
      if (outline && outline.getTotalLength) {
        var len = outline.getTotalLength();
        outline.style.transition = "none";
        outline.style.strokeDasharray = String(len);
        outline.style.strokeDashoffset = String(len);
        if (liquid) {
          liquid.style.transition = "none";
          liquid.style.opacity = "0";
          liquid.style.transform = "scaleY(.2)";
        }
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            outline.style.transition = "stroke-dashoffset 1.3s cubic-bezier(.2,.7,.2,1)";
            outline.style.strokeDashoffset = "0";
            if (liquid) {
              liquid.style.transition = "opacity .9s ease .3s, transform 1s ease .3s";
              liquid.style.opacity = "1";
              liquid.style.transform = "none";
            }
          });
        });
      }
    }

    if ("IntersectionObserver" in window) {
      var cardIO = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              armGlassDraw(entry.target);
              if (entry.intersectionRatio > 0.45) {
                setActive(cards.indexOf(entry.target));
              }
            }
          });
        },
        { threshold: [0, 0.05, 0.45, 0.75], root: null }
      );
      cards.forEach(function (c) {
        cardIO.observe(c);
      });
    } else {
      cards.forEach(armGlassDraw);
    }

    // Red de seguridad: si en 6s alguna copa no se ha dibujado, mostrarla completa.
    setTimeout(function () {
      cards.forEach(function (card) {
        if (card.dataset.drawn === "1") return;
        card.dataset.drawn = "1";
        var outline = card.querySelector(".glass-outline");
        var liquid = card.querySelector(".glass-liquid");
        if (outline) { outline.style.transition = "none"; outline.style.strokeDashoffset = "0"; }
        if (liquid) { liquid.style.transition = "none"; liquid.style.opacity = "1"; liquid.style.transform = "none"; }
      });
    }, 6000);

    var canPin = FINE_POINTER && window.gsap && window.ScrollTrigger && window.innerWidth > 900;

    if (canPin) {
      gsap.registerPlugin(ScrollTrigger);
      var getScrollAmount = function () {
        return Math.max(0, track.scrollWidth - viewport.clientWidth);
      };
      gsap.to(track, {
        x: function () { return -getScrollAmount(); },
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: function () { return "+=" + (getScrollAmount() + window.innerHeight * 0.6); },
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true
        }
      });
      window.addEventListener("load", function () {
        setTimeout(function () { ScrollTrigger.refresh(); }, 300);
      });
    } else {
      // Móvil / sin GSAP: scroll horizontal nativo (CSS ya lo habilita).
      viewport.style.scrollSnapType = "x proximity";
      viewport.addEventListener(
        "scroll",
        function () {
          var ratio = viewport.scrollLeft / Math.max(1, viewport.scrollWidth - viewport.clientWidth);
          setActive(Math.min(cards.length - 1, Math.round(ratio * (cards.length - 1))));
        },
        { passive: true }
      );
    }
  }

  /* ===================== Tilt suave en tarjeta de eventos ===================== */
  function initEventsTilt() {
    if (!FINE_POINTER) return;
    var card = document.getElementById("eventos-card");
    if (!card) return;
    card.style.perspective = "1200px";
    card.addEventListener("mousemove", function (e) {
      var rect = card.getBoundingClientRect();
      var px = (e.clientX - rect.left) / rect.width - 0.5;
      var py = (e.clientY - rect.top) / rect.height - 0.5;
      var rotY = px * 6;
      var rotX = py * -6;
      card.style.transform = "rotateX(" + rotX + "deg) rotateY(" + rotY + "deg)";
    });
    card.addEventListener("mouseleave", function () {
      card.style.transform = "rotateX(0deg) rotateY(0deg)";
    });
  }

  /* ===================== Formulario de reserva -> WhatsApp ===================== */
  function initReservationForm() {
    var form = document.getElementById("reserva-form");
    if (!form) return;
    var waNumber = (window.__TITO__ && window.__TITO__.brand && window.__TITO__.brand.whatsappNumber) || "34965749506";

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (form.checkValidity && !form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var nombre = form.nombre.value.trim();
      var telefono = form.telefono.value.trim();
      var dia = form.dia.value;
      var personas = form.personas.value;
      var nota = form.nota.value.trim();

      var lines = [
        "Hola, quiero reservar mesa en TiTö:",
        "Nombre: " + nombre,
        "Teléfono: " + telefono,
        "Día: " + dia,
        "Personas: " + personas
      ];
      if (nota) lines.push("Nota: " + nota);

      var url = "https://wa.me/" + waNumber + "?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");
    });
  }

  /* ===================== Arranque ===================== */
  ready(function () {
    safe(initSplash, "splash");
    safe(applyManifest, "applyManifest");
    safe(initCursor, "cursor");
    safe(initNav, "nav");
    safe(initReveals, "reveals");
    safe(initCocktailCarousel, "cocktailCarousel");
    safe(initEventsTilt, "eventsTilt");
    safe(initReservationForm, "reservationForm");
  });
})();
