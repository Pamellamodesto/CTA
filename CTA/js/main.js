/**
 * CTA — Costa, Teodósio & Andrade Advogados
 * Interações: render de dados centralizados, header sticky, menu mobile,
 * smooth scroll, reveal on scroll, validação de formulário.
 */
(function () {
  "use strict";

  const { OFFICE, PRACTICE_AREAS, LAWYERS, METRICS, CONTACTS } = window.CTA_DATA || {};

  /* ---------------------------------------------------------------------
   * Helpers
   * ------------------------------------------------------------------- */
  function buildWhatsappLink(number) {
    if (!number || number.startsWith("[")) return "#";
    const digits = number.replace(/\D/g, "");
    return `https://wa.me/${digits}`;
  }

  /* ---------------------------------------------------------------------
   * Render: WhatsApp links
   * ------------------------------------------------------------------- */
  function renderWhatsappLinks() {
    const link = buildWhatsappLink(CONTACTS && CONTACTS.whatsappNumber);
    ["header-whatsapp", "mobile-whatsapp", "hero-whatsapp", "whatsapp-float"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.setAttribute("href", link);
    });
  }

  /* ---------------------------------------------------------------------
   * Render: contato / footer
   * ------------------------------------------------------------------- */
  function renderContactInfo() {
    if (!CONTACTS) return;
    const map = {
      "contact-whatsapp": CONTACTS.whatsappDisplay,
      "contact-email": CONTACTS.email,
      "contact-address": CONTACTS.address,
      "footer-phone": CONTACTS.whatsappDisplay,
      "footer-email": CONTACTS.email,
      "footer-hours": CONTACTS.hours
    };
    Object.entries(map).forEach(([id, value]) => {
      const el = document.getElementById(id);
      if (el && value) el.textContent = value;
    });

    const insta = document.getElementById("footer-instagram");
    if (insta && CONTACTS.instagram) insta.setAttribute("href", CONTACTS.instagram);
    const linkedin = document.getElementById("footer-linkedin");
    if (linkedin && CONTACTS.linkedin) linkedin.setAttribute("href", CONTACTS.linkedin);

    const reg = document.getElementById("footer-registration");
    if (reg && OFFICE && OFFICE.registrationInfo) reg.textContent = OFFICE.registrationInfo;

    const year = document.getElementById("footer-year");
    if (year) year.textContent = new Date().getFullYear();
  }

  /* ---------------------------------------------------------------------
   * Render: Áreas de atuação
   * ------------------------------------------------------------------- */
  function renderPracticeAreas() {
  const grid = document.getElementById("practice-grid");
  if (!grid || !PRACTICE_AREAS) return;

  grid.innerHTML = PRACTICE_AREAS.map((area) => `
    <article class="practice-cell" role="listitem" data-reveal>

      <div class="practice-cell-default">

        <div class="practice-cell-top">
          <span class="practice-cell-number">${area.number}</span>
          <span class="practice-cell-arrow" aria-hidden="true">↗</span>
        </div>

        <h3>${area.title}</h3>

        <p>${area.description}</p>

        <div>
          <span class="practice-cell-cta">Saiba mais</span>
          <span class="practice-cell-rule"></span>
        </div>

      </div>

      <div class="practice-cell-question">

        <span class="practice-question-label">
          ESTÁ PASSANDO POR ALGO ASSIM?
        </span>

        <p class="practice-question-text">
          “${area.question}”
        </p>

        <span class="practice-question-cta">
          ENTENDA COMO PODEMOS AJUDAR ↗
        </span>

      </div>

    </article>
  `).join("");
}

  /* ---------------------------------------------------------------------
   * Render: Equipe
   * ------------------------------------------------------------------- */
  function renderTeam() {
  const grid = document.getElementById("team-grid");
  if (!grid || !LAWYERS) return;

  grid.innerHTML = LAWYERS.map((lawyer) => `
    <article class="team-card" role="listitem" data-reveal>

      <div class="team-image-wrap">
        <img
          class="team-image"
          src="${lawyer.image}"
          alt="${lawyer.name}"
          loading="lazy"
        >
        <div class="team-overlay"></div>
      </div>

      <span class="team-role">${lawyer.role}</span>
      <h3 class="team-name">${lawyer.name}</h3>
      <p class="team-specialty">${lawyer.specialty}</p>

    </article>
  `).join("");
}

  /* ---------------------------------------------------------------------
   * Render: Números
   * ------------------------------------------------------------------- */
  function renderMetrics() {
    const grid = document.getElementById("numbers-grid");
    if (!grid || !METRICS) return;

    grid.innerHTML = METRICS.map((m) => `
      <div class="metric" data-reveal>
        <span class="metric-value">${m.value}</span>
        <span class="metric-label">${m.label}</span>
      </div>
    `).join("");
  }

  /* ---------------------------------------------------------------------
   * Header sticky state
   * ------------------------------------------------------------------- */
  function initHeaderScroll() {
    const header = document.getElementById("site-header");
    if (!header) return;
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------------------------------------------------------------------
   * Mobile menu
   * ------------------------------------------------------------------- */
  function initMobileMenu() {
    const toggle = document.getElementById("menu-toggle");
    const menu = document.getElementById("mobile-menu");
    if (!toggle || !menu) return;

    function close() {
      toggle.setAttribute("aria-expanded", "false");
      menu.classList.remove("is-open");
      document.body.style.overflow = "";
    }
    function open() {
      toggle.setAttribute("aria-expanded", "true");
      menu.classList.add("is-open");
      document.body.style.overflow = "hidden";
    }

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      isOpen ? close() : open();
    });

    menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
  }

  /* ---------------------------------------------------------------------
   * Smooth scroll (fallback além do CSS scroll-behavior, ajusta offset)
   * ------------------------------------------------------------------- */
  function initSmoothScroll() {
    const header = document.getElementById("site-header");
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", (e) => {
        const id = link.getAttribute("href");
        if (!id || id === "#" || id.length < 2) return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        const headerHeight = header ? header.offsetHeight : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - headerHeight + 1;
        window.scrollTo({ top, behavior: "smooth" });
      });
    });
  }

  /* ---------------------------------------------------------------------
   * Reveal on scroll
   * ------------------------------------------------------------------- */
  function initReveal() {
    const targets = document.querySelectorAll("[data-reveal], [data-reveal-line]");
    if (!("IntersectionObserver" in window) || targets.length === 0) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    targets.forEach((el) => observer.observe(el));
  }

  function markRevealTargets() {
    // Elementos que devem entrar suavemente na viewport.
    document.querySelectorAll(
      ".section-title, .differential, .team-card, .metric, .pillar, .practice-cell"
    ).forEach((el) => el.setAttribute("data-reveal", ""));
  }

  /* ---------------------------------------------------------------------
   * Formulário de contato
   * ------------------------------------------------------------------- */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;
    const status = document.getElementById("form-status");

    const validators = {
      name: (v) => v.trim().length >= 2 || "Informe seu nome completo.",
      phone: (v) => v.trim().length >= 8 || "Informe um telefone válido.",
      email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || "Informe um e-mail válido.",
      message: (v) => v.trim().length >= 10 || "Conte um pouco mais sobre o seu caso.",
      consent: (checked) => checked === true || "É necessário concordar com a Política de Privacidade."
    };

    function setError(field, message) {
      const wrapper = document.getElementById(`field-${field}`).closest(".form-field, .form-checkbox");
      const errorEl = document.getElementById(`error-${field}`);
      if (message) {
        wrapper && wrapper.classList.add("has-error");
        if (errorEl) errorEl.textContent = message;
      } else {
        wrapper && wrapper.classList.remove("has-error");
        if (errorEl) errorEl.textContent = "";
      }
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let isValid = true;

      ["name", "phone", "email", "message"].forEach((field) => {
        const input = document.getElementById(`field-${field}`);
        const result = validators[field](input.value);
        if (result !== true) {
          setError(field, result);
          isValid = false;
        } else {
          setError(field, null);
        }
      });

      const consentInput = document.getElementById("field-consent");
      const consentResult = validators.consent(consentInput.checked);
      if (consentResult !== true) {
        setError("consent", consentResult);
        isValid = false;
      } else {
        setError("consent", null);
      }

      if (!isValid) {
        if (status) {
          status.textContent = "Verifique os campos destacados antes de enviar.";
          status.classList.remove("is-success");
        }
        return;
      }

      // [PLACEHOLDER] — integrar com backend/endpoint real de envio.
      if (status) {
        status.textContent = "Mensagem enviada. Nossa equipe entrará em contato em breve.";
        status.classList.add("is-success");
      }
      form.reset();
    });
  }

  /* ---------------------------------------------------------------------
   * Init
   * ------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    renderWhatsappLinks();
    renderContactInfo();
    renderPracticeAreas();
    renderTeam();
    renderMetrics();

    initHeaderScroll();
    initMobileMenu();
    initSmoothScroll();
    initContactForm();

    markRevealTargets();
    initReveal();
  });
})();
