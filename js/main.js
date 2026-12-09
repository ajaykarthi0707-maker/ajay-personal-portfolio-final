(function () {
  "use strict";

  document.documentElement.classList.add("js");

  const EMAIL = "ajaykarthi7848@gmail.com";
  const data = window.PORTFOLIO || (typeof PORTFOLIO !== "undefined" ? PORTFOLIO : {});
  const $ = (id) => document.getElementById(id);

  const esc = (value) =>
    String(value == null ? "" : value).replace(/[&<>"']/g, (c) => (
      { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
    ));
  const tags = (items) =>
    items && items.length ? `<ul class="tags">${items.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : "";
  const link = (url, label) =>
    url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${label}</a>` : "";
  const list = (title, items) =>
    items && items.filter(Boolean).length
      ? `<h4>${title}</h4><ul>${items.filter(Boolean).map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`
      : "";

  /* Fill a section's container, or hide the whole section and its nav link when empty. */
  function render(sectionId, containerId, items, template) {
    const section = $(sectionId);
    if (!items.length) {
      section.hidden = true;
      document.querySelectorAll(`.nav__menu a[href="#${sectionId}"]`).forEach((a) => a.remove());
      return;
    }
    $(containerId).innerHTML = items.map(template).join("");
  }

  /* ---------- Content ---------- */
  if (data.photo) {
    $("heroPhotoImg").src = data.photo;
    $("heroPhoto").hidden = false;
  }

  render("skills", "skillsGrid",
    (data.skills || []).filter((s) => s.items && s.items.length),
    (s) => `<article class="card reveal"><h3>${esc(s.category)}</h3>${tags(s.items)}</article>`);

  render("projects", "projectsGrid",
    (data.projects || []).filter((p) => p.title && p.description),
    (p) => `
      <article class="card project reveal">
        ${p.image ? `<img class="project__img" src="${esc(p.image)}" alt="Screenshot of ${esc(p.title)}" loading="lazy">` : ""}
        <div class="project__body">
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.description)}</p>
          ${tags(p.tech)}
          ${p.github || p.live ? `<div class="project__links">${link(p.github, "GitHub")}${link(p.live, "Live Demo")}</div>` : ""}
        </div>
      </article>`);

  render("certifications", "certsGrid",
    (data.certifications || []).filter((c) => c.name),
    (c) => `
      <article class="card reveal">
        ${c.image ? `<img class="cert__img" src="${esc(c.image)}" alt="${esc(c.name)} certificate" loading="lazy">` : ""}
        ${c.date ? `<p class="card__kicker">${esc(c.date)}</p>` : ""}
        <h3>${esc(c.name)}</h3>
        ${c.issuer ? `<p>${esc(c.issuer)}</p>` : ""}
        ${c.verifyUrl ? `<p>${link(c.verifyUrl, "Verify certificate")}</p>` : ""}
        ${c.qr ? `<img class="cert__qr" src="${esc(c.qr)}" alt="QR code to verify ${esc(c.name)}" loading="lazy">` : ""}
      </article>`);

  render("experience", "experienceList",
    (data.experience || []).filter((e) => e.company && e.role),
    (e) => `
      <li class="timeline__item reveal">
        ${e.duration ? `<span class="timeline__date">${esc(e.duration)}</span>` : ""}
        <h3>${esc(e.role)}</h3>
        <p class="timeline__org">${esc(e.company)}${e.domain ? ` &middot; ${esc(e.domain)}` : ""}</p>
        ${list("Responsibilities", e.responsibilities)}
        ${list("Key learnings", e.learnings)}
      </li>`);

  render("achievements", "achievementsGrid",
    (data.achievements || []).filter((a) => a.title),
    (a) => `
      <article class="card reveal">
        ${a.category ? `<p class="card__kicker">${esc(a.category)}</p>` : ""}
        <h3>${esc(a.title)}</h3>
        ${a.detail ? `<p>${esc(a.detail)}</p>` : ""}
      </article>`);

  $("year").textContent = new Date().getFullYear();

  /* ---------- Navigation ---------- */
  const nav = $("nav");
  const toggle = $("navToggle");
  const menu = $("navMenu");

  function setMenu(open) {
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  toggle.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const navLinks = [...menu.querySelectorAll("a")];
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((a) =>
          a.classList.toggle("is-active", a.getAttribute("href") === `#${entry.target.id}`));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]:not([hidden])").forEach((s) => spy.observe(s));

    const reveal = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Contact form ---------- */
  const form = $("contactForm");
  const status = $("formStatus");
  const submit = $("formSubmit");

  function setStatus(message, type) {
    status.textContent = message;
    status.className = "form__status" + (type ? ` is-${type}` : "");
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fields = [form.elements.name, form.elements.email, form.elements.message];
    let firstInvalid = null;
    fields.forEach((field) => {
      const ok = field.value.trim() !== "" && field.checkValidity();
      field.classList.toggle("is-invalid", !ok);
      field.setAttribute("aria-invalid", String(!ok));
      if (!ok && !firstInvalid) firstInvalid = field;
    });
    if (firstInvalid) {
      setStatus("Please fill in your name, a valid email and a message.", "error");
      firstInvalid.focus();
      return;
    }
    if (form.elements.botcheck.checked) return;

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();

    // Without a Web3Forms key, hand the message to the visitor's email app.
    if (!data.web3formsKey) {
      const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
      const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
      window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
      setStatus("Your email app should open with the message ready to send.", "success");
      return;
    }

    submit.disabled = true;
    setStatus("Sending...");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: data.web3formsKey,
          subject: `Portfolio enquiry from ${name}`,
          name, email, message
        })
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || "Request failed");
      form.reset();
      setStatus("Thank you. Your message has been sent.", "success");
    } catch (err) {
      setStatus(`The message could not be sent. Please email ${EMAIL} directly.`, "error");
    } finally {
      submit.disabled = false;
    }
  });
})();
