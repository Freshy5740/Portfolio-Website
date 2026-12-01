/* Renders the portfolio from js/data.js. You shouldn't need to edit this file to add content. */
(() => {
  "use strict";

  const D = window.PORTFOLIO;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Text still starting with "TODO" gets a dashed gold outline so unfinished spots are easy to find.
  const txt = (s) => (/^\s*TODO/i.test(s || "") ? `<span class="todo">${esc(s)}</span>` : esc(s));
  const chips = (items, cls = "chip") => (items || []).filter(Boolean).map((x) => `<span class="${cls}">${txt(x)}</span>`).join("");
  const bullets = (items) => (items && items.length ? `<ul class="ticks-list">${items.map((i) => `<li>${txt(i)}</li>`).join("")}</ul>` : "");
  const extLink = (url, label, cls) => `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}</a>`;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const TYPE_LABELS = { engineering: "Engineering", work: "Work", leadership: "Leadership", volunteer: "Volunteer", activities: "Activities", athletics: "Athletics" };
  const CLASS_NAMES = ["First-Year", "Sophomore", "Junior", "Senior"];
  const STATUS = {
    "in-progress": ["In progress", "pill-progress"],
    completed: ["Completed", "pill-done"],
    planned: ["Planned", "pill-planned"],
  };

  // Placeholder for projects with no image yet: an isometric block with a through-hole.
  const WIREFRAME = `
    <svg viewBox="0 0 200 175" fill="none" stroke-linejoin="round" aria-hidden="true">
      <g stroke="#5b8cff" stroke-width="1.6">
        <path d="M100 20 170 58 170 118 100 156 30 118 30 58Z"/>
        <path d="M30 58 100 96 170 58M100 96v60"/>
      </g>
      <path d="M100 20v60M100 80 30 118M100 80l70 38" stroke="#5b8cff" stroke-width="1.2" stroke-dasharray="4 5" opacity=".45"/>
      <ellipse cx="100" cy="58" rx="24" ry="13" stroke="#ffb81c" stroke-width="1.8"/>
    </svg>`;

  // Placeholder for software projects.
  const CODE_ICON = `
    <svg viewBox="0 0 200 140" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M72 40 37 70l35 30M128 40l35 30-35 30" stroke="#5b8cff" stroke-width="5"/>
      <path d="M111 30 89 110" stroke="#ffb81c" stroke-width="5"/>
    </svg>`;

  /* ---------- where am I in the degree? ---------- */
  function journeyStatus() {
    const start = new Date(D.journey.start);
    const end = new Date(D.journey.end);
    const now = new Date();
    if (now < start) return { done: 0, now: -1, label: "Incoming student" };
    if (now > end) return { done: 8, now: -1, label: "Graduated" };

    const month = now.getMonth(); // 0 = Jan. Fall = Aug–Dec, Spring = Jan–May, Summer = Jun–Jul.
    const sem = Math.min(8, Math.max(1, (now.getFullYear() - start.getFullYear()) * 2 + (month >= 7 ? 1 : 0)));
    const year = CLASS_NAMES[Math.ceil(sem / 2) - 1];
    if (month === 5 || month === 6) return { done: sem, now: -1, label: `Summer after ${year} year` };
    return { done: sem - 1, now: sem - 1, label: `${year} · Semester ${sem} of 8` };
  }

  /* ---------- hero ---------- */
  function renderHero() {
    const p = D.profile;
    const j = journeyStatus();
    const links = (p.links || []).filter((l) => l.url);
    const segs = Array.from({ length: 8 }, (_, i) => `<span class="sem ${i < j.done ? "done" : i === j.now ? "now" : ""}"></span>`).join("");

    document.title = `${p.name} · Engineering Portfolio`;
    $("#logo").textContent = p.name.split(/\s+/).map((w) => w[0]).join("").toUpperCase() + "_";

    $("#top").innerHTML = `
      <p class="eyebrow">${esc(p.college)} <span class="dim">@</span> ${esc(p.school)}</p>
      <h1 class="neon-name">${esc(p.name)}</h1>
      <p class="headline">${esc(p.headline)} <span class="sep">//</span> ${txt(p.focus)}</p>
      <p class="tagline">${txt(p.tagline)}</p>
      <p class="print-contact">${[p.email, p.location, ...links.map((l) => l.url)].map(esc).join("  ·  ")}</p>

      <div class="progress" aria-label="Degree progress">
        <div class="progress-top"><span><strong>${esc(j.label)}</strong></span><span>Class of ${esc(p.gradDate)}</span></div>
        <div class="semesters">${segs}</div>
        <div class="sem-labels"><span>Year 1</span><span>Year 2</span><span>Year 3</span><span>Year 4</span></div>
      </div>

      <div class="cta">
        <a class="btn btn-gold" href="mailto:${esc(p.email)}">Email me</a>
        ${p.resumePdf ? `<a class="btn" href="${esc(p.resumePdf)}" download>Download resume</a>` : ""}
        <button class="btn print-btn" type="button">Print / save as resume</button>
        ${links.map((l) => extLink(l.url, l.label, "btn btn-ghost")).join("")}
      </div>`;
  }

  /* ---------- about ---------- */
  function renderAbout() {
    $("#about-body").innerHTML = `
      <div class="about-grid">
        <div class="about-text">${D.about.map((para) => `<p>${txt(para)}</p>`).join("")}</div>
        <div class="card edu-card">
          <div class="subhead">Education</div>
          ${D.education.map((e, i) => `
            <div class="edu">
              <div class="school">${txt(e.school)}</div>
              <div class="edu-line">${txt(e.detail)}</div>
              ${e.when || (i === 0 && D.profile.gpa) ? `<div class="meta">${[e.when, i === 0 && D.profile.gpa ? `GPA ${D.profile.gpa}` : ""].filter(Boolean).map(esc).join(" · ")}</div>` : ""}
            </div>`).join("")}
        </div>
      </div>
      <div class="timeline-wrap">
          <div class="subhead">Milestones</div>
          <ol class="timeline">
            ${D.journey.milestones.map((m) => `
              <li>
                <div class="when">${txt(m.when)}</div>
                <div class="what">${txt(m.title)}</div>
                ${m.detail ? `<div class="detail">${txt(m.detail)}</div>` : ""}
              </li>`).join("")}
          </ol>
      </div>`;
  }

  /* ---------- projects & CAD ---------- */
  function renderProjects() {
    $("#cad-grid").innerHTML = D.projects.map((p, i) => {
      const imgs = p.images || [];
      const first = imgs[0];
      const stage = first
        ? `<img class="zoomable" src="${esc(first.src)}" alt="${esc(first.caption || p.title)}" loading="lazy">`
        : p.placeholder === "code" ? CODE_ICON : WIREFRAME;
      const thumbs = imgs.length > 1
        ? `<div class="thumbs">${imgs.map((im, k) => `
            <button class="thumb" type="button" data-src="${esc(im.src)}" data-caption="${esc(im.caption || "")}" aria-pressed="${k === 0}" aria-label="Show image ${k + 1}">
              <img src="${esc(im.src)}" alt="" loading="lazy">
            </button>`).join("")}</div>`
        : "";
      const phases = p.phases && p.phases.length
        ? `<ol class="phases">${p.phases.map((ph) => `<li><span class="ph-label">${esc(ph.label)}</span><span class="ph-text">${txt(ph.text)}</span></li>`).join("")}</ol>`
        : "";
      const links = (p.links || []).filter((l) => l.url);
      return `
      <article class="card cad-card">
        <div class="cad-media${first ? " has-img" : ""}"${p.mediaBg ? ` style="background:${esc(p.mediaBg)}"` : ""}>
          <div class="cad-stage">${stage}</div>
          ${p.tool ? `<span class="tool-badge">${txt(p.tool)}</span>` : ""}
          ${p.model || p.embed ? `<button class="btn btn-sm view-3d" type="button" data-i="${i}">Rotate in 3D</button>` : ""}
        </div>
        ${thumbs}
        ${first ? `<div class="caption">${txt(first.caption)}</div>` : ""}
        <div class="card-body">
          <div class="meta">${esc(p.when)}${p.context ? ` · ${txt(p.context)}` : ""}</div>
          <h3>${txt(p.title)}</h3>
          <p>${txt(p.summary)}</p>
          ${p.role || phases || (p.details && p.details.length) ? `
          <details class="more">
            <summary>My role, process &amp; results</summary>
            <div class="more-body">
              ${p.role ? `<p class="role"><span class="role-label">My role</span>${txt(p.role)}</p>` : ""}
              ${phases}
              ${bullets(p.details)}
            </div>
          </details>` : ""}
          <div class="chips">${chips(p.tags)}</div>
          ${links.length ? `<div class="proj-links">${links.map((l) => extLink(l.url, `${l.label} →`, "link")).join("")}</div>` : ""}
        </div>
      </article>`;
    }).join("");

    $("#cad-grid").addEventListener("click", (e) => {
      const card = e.target.closest(".cad-card");
      const viewBtn = e.target.closest(".view-3d");
      const thumb = e.target.closest(".thumb");
      const zoom = e.target.closest(".zoomable");

      if (viewBtn) {
        const p = D.projects[viewBtn.dataset.i];
        const stage = $(".cad-stage", card);
        viewBtn.remove();
        if (p.model) mountStl(stage, p.model);
        else stage.innerHTML = `<iframe src="${esc(p.embed)}" title="${esc(p.title)} 3D view" allow="autoplay; fullscreen; xr-spatial-tracking" allowfullscreen></iframe>`;
      } else if (thumb) {
        const img = $(".cad-stage img", card);
        img.src = thumb.dataset.src;
        img.alt = thumb.dataset.caption;
        $(".caption", card).innerHTML = txt(thumb.dataset.caption);
        $$(".thumb", card).forEach((t) => t.setAttribute("aria-pressed", t === thumb));
      } else if (zoom) {
        openLightbox(zoom.src, zoom.alt);
      }
    });
  }

  function openLightbox(src, alt) {
    let dlg = $("#lightbox");
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.id = "lightbox";
      dlg.innerHTML = `<button class="btn btn-sm lb-close" type="button">Close ✕</button><img alt="">`;
      dlg.addEventListener("click", () => dlg.close()); // click anywhere to close; Esc works natively
      document.body.appendChild(dlg);
    }
    const img = $("img", dlg);
    img.src = src;
    img.alt = alt;
    dlg.showModal();
  }

  // three.js is only downloaded the first time someone opens a 3D view.
  let threeReady;
  function loadThree() {
    const base = "https://cdn.jsdelivr.net/npm/three@0.128.0/";
    const add = (src) => new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = base + src;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
    threeReady ||= add("build/three.min.js").then(() =>
      Promise.all([add("examples/js/loaders/STLLoader.js"), add("examples/js/controls/OrbitControls.js")]));
    return threeReady;
  }

  async function mountStl(stage, url) {
    stage.innerHTML = `<div class="viewer-msg">Loading model…</div>`;
    try {
      await loadThree();
      const THREE = window.THREE;
      const geom = await new Promise((resolve, reject) => new THREE.STLLoader().load(url, resolve, undefined, reject));
      geom.computeVertexNormals(); // some exporters write bad normals; recompute for proper shading
      geom.center();
      geom.computeBoundingSphere();
      const r = geom.boundingSphere.radius;

      const solid = new THREE.Mesh(geom, new THREE.MeshStandardMaterial({
        color: 0x163a9a, metalness: 0.35, roughness: 0.45,
        polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1,
      }));
      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geom, 25), new THREE.LineBasicMaterial({ color: 0xffb81c }));
      const part = new THREE.Group();
      part.add(solid, edges);
      part.rotation.x = -Math.PI / 2; // CAD tools are Z-up, three.js is Y-up

      const scene = new THREE.Scene();
      scene.add(part, new THREE.AmbientLight(0x7090ff, 0.55));
      const key = new THREE.DirectionalLight(0xffffff, 0.9);
      key.position.set(1, 2, 1.5);
      const rim = new THREE.DirectionalLight(0x3b78ff, 0.9);
      rim.position.set(-2, -1, -1.5);
      scene.add(key, rim);

      const camera = new THREE.PerspectiveCamera(38, stage.clientWidth / stage.clientHeight, r / 100, r * 100);
      camera.position.set(r * 1.7, r * 1.3, r * 2.1);
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      renderer.setSize(stage.clientWidth, stage.clientHeight);

      const controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.autoRotate = !reduceMotion;
      controls.autoRotateSpeed = 1.6;
      controls.addEventListener("start", () => { controls.autoRotate = false; });

      stage.innerHTML = "";
      stage.appendChild(renderer.domElement);
      new ResizeObserver(() => {
        renderer.setSize(stage.clientWidth, stage.clientHeight);
        camera.aspect = stage.clientWidth / stage.clientHeight;
        camera.updateProjectionMatrix();
      }).observe(stage);
      (function tick() {
        controls.update();
        renderer.render(scene, camera);
        requestAnimationFrame(tick);
      })();
    } catch {
      stage.innerHTML = `<div class="viewer-msg">Couldn't load the model.<br><small>Open the site through a web server (see README), not by double-clicking the file.</small></div>`;
    }
  }

  /* ---------- coursework ---------- */
  function renderCoursework() {
    const all = D.coursework.flatMap((t) => t.courses.map((c) => ({ ...c, status: t.status })));
    const count = (s) => all.filter((c) => c.status === s);
    const credits = (list) => list.reduce((sum, c) => sum + (Number(c.credits) || 0), 0);
    const stats = [
      [count("completed").length, "Courses completed"],
      [count("in-progress").length, "In progress now"],
      [credits(count("completed")), "Credits earned"],
      [credits(count("in-progress")), "Credits this term"],
    ];
    $("#course-stats").innerHTML = stats.map(([n, l]) => `<div class="card stat"><div class="num">${n}</div><div class="lbl">${l}</div></div>`).join("");

    $("#terms").innerHTML = D.coursework.map((t) => {
      const [label, cls] = STATUS[t.status] || STATUS.planned;
      return `
      <div class="card term">
        <div class="term-head"><h3>${esc(t.term)}</h3><span class="pill ${cls}">${label}</span></div>
        ${t.courses.map((c) => `
          <div class="course">
            <span class="code">${txt(c.code)}</span>
            <span class="name">${txt(c.name)}</span>
            <span class="cr">${c.credits ? `${esc(c.credits)} cr` : ""}</span>
            ${c.note ? `<span class="note">${txt(c.note)}</span>` : ""}
          </div>`).join("")}
      </div>`;
    }).join("");
  }

  /* ---------- skills ---------- */
  function renderSkills() {
    const { technical, soft } = D.skills;
    const seenIn = (name) => D.experience
      .filter((x) => (x.skills || []).some((s) => s.toLowerCase() === name.toLowerCase()))
      .map((x) => x.org);

    $("#skills-body").innerHTML = `
      <div>
        <div class="subhead">Technical</div>
        ${technical.map((g) => `
          <div class="card skill-group">
            <h4>${esc(g.group)}</h4>
            <div class="chips">${chips(g.items)}</div>
          </div>`).join("")}
      </div>
      <div>
        <div class="subhead">Soft skills, with proof</div>
        <div class="soft-grid">
          ${soft.map((s) => {
            const where = seenIn(s.name);
            return `
            <div class="card soft">
              <h4>${esc(s.name)}</h4>
              <p>${txt(s.evidence)}</p>
              ${where.length ? `<div class="seen-in">Shows up in: ${where.map((w) => `<span>${txt(w)}</span>`).join(", ")}</div>` : ""}
            </div>`;
          }).join("")}
        </div>
      </div>`;
  }

  /* ---------- experience ---------- */
  function renderExperience() {
    const types = [...new Set(D.experience.map((x) => x.type))];
    $("#exp-filters").innerHTML = ["all", ...types].map((t) =>
      `<button class="filter" type="button" data-type="${esc(t)}" aria-pressed="${t === "all"}">${t === "all" ? "All" : esc(TYPE_LABELS[t] || t)}</button>`).join("");

    $("#exp-list").innerHTML = D.experience.map((x) => `
      <article class="card exp" data-type="${esc(x.type)}">
        <div>
          <h3>${txt(x.role)}</h3>
          <div class="org">${txt(x.org)}</div>
        </div>
        <div class="exp-side">
          <div class="dates">${txt(x.when)}</div>
          <span class="type-tag type-${esc(x.type)}">${esc(TYPE_LABELS[x.type] || x.type)}</span>
        </div>
        ${bullets(x.bullets)}
        ${x.skills && x.skills.length ? `<div class="chips">${chips(x.skills, "chip chip-gold")}</div>` : ""}
      </article>`).join("");

    $("#exp-filters").addEventListener("click", (e) => {
      const btn = e.target.closest(".filter");
      if (!btn) return;
      $$(".filter").forEach((b) => b.setAttribute("aria-pressed", b === btn));
      $$(".exp").forEach((card) => { card.hidden = btn.dataset.type !== "all" && card.dataset.type !== btn.dataset.type; });
    });
  }

  /* ---------- honors ---------- */
  function renderHonors() {
    $("#honors-grid").innerHTML = D.honors.map((h) => `
      <div class="card honor">
        <h3>${esc(h.title)}</h3>
        <ul class="ticks-list">
          ${h.items.map((it) => typeof it === "string"
            ? `<li>${txt(it)}</li>`
            : `<li><span class="honor-name">${txt(it.name)}</span>${it.detail ? `<span class="honor-detail">${txt(it.detail)}</span>` : ""}</li>`).join("")}
        </ul>
      </div>`).join("");
  }

  /* ---------- contact + footer ---------- */
  function renderContact() {
    const p = D.profile;
    const links = (p.links || []).filter((l) => l.url);
    $("#contact").innerHTML = `
      <div class="card contact-box">
        <span class="section-num">Contact</span>
        <h2>Let's build something.</h2>
        <p>${p.seeking ? txt(p.seeking) : "Always happy to talk engineering, projects, or opportunities."}</p>
        <div class="cta">
          <a class="btn btn-gold" href="mailto:${esc(p.email)}">${esc(p.email)}</a>
          ${links.map((l) => extLink(l.url, l.label, "btn")).join("")}
        </div>
      </div>`;
    $("#footer").innerHTML = `${esc(p.name)} · ${esc(p.college)}, ${esc(p.school)} · Last updated ${esc(D.meta.updated)}`;
  }

  /* ---------- behavior ---------- */
  function wireUp() {
    document.addEventListener("click", (e) => { if (e.target.closest(".print-btn")) window.print(); });

    // Printed resume should include every project's role and phases, even if collapsed on screen.
    let closedForPrint = [];
    window.addEventListener("beforeprint", () => {
      closedForPrint = $$("details.more:not([open])");
      closedForPrint.forEach((d) => (d.open = true));
    });
    window.addEventListener("afterprint", () => closedForPrint.forEach((d) => (d.open = false)));

    // Highlight the nav link for the section in view.
    const navLinks = $$(".nav-links a");
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) navLinks.forEach((a) => a.classList.toggle("active", a.hash === `#${en.target.id}`));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section").forEach((s) => spy.observe(s));

    // Fade cards in as they scroll into view.
    const targets = $$(".card, .section-head");
    if (reduceMotion) return;
    targets.forEach((el) => el.classList.add("reveal"));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    targets.forEach((el) => io.observe(el));
  }

  renderHero();
  renderAbout();
  renderProjects();
  renderCoursework();
  renderSkills();
  renderExperience();
  renderHonors();
  renderContact();
  wireUp();
})();
