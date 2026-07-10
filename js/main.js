/* =========================================================================
   KOMMERCIAL ENGINES — site behaviour
   No build step, no framework: plain DOM APIs so any page can include this
   file directly. Every feature below checks that its elements exist first,
   so it's safe to load on pages that don't have a given component.
   ========================================================================= */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", init);

  function init() {
    setYear();
    initHeaderScroll();
    initMobileNav();
    wireWhatsAppLinks();
    initFaqAccordion();
    initScrollReveal();
    initBackToTop();
    initProductGrids();
    initFilters();
    initContactForm();
  }

  /* ---------- footer year ---------- */
  function setYear() {
    document.querySelectorAll("[data-year]").forEach((el) => {
      el.textContent = new Date().getFullYear();
    });
  }

  /* ---------- sticky header shadow ---------- */
  function initHeaderScroll() {
    const header = document.querySelector(".ke-header");
    if (!header) return;
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- mobile nav ---------- */
  function initMobileNav() {
    const burger = document.querySelector(".ke-burger");
    const panel = document.querySelector(".ke-mobile-panel");
    const closeBtn = document.querySelector(".ke-mobile-panel__close");
    if (!burger || !panel) return;

    const open = () => {
      panel.classList.add("is-open");
      panel.setAttribute("aria-hidden", "false");
      burger.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    };
    const close = () => {
      panel.classList.remove("is-open");
      panel.setAttribute("aria-hidden", "true");
      burger.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    };

    burger.addEventListener("click", open);
    if (closeBtn) closeBtn.addEventListener("click", close);
    panel.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
  }

  /* ---------- whatsapp link builder ----------
     Any element with [data-wa-msg] gets its href built from the shared
     phone number + a custom message, so the number only lives in one place
     (products-data.js). Elements with plain [data-wa] get the default text. */
  function wireWhatsAppLinks() {
    const defaultMsg =
      "Hi Kommercial Engines, I'd like to enquire about a replacement engine.";
    document.querySelectorAll("[data-wa]").forEach((el) => {
      const msg = el.getAttribute("data-wa-msg") || defaultMsg;
      if (typeof keWaLink === "function") {
        el.setAttribute("href", keWaLink(msg));
      }
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    });
  }

  /* ---------- FAQ accordion ---------- */
  function initFaqAccordion() {
    document.querySelectorAll(".faq-item").forEach((item) => {
      const btn = item.querySelector(".faq-item__q");
      const panel = item.querySelector(".faq-item__a");
      if (!btn || !panel) return;
      btn.addEventListener("click", () => {
        const isOpen = item.classList.contains("is-open");
        // close siblings within the same list for a tidy single-open accordion
        const list = item.closest(".faq-list");
        if (list) {
          list.querySelectorAll(".faq-item.is-open").forEach((openItem) => {
            if (openItem !== item) {
              openItem.classList.remove("is-open");
              openItem.querySelector(".faq-item__a").style.maxHeight = null;
              openItem.querySelector(".faq-item__q").setAttribute("aria-expanded", "false");
            }
          });
        }
        item.classList.toggle("is-open", !isOpen);
        btn.setAttribute("aria-expanded", String(!isOpen));
        panel.style.maxHeight = !isOpen ? panel.scrollHeight + "px" : null;
      });
    });
  }

  /* ---------- scroll reveal ---------- */
  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach((el) => io.observe(el));
  }

  /* ---------- back to top ---------- */
  function initBackToTop() {
    const btn = document.querySelector(".to-top");
    if (!btn) return;
    window.addEventListener(
      "scroll",
      () => btn.classList.toggle("is-visible", window.scrollY > 700),
      { passive: true }
    );
    btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  /* ---------- product icon (shared line-art used on every card) ---------- */
  function engineIconSVG() {
    return `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="10" y="26" width="34" height="20" rx="2" stroke="currentColor" stroke-width="2"/>
      <rect x="14" y="18" width="18" height="8" rx="1.5" stroke="currentColor" stroke-width="2"/>
      <rect x="34" y="30" width="8" height="4" stroke="currentColor" stroke-width="2"/>
      <rect x="34" y="38" width="8" height="4" stroke="currentColor" stroke-width="2"/>
      <circle cx="46" cy="40" r="6" stroke="currentColor" stroke-width="2"/>
      <path d="M52 40h6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <circle cx="18" cy="46" r="4" stroke="currentColor" stroke-width="2"/>
      <path d="M18 50v4M10 34h4M10 40h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    </svg>`;
  }

  /* ---------- product card markup ---------- */
  function productCard(p) {
    const fuelLabel = p.fuel === "diesel" ? "Diesel" : "Petrol";
    return `
    <article class="p-card reveal" data-make="${p.make}" data-fuel="${p.fuel}" data-transmission="${p.transmission}" data-name="${p.name.toLowerCase()}">
      <div class="p-card__media">
        <span class="p-card__fuel p-card__fuel--${p.fuel}">${fuelLabel}</span>
        <span class="p-card__make">${p.make}</span>
        ${engineIconSVG()}
      </div>
      <div class="p-card__body">
        <h3 class="p-card__name">${p.name}</h3>
        <p class="p-card__specs"><span>${p.code}</span> · ${fuelLabel} · ${p.transmission} · ${p.mileage}</p>
        <div class="p-card__foot">
          <div class="p-card__price">${keFormatGHS(p.price)}<small>Cash price, Takoradi</small></div>
          <a class="p-card__cta" data-wa data-wa-msg="${keEnquiryMessage(p)}" href="#" aria-label="Enquire about ${p.name} on WhatsApp">
            <svg viewBox="0 0 24 24" fill="none"><path d="M5 19l1.6-4.8A7.9 7.9 0 1 1 12 20a7.9 7.9 0 0 1-3.9-1L5 19z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 9c0 3.5 2.5 6 6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
          </a>
        </div>
      </div>
    </article>`;
  }

  function initProductGrids() {
    const featured = document.getElementById("featured-products");
    if (featured && typeof KE_PRODUCTS !== "undefined") {
      const list = KE_PRODUCTS.filter((p) => p.popular);
      featured.innerHTML = list.map(productCard).join("");
      wireWhatsAppLinks();
      initScrollReveal();
    }

  }

  function renderCatalog(list) {
    const catalog = document.getElementById("catalog-grid");
    const empty = document.getElementById("catalog-empty");
    const count = document.getElementById("catalog-count");
    if (!catalog) return;
    catalog.innerHTML = list.map(productCard).join("");
    if (empty) empty.classList.toggle("is-visible", list.length === 0);
    if (count) count.textContent = `${list.length} engine${list.length === 1 ? "" : "s"} in stock`;
    wireWhatsAppLinks();
    initScrollReveal();
  }

  /* ---------- catalog filters (products.html) ---------- */
  function initFilters() {
    const catalog = document.getElementById("catalog-grid");
    if (!catalog || typeof KE_PRODUCTS === "undefined") return;

    const chipRow = document.getElementById("make-chips");
    const fuelSelect = document.getElementById("filter-fuel");
    const transSelect = document.getElementById("filter-transmission");
    const searchInput = document.getElementById("filter-search");

    const params = new URLSearchParams(window.location.search);
    const state = {
      make: params.get("make") || "all",
      fuel: params.get("fuel") || "all",
      transmission: params.get("transmission") || "all",
      search: "",
    };

    if (chipRow) {
      const makes = ["all", ...KE_MAKES];
      chipRow.innerHTML = makes
        .map(
          (m) =>
            `<button type="button" class="chip${m === state.make ? " is-active" : ""}" data-make="${m}">${
              m === "all" ? "All makes" : m
            }</button>`
        )
        .join("");
      chipRow.addEventListener("click", (e) => {
        const btn = e.target.closest(".chip");
        if (!btn) return;
        chipRow.querySelectorAll(".chip").forEach((c) => c.classList.remove("is-active"));
        btn.classList.add("is-active");
        state.make = btn.getAttribute("data-make");
        applyFilters();
      });
    }

    if (fuelSelect) {
      fuelSelect.value = state.fuel;
      fuelSelect.addEventListener("change", () => { state.fuel = fuelSelect.value; applyFilters(); });
    }
    if (transSelect) {
      transSelect.value = state.transmission;
      transSelect.addEventListener("change", () => { state.transmission = transSelect.value; applyFilters(); });
    }
    if (searchInput) searchInput.addEventListener("input", () => { state.search = searchInput.value.trim().toLowerCase(); applyFilters(); });

    applyFilters();

    function applyFilters() {
      const filtered = KE_PRODUCTS.filter((p) => {
        if (state.make !== "all" && p.make !== state.make) return false;
        if (state.fuel !== "all" && p.fuel !== state.fuel) return false;
        if (state.transmission !== "all" && p.transmission !== state.transmission) return false;
        if (state.search && !p.name.toLowerCase().includes(state.search)) return false;
        return true;
      });
      renderCatalog(filtered);
    }
  }

  /* ---------- contact form ---------- */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;
    const successBox = document.getElementById("form-success");
    const submitBtn = form.querySelector('button[type="submit"]');

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.dataset.label = submitBtn.textContent;
        submitBtn.textContent = "Sending...";
      }

      try {
        const endpoint = form.getAttribute("action");
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error("Request failed");
        form.reset();
        if (successBox) {
          successBox.classList.add("is-visible");
          successBox.textContent =
            "Message sent — thanks! We'll reply within one business day. For a faster response, use WhatsApp above.";
        }
      } catch (err) {
        if (successBox) {
          successBox.classList.add("is-visible");
          successBox.innerHTML =
            'We could not send that automatically. Please reach us directly on <a href="' +
            (typeof keWaLink === "function" ? keWaLink("Hi Kommercial Engines, I tried the contact form on your site: ") : "#") +
            '" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline;">WhatsApp</a>.';
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = submitBtn.dataset.label || "Send message";
        }
      }
    });
  }
})();
