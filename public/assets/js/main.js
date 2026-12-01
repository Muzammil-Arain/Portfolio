/* Portfolio interactions — driven by PORTFOLIO_CONFIG */
(function () {
  "use strict";

  const cfg = window.PORTFOLIO_CONFIG;
  if (!cfg) {
    console.error("PORTFOLIO_CONFIG is missing. Load config.js before main.js.");
    return;
  }

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const ICONS = {
    linkedin:
      '<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V23h-4V8.5zM8.5 8.5h3.8v2h.1c.5-1 1.8-2.1 3.7-2.1 4 0 4.7 2.6 4.7 6V23h-4v-6.6c0-1.6 0-3.6-2.2-3.6s-2.5 1.7-2.5 3.5V23h-4V8.5z"/></svg>',
    github:
      '<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5A11.5 11.5 0 0 0 8.2 22.9c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.5-1.3-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 1.7 2.7 1.2 3.3.9.1-.7.4-1.2.7-1.5-2.6-.3-5.4-1.3-5.4-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0C17.7 3.6 18.7 3.9 18.7 3.9c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.4 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z"/></svg>',
    mail:
      '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 7 9-7"/></svg>',
    phone:
      '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.5-1.1a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2z"/></svg>',
  };

  function icon(name) {
    return ICONS[name] || "";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function whatsappUrl() {
    const phone = String(cfg.contact.whatsapp || "").replace(/[^\d]/g, "");
    const text = encodeURIComponent(cfg.whatsappPrefill || "");
    return `https://wa.me/${phone}?text=${text}`;
  }

  function socialLinks() {
    return [
      { href: cfg.contact.linkedin, label: "LinkedIn", icon: "linkedin" },
      { href: cfg.contact.github, label: "GitHub", icon: "github" },
      { href: `mailto:${cfg.contact.email}`, label: "Email", icon: "mail" },
    ].filter((l) => l.href);
  }

  function applyProfile() {
    document.title = cfg.seo?.title || `${cfg.name} | ${cfg.title}`;

    const metaDesc = $('meta[name="description"]');
    if (metaDesc && cfg.seo?.description) metaDesc.setAttribute("content", cfg.seo.description);

    $("#nav-logo").textContent = cfg.shortName || "Muzammil";
    $("#hero-name").textContent = cfg.name;
    $("#hero-headline").textContent = cfg.heroHeadline || cfg.title;
    $("#hero-description").textContent = cfg.heroDescription;
    $("#availability-text").textContent = cfg.availability;
    $("#hero-years").textContent = String(cfg.experienceYears);
    $("#hero-location").textContent = cfg.location;

    const aboutText = $("#about-text");
    const aboutParas = (cfg.aboutText || []).map((p) => `<p>${escapeHtml(p)}</p>`).join("");
    const aboutBullets = (cfg.aboutHighlights || []).length
      ? `<ul class="highlight-list">${(cfg.aboutHighlights || [])
          .map((item) => `<li>${escapeHtml(item)}</li>`)
          .join("")}</ul>`
      : "";
    aboutText.innerHTML = `${aboutParas}${aboutBullets}`;

    ["#hero-cv", "#contact-cv"].forEach((sel) => {
      const el = $(sel);
      if (el) {
        el.setAttribute("href", cfg.resumePath);
        el.setAttribute("download", "Muhammad-Muzammil-CV.pdf");
      }
    });

    const statusDot = $(".hero__status-dot");
    if (statusDot) {
      statusDot.style.background = cfg.availabilityAvailable ? "var(--success)" : "var(--warning)";
    }

    $("#footer-name").textContent = cfg.name;
    $("#footer-title").textContent = cfg.title;
    $("#copyright-year").textContent = String(new Date().getFullYear());

    const socialHtml = socialLinks()
      .map(
        (l) =>
          `<a class="icon-link" href="${escapeHtml(l.href)}" target="_blank" rel="noopener noreferrer" aria-label="${l.label}">${icon(l.icon)}</a>`
      )
      .join("");
    const heroSocial = $("#hero-social");
    const footerSocial = $("#footer-social");
    if (heroSocial) heroSocial.innerHTML = socialHtml;
    if (footerSocial) footerSocial.innerHTML = socialHtml;

    $("#contact-list").innerHTML = `
      <a class="contact-card" href="mailto:${escapeHtml(cfg.contact.email)}">
        <span class="contact-card__icon">${icon("mail")}</span>
        <span><small>Email</small><strong>${escapeHtml(cfg.contact.email)}</strong></span>
      </a>
      <a class="contact-card" href="${whatsappUrl()}" target="_blank" rel="noopener noreferrer">
        <span class="contact-card__icon">${icon("phone")}</span>
        <span><small>WhatsApp</small><strong>${escapeHtml(cfg.contact.phone)}</strong></span>
      </a>
      <a class="contact-card" href="${escapeHtml(cfg.contact.linkedin)}" target="_blank" rel="noopener noreferrer">
        <span class="contact-card__icon">${icon("linkedin")}</span>
        <span><small>LinkedIn</small><strong>View profile</strong></span>
      </a>
      <a class="contact-card" href="${escapeHtml(cfg.contact.github)}" target="_blank" rel="noopener noreferrer">
        <span class="contact-card__icon">${icon("github")}</span>
        <span><small>GitHub</small><strong>View repositories</strong></span>
      </a>
    `;

    const wa = $("#whatsapp-btn");
    if (wa) wa.href = whatsappUrl();
  }

  function renderSkills() {
    const accent = new Set([
      "React Native",
      "Firebase",
      "REST APIs",
      "Stripe",
      "TypeScript",
      "Google Maps",
      "Agora",
    ]);
    $("#skills-grid").innerHTML = (cfg.skills || [])
      .map(
        (s) => `
      <article class="skill-card reveal">
        <h3>${escapeHtml(s.category)}</h3>
        <div class="skill-card__tags">
          ${(s.items || [])
            .map((item) => {
              const cls = accent.has(item) ? "tag tag--accent" : "tag";
              return `<span class="${cls}">${escapeHtml(item)}</span>`;
            })
            .join("")}
        </div>
      </article>`
      )
      .join("");
  }

  function renderExperience() {
    $("#experience-timeline").innerHTML = (cfg.experience || [])
      .map((job) => {
        const highlights = (job.highlights || [])
          .map((h) => `<li>${escapeHtml(h)}</li>`)
          .join("");
        return `
        <article class="timeline-item reveal">
          <p class="timeline-item__dates">${escapeHtml(job.dates)}</p>
          <h3>${escapeHtml(job.title)}</h3>
          <p class="timeline-item__company">${escapeHtml(job.company)}${job.location ? ` · ${escapeHtml(job.location)}` : ""}</p>
          ${highlights ? `<ul>${highlights}</ul>` : ""}
        </article>`;
      })
      .join("");
  }

  function renderProjects() {
    const grid = $("#projects-grid");
    grid.innerHTML = (cfg.projects || [])
      .map((p) => {
        const tech = (p.technologies || [])
          .slice(0, 4)
          .map((t) => `<span class="tag tag--accent">${escapeHtml(t)}</span>`)
          .join("");
        const highlights = (p.features || [])
          .slice(0, 3)
          .map((f) => `<li>${escapeHtml(f)}</li>`)
          .join("");
        const live = p.liveUrl
          ? `<a class="btn btn--ghost" href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer">Live App</a>`
          : "";
        return `
        <article class="project-card reveal">
          <div class="project-card__media">
            <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)} screenshot" loading="lazy" width="640" height="360" />
          </div>
          <div class="project-card__body">
            <p class="project-card__category">${escapeHtml(p.categoryLabel || "Project")}</p>
            <h3>${escapeHtml(p.title)}</h3>
            <p>${escapeHtml(p.shortDescription)}</p>
            ${highlights ? `<ul class="project-card__highlights">${highlights}</ul>` : ""}
            <div class="project-card__tech">${tech}</div>
            <div class="project-card__actions">
              <button type="button" class="btn btn--primary" data-project-id="${escapeHtml(p.id)}">Details</button>
              ${live}
            </div>
          </div>
        </article>`;
      })
      .join("");
    observeReveals();
  }

  function renderAiTools() {
    const note = $("#ai-tools-note");
    const grid = $("#ai-tools-grid");
    if (note) note.textContent = cfg.aiToolsNote || "";
    if (!grid) return;
    grid.innerHTML = (cfg.aiTools || [])
      .map(
        (tool) => `
      <article class="ai-tool-card reveal">
        <h3>${escapeHtml(tool.name)}</h3>
        <p>${escapeHtml(tool.purpose)}</p>
      </article>`
      )
      .join("");
  }

  function renderProcess() {
    const grid = $("#process-grid");
    if (!grid) return;
    grid.innerHTML = (cfg.process || [])
      .map(
        (step) => `
      <article class="process-card reveal">
        <div class="process-card__step">${escapeHtml(step.step)}</div>
        <h3>${escapeHtml(step.title)}</h3>
        <p>${escapeHtml(step.description)}</p>
      </article>`
      )
      .join("");
  }

  const modal = $("#project-modal");
  const modalContent = $("#modal-content");
  let lastFocus = null;

  function openModal(projectId) {
    const project = (cfg.projects || []).find((p) => p.id === projectId);
    if (!project) return;
    lastFocus = document.activeElement;

    const features = (project.features || []).map((f) => `<li>${escapeHtml(f)}</li>`).join("");
    const tech = (project.technologies || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("");
    const live = project.liveUrl
      ? `<a class="btn btn--primary" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Open Live App</a>`
      : "";

    modalContent.innerHTML = `
      <p class="modal__category">${escapeHtml(project.categoryLabel || "Project")}</p>
      <h2 id="modal-title">${escapeHtml(project.title)}</h2>
      <div class="modal__media"><img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)} screenshot" /></div>
      <div class="modal__section"><h3>Overview</h3><p>${escapeHtml(project.overview || project.shortDescription)}</p></div>
      <div class="modal__section"><h3>Role</h3><p>${escapeHtml(project.role || "")}</p></div>
      ${features ? `<div class="modal__section"><h3>Key Features</h3><ul>${features}</ul></div>` : ""}
      <div class="modal__section"><h3>Technologies</h3><div class="skill-card__tags">${tech}</div></div>
      <div class="modal__actions">${live}<button type="button" class="btn btn--ghost" data-close-modal>Close</button></div>
    `;

    modal.hidden = false;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    $(".modal__dialog", modal).focus();
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    modal.hidden = true;
    modalContent.innerHTML = "";
    document.body.classList.remove("modal-open");
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  function bindModal() {
    document.addEventListener("click", (e) => {
      const openBtn = e.target.closest("[data-project-id]");
      if (openBtn) {
        openModal(openBtn.dataset.projectId);
        return;
      }
      if (e.target.closest("[data-close-modal]")) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
    });
  }

  function bindNavigation() {
    const menu = $("#nav-menu");
    const toggle = $("#nav-toggle");
    const close = $("#nav-close");
    const overlay = $("#nav-overlay");

    function openMenu() {
      menu.classList.add("is-open");
      overlay.classList.add("is-visible");
      overlay.hidden = false;
      document.body.classList.add("nav-open");
      toggle.setAttribute("aria-expanded", "true");
    }

    function closeMenu() {
      menu.classList.remove("is-open");
      overlay.classList.remove("is-visible");
      overlay.hidden = true;
      document.body.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", openMenu);
    close.addEventListener("click", closeMenu);
    overlay.addEventListener("click", closeMenu);
    $$(".nav__link, .nav__mobile-cta").forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("is-open")) closeMenu();
    });
  }

  function bindActiveSection() {
    const links = $$(".nav__link");
    const sections = links
      .map((l) => {
        const id = l.getAttribute("href");
        return id && id.startsWith("#") ? $(id) : null;
      })
      .filter(Boolean);
    const header = $("#header");

    function onScroll() {
      const y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 12);
      $("#back-to-top").classList.toggle("is-visible", y > 500);

      let current = sections[0];
      sections.forEach((sec) => {
        if (y >= sec.offsetTop - 120) current = sec;
      });
      links.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${current.id}`);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function bindTheme() {
    const btn = $("#theme-toggle");
    const moon = $(".theme-icon-moon", btn);
    const sun = $(".theme-icon-sun", btn);

    function syncIcons(theme) {
      const isLight = theme === "light";
      moon.hidden = !isLight;
      sun.hidden = isLight;
      btn.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
      const meta = $('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", isLight ? "#F8FAFC" : "#080D18");
    }

    syncIcons(document.documentElement.getAttribute("data-theme") || "dark");
    btn.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("portfolio-theme", next);
      } catch (e) {}
      syncIcons(next);
    });
  }

  let revealObserver;
  function observeReveals() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const els = $$(".reveal:not(.is-visible)");
    if (reduce) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );
    }
    els.forEach((el) => revealObserver.observe(el));
  }

  function bindBackToTop() {
    $("#back-to-top").addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function init() {
    applyProfile();
    renderSkills();
    renderProjects();
    renderAiTools();
    renderProcess();
    renderExperience();
    bindNavigation();
    bindActiveSection();
    bindTheme();
    bindModal();
    bindBackToTop();
    observeReveals();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
