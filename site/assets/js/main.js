/* ==========================================================================
   MANITARIUM — Interactions
   ========================================================================== */

/*
  Wholesale form delivery.
  - Leave web3formsKey empty: the form opens the visitor's email app with the
    request pre-filled, addressed to Manitarium's wholesale inbox.
  - Paste a free Web3Forms access key (https://web3forms.com, sign up with
    manitarium.k@gmail.com): requests are then sent directly, without leaving the page.
*/
const CONFIG = {
  web3formsKey: "",
  inboxEmail: "manitarium.k@gmail.com",
  phoneDisplay: "694 883 2530",
};

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Icons ---------- */
function renderIcons() {
  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons({ attrs: { "aria-hidden": "true" } });
  }
}

/* ---------- Header: transparent → frosted glass past 40px ---------- */
function initHeader() {
  const header = document.querySelector(".site-header");
  if (!header) return;
  let ticking = false;
  let scrolled = null;

  const update = () => {
    ticking = false;
    const next = window.scrollY > 40;
    if (next !== scrolled) {
      scrolled = next;
      header.classList.toggle("is-scrolled", next);
    }
  };

  update();
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
}

/* ---------- Mobile menu ---------- */
function initMobileMenu() {
  const menu = document.getElementById("mobile-menu");
  const openBtn = document.querySelector("[data-menu-open]");
  const closeBtn = menu ? menu.querySelector("[data-menu-close]") : null;
  if (!menu || !openBtn || !closeBtn) return;

  let lastFocus = null;

  const focusables = () =>
    Array.from(menu.querySelectorAll("a[href], button:not([disabled])")).filter(
      (el) => el.offsetParent !== null
    );

  const open = () => {
    lastFocus = document.activeElement;
    menu.classList.add("is-open");
    menu.setAttribute("aria-hidden", "false");
    openBtn.setAttribute("aria-expanded", "true");
    document.body.classList.add("menu-open");
    window.setTimeout(() => closeBtn.focus(), 50);
  };

  const close = () => {
    menu.classList.remove("is-open");
    menu.setAttribute("aria-hidden", "true");
    openBtn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  };

  openBtn.addEventListener("click", open);
  closeBtn.addEventListener("click", close);
  menu.querySelectorAll("[data-menu-link]").forEach((link) => link.addEventListener("click", close));

  document.addEventListener("keydown", (event) => {
    if (!menu.classList.contains("is-open")) return;
    if (event.key === "Escape") {
      close();
      return;
    }
    if (event.key === "Tab") {
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1024 && menu.classList.contains("is-open")) close();
  });
}

/* ---------- Scroll-reveal engine with staggered cascades ----------
   Elements that cross into view in the same frame are treated as one wave:
   they are ordered by position (top to bottom, then left to right) and each
   one waits STEP ms longer than the one before, so grids, steps and section
   heads arrive in rhythm instead of all at once. Once an element has
   settled, its delay is cleared so hover states respond instantly. */
function initReveal() {
  const items = Array.from(document.querySelectorAll("[data-reveal]"));
  if (!items.length) return;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    items.forEach((el) => {
      el.style.removeProperty("--d");
      el.classList.add("is-visible");
    });
    return;
  }

  const STEP = 100;
  const MAX_STEPS = 6;
  const SETTLE = 1500;
  /* One observer callback = one wave: the browser delivers everything that
     crossed the threshold in the same frame together. Revealing directly
     here (no extra animation-frame wait) means content can never get stuck
     hidden in a tab where frames are paused. */
  const reveal = (entries) => {
    const wave = entries
      .map((entry) => ({ el: entry.target, rect: entry.boundingClientRect }))
      .sort((a, b) => Math.round(a.rect.top - b.rect.top) || a.rect.left - b.rect.left);

    wave.forEach(({ el }, index) => {
      const delay = Math.min(index, MAX_STEPS) * STEP;
      el.style.setProperty("--d", `${delay}ms`);
      el.classList.add("is-visible");
      window.setTimeout(() => {
        el.style.removeProperty("--d");
        el.classList.add("is-settled");
      }, delay + SETTLE);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const entering = entries.filter((entry) => entry.isIntersecting);
      entering.forEach((entry) => observer.unobserve(entry.target));
      if (entering.length) reveal(entering);
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
  );

  items.forEach((el) => observer.observe(el));
}

/* ---------- Sheen on the key calls to action ---------- */
function initSheen() {
  if (prefersReducedMotion) return;
  document
    .querySelectorAll(".hero-actions .btn, .band-actions .btn, .final-copy .btn")
    .forEach((btn) => {
      if (btn.querySelector(".btn-sheen")) return;
      const sheen = document.createElement("span");
      sheen.className = "btn-sheen";
      sheen.setAttribute("aria-hidden", "true");
      btn.appendChild(sheen);
    });
}

/* ---------- Pointer spotlight on cards ---------- */
function initSpotlight() {
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!finePointer || prefersReducedMotion) return;

  const selector = ".door, .tile, .card, .why-item";
  let target = null;
  let x = 0;
  let y = 0;
  let frame = 0;

  const paint = () => {
    frame = 0;
    if (!target) return;
    const rect = target.getBoundingClientRect();
    target.style.setProperty("--mx", `${x - rect.left}px`);
    target.style.setProperty("--my", `${y - rect.top}px`);
  };

  document.addEventListener(
    "pointermove",
    (event) => {
      const card = event.target instanceof Element ? event.target.closest(selector) : null;
      target = card;
      if (!card) return;
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = window.requestAnimationFrame(paint);
    },
    { passive: true }
  );
}

/* ---------- Count-up figures ---------- */
function initCountUp() {
  const items = document.querySelectorAll("[data-count]");
  if (!items.length) return;
  if (prefersReducedMotion || !("IntersectionObserver" in window)) return;

  /* Cubic rather than expo: short ranges (2000 → 2013) visibly roll
     through their digits instead of jumping to the last one. */
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  const run = (el) => {
    const to = Number(el.dataset.count);
    const from = Number(el.dataset.countFrom || 0);
    const duration = Number(el.dataset.countDuration || 1600);
    if (!Number.isFinite(to) || !Number.isFinite(from)) return;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      el.textContent = String(Math.round(from + (to - from) * easeOutCubic(progress)));
      if (progress < 1) window.requestAnimationFrame(tick);
    };

    el.textContent = String(from);
    window.requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        run(entry.target);
      });
    },
    { threshold: 0.6 }
  );

  items.forEach((el) => observer.observe(el));
}

/* ---------- Hero video ----------
   Plays only when motion is welcome: not under reduced motion or Data
   Saver (those visitors keep the still poster and can press play). Pauses
   while the hero is off-screen to save battery, and the button lets anyone
   stop it (WCAG 2.2.2, moving content longer than 5 seconds). */
function initHeroVideo() {
  const video = document.querySelector("[data-hero-video]");
  if (!video) return;
  const toggle = document.querySelector("[data-hero-toggle]");
  const saveData = Boolean(navigator.connection && navigator.connection.saveData);
  let userPaused = prefersReducedMotion || saveData;
  let inView = true;

  const render = () => {
    if (!toggle) return;
    const paused = video.paused;
    toggle.setAttribute("aria-pressed", paused ? "true" : "false");
    toggle.setAttribute("aria-label", paused ? "Αναπαραγωγή βίντεο" : "Παύση βίντεο");
  };

  const play = () => {
    if (video.preload !== "auto") video.preload = "auto";
    const attempt = video.play();
    if (attempt && typeof attempt.catch === "function") attempt.catch(render);
  };

  video.addEventListener("play", render);
  video.addEventListener("pause", render);

  if (toggle) {
    toggle.hidden = false;
    toggle.addEventListener("click", () => {
      if (video.paused) {
        userPaused = false;
        play();
      } else {
        userPaused = true;
        video.pause();
      }
    });
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      (entries) => {
        inView = entries[0].isIntersecting;
        if (!inView) video.pause();
        else if (!userPaused) play();
      },
      { threshold: 0.15 }
    ).observe(video);
  }

  if (!userPaused) play();
  render();
}

/* ---------- Mobile bar: hidden while the hero button is on screen ---------- */
function initMobileBar() {
  const bar = document.querySelector(".mobile-bar");
  const cta = document.querySelector(".hero-actions .btn");
  if (bar && cta && "IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => bar.classList.toggle("is-hidden", e.isIntersecting)).observe(cta);
  }
}

/* ---------- Delivery zones: map ⇄ fee table ----------
   Hovering, focusing or tapping a table row lights its band on the map and
   lists that zone's areas under it; pointing at a band on the map does the
   same in reverse. The last zone chosen stays selected. */
function initZones() {
  const card = document.querySelector("[data-zone-card]");
  const table = document.querySelector("[data-zone-table]");
  if (!card || !table) return;

  const rows = Array.from(table.querySelectorAll("tbody tr[data-zone]"));
  const caption = card.querySelector("[data-zone-caption]");
  const map = card.querySelector(".zone-map");
  let active = null;

  const setActive = (zone) => {
    if (!zone || zone === active) return;
    const row = rows.find((r) => r.dataset.zone === zone);
    if (!row) return;
    active = zone;
    card.dataset.active = zone;
    rows.forEach((r) => r.classList.toggle("is-active", r === row));

    if (caption) {
      caption.replaceChildren();
      const swatch = document.createElement("span");
      swatch.className = "zone-swatch";
      swatch.dataset.zone = zone;
      swatch.setAttribute("aria-hidden", "true");
      const text = document.createElement("span");
      const strong = document.createElement("strong");
      strong.textContent = row.dataset.label || "";
      text.append(strong, document.createTextNode(` ${row.dataset.areas || ""}`));
      caption.append(swatch, text);
    }
  };

  rows.forEach((row) => {
    /* Phones hide the map, so each row lists its own areas there */
    const areas = document.createElement("small");
    areas.className = "fee-areas";
    areas.textContent = row.dataset.areas || "";
    row.cells[0].append(areas);

    const pick = () => setActive(row.dataset.zone);
    row.addEventListener("pointerenter", pick);
    row.addEventListener("focus", pick);
    row.addEventListener("click", pick);
    row.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        pick();
      }
    });
  });

  if (map) {
    const fromMap = (event) => {
      const el = event.target instanceof Element ? event.target.closest("[data-zone]") : null;
      if (el) setActive(el.dataset.zone);
    };
    map.addEventListener("pointermove", fromMap, { passive: true });
    map.addEventListener("click", fromMap);
  }

  setActive("1");
}

/* ---------- FAQ: grid-row expansion (0fr → 1fr) ----------
   <details> keeps native semantics and keyboard support. The script holds
   the element open while the row track animates closed, then lets go. */
function initAccordion() {
  document.querySelectorAll(".faq-item").forEach((item) => {
    const summary = item.querySelector("summary");
    const body = item.querySelector(".faq-body");
    if (!summary || !body) return;

    if (item.open) item.classList.add("is-open");
    let closeTimer = 0;

    const finishClose = () => {
      window.clearTimeout(closeTimer);
      if (!item.classList.contains("is-open")) item.open = false;
    };

    body.addEventListener("transitionend", (event) => {
      if (event.target === body && event.propertyName === "grid-template-rows") finishClose();
    });

    summary.addEventListener("click", (event) => {
      event.preventDefault();
      window.clearTimeout(closeTimer);

      if (item.classList.contains("is-open")) {
        item.classList.remove("is-open");
        summary.setAttribute("aria-expanded", "false");
        if (prefersReducedMotion) {
          item.open = false;
        } else {
          closeTimer = window.setTimeout(finishClose, 700);
        }
      } else {
        item.open = true;
        summary.setAttribute("aria-expanded", "true");
        if (prefersReducedMotion) {
          item.classList.add("is-open");
        } else {
          /* The answer only renders once <details> is open: let one frame
             paint it at 0fr, then expand on the next. */
          window.requestAnimationFrame(() => {
            window.requestAnimationFrame(() => {
              if (item.open) item.classList.add("is-open");
            });
          });
        }
      }
    });
  });
}

/* ---------- Wholesale form ---------- */
function initWholesaleForm() {
  const form = document.getElementById("wholesale-form");
  if (!form) return;

  const status = form.querySelector(".form-status");
  const submitBtn = form.querySelector('button[type="submit"]');

  const icons = {
    success:
      '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>',
    error:
      '<svg class="lucide" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>',
  };

  const showStatus = (type, message) => {
    status.className = `form-status is-visible is-${type}`;
    status.innerHTML = `${icons[type]}<span></span>`;
    status.querySelector("span").textContent = message;
    status.focus({ preventScroll: true });
  };

  const setError = (input, hasError) => {
    const field = input.closest(".field");
    if (!field) return;
    field.classList.toggle("has-error", hasError);
    input.setAttribute("aria-invalid", hasError ? "true" : "false");
  };

  const isValidPhone = (value) => {
    const digits = value.replace(/\D/g, "");
    return /^[+\d][\d\s\-().]*$/.test(value.trim()) && digits.length >= 10 && digits.length <= 15;
  };

  const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());

  const validators = {
    name: (v) => v.trim().length > 1,
    business: (v) => v.trim().length > 1,
    type: (v) => v.trim().length > 0,
    phone: (v) => isValidPhone(v),
    email: (v) => v.trim() === "" || isValidEmail(v),
  };

  const validateField = (input) => {
    const check = validators[input.name];
    if (!check) return true;
    const ok = check(input.value);
    setError(input, !ok);
    if (input.name === "phone") {
      const msg = document.getElementById("f-phone-err");
      if (msg) {
        msg.textContent =
          input.value.trim() === "" ? "Συμπληρώστε αυτό το πεδίο." : "Ελέγξτε τον αριθμό τηλεφώνου.";
      }
    }
    return ok;
  };

  Object.keys(validators).forEach((name) => {
    const input = form.elements[name];
    if (!input) return;
    input.addEventListener("blur", () => {
      if (input.value !== "" || input.closest(".field").classList.contains("has-error")) validateField(input);
    });
    input.addEventListener("input", () => {
      if (input.closest(".field").classList.contains("has-error")) validateField(input);
    });
    input.addEventListener("change", () => {
      if (input.closest(".field").classList.contains("has-error")) validateField(input);
    });
  });

  const collect = () => {
    const data = new FormData(form);
    return {
      name: (data.get("name") || "").toString().trim(),
      business: (data.get("business") || "").toString().trim(),
      type: (data.get("type") || "").toString().trim(),
      phone: (data.get("phone") || "").toString().trim(),
      email: (data.get("email") || "").toString().trim(),
      interests: data.getAll("interest").map(String),
      seasonAlert: data.get("season_alert") ? "Ναι" : "Όχι",
      message: (data.get("message") || "").toString().trim(),
      botcheck: Boolean(data.get("botcheck")),
    };
  };

  const toLines = (d) =>
    [
      `Ονοματεπώνυμο: ${d.name}`,
      `Επιχείρηση: ${d.business}`,
      `Τύπος: ${d.type}`,
      `Τηλέφωνο: ${d.phone}`,
      `Email: ${d.email || "—"}`,
      `Ενδιαφέρον: ${d.interests.length ? d.interests.join(", ") : "—"}`,
      `Ειδοποίηση για τη σεζόν: ${d.seasonAlert}`,
      "",
      "Μήνυμα:",
      d.message || "—",
    ].join("\n");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const fields = Object.keys(validators)
      .map((name) => form.elements[name])
      .filter(Boolean);
    const results = fields.map((input) => validateField(input));
    const firstInvalid = fields.find((_, i) => !results[i]);

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const data = collect();
    if (data.botcheck) return;

    const subject = `Αίτημα τιμοκαταλόγου: ${data.business}`;

    if (!CONFIG.web3formsKey) {
      const href = `mailto:${CONFIG.inboxEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
        toLines(data)
      )}`;
      window.location.href = href;
      showStatus(
        "success",
        `Ανοίγει το email σας με το αίτημα έτοιμο. Πατήστε αποστολή και θα σας απαντήσουμε σύντομα. Αν δεν άνοιξε, καλέστε μας στο ${CONFIG.phoneDisplay}.`
      );
      return;
    }

    submitBtn.setAttribute("aria-busy", "true");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: CONFIG.web3formsKey,
          subject,
          from_name: "Manitarium · Φόρμα επαγγελματιών",
          name: data.name,
          email: data.email || undefined,
          replyto: data.email || undefined,
          phone: data.phone,
          business: data.business,
          business_type: data.type,
          interests: data.interests.join(", ") || "—",
          season_alert: data.seasonAlert,
          message: toLines(data),
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success === false) throw new Error("Submission failed");

      form.reset();
      form.querySelectorAll(".field.has-error").forEach((f) => f.classList.remove("has-error"));
      showStatus("success", "Ευχαριστούμε! Λάβαμε το αίτημά σας και θα σας καλέσουμε σύντομα.");
    } catch (error) {
      showStatus("error", `Κάτι πήγε στραβά. Δοκιμάστε ξανά ή καλέστε μας στο ${CONFIG.phoneDisplay}.`);
    } finally {
      submitBtn.removeAttribute("aria-busy");
    }
  });
}

/* ---------- Footer year ---------- */
function initYear() {
  const year = String(new Date().getFullYear());
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = year;
  });
}

/* ---------- Boot ---------- */
renderIcons();
initHeader();
initMobileMenu();
initReveal();
initSheen();
initSpotlight();
initCountUp();
initHeroVideo();
initMobileBar();
initZones();
initAccordion();
initWholesaleForm();
initYear();

window.requestAnimationFrame(() => {
  document.documentElement.classList.add("is-loaded");
});
