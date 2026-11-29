(() => {
  "use strict";
  const {categories, activities, courseGuide} = window.PORTFOLIO;
  const byId = new Map(categories.map(item => [item.id, item]));
  const grid = document.getElementById("activities-grid");
  const filters = document.getElementById("filters");
  const search = document.getElementById("search");
  const resultCount = document.getElementById("result-count");
  const emptyState = document.getElementById("empty-state");
  const dialog = document.getElementById("activity-dialog");
  const dialogContent = document.getElementById("dialog-content");
  let activeCategory = "todas";
  let previousFocus = null;

  const escapeHTML = text => String(text ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"})[char]);
  const resourceTypes = {guide:"PDF",support:"PDF",report:"PDF",slides:"PDF",video:"MP4",image:"IMG",code:"TXT",external:"WEB"};
  const coverImages = {
    "parcial-1":"assets/parcial-1-resultado.png",
    "taller-2":"assets/covers/taller-2.webp",
    "lab-1":"assets/covers/lab-1.webp",
    "lab-2":"assets/covers/lab-2.webp",
    "lab-3":"assets/covers/lab-3.webp",
    "asig-1":"assets/covers/asig-1.webp",
    "asig-2":"assets/covers/asig-2.webp",
    "asig-3":"assets/covers/asig-3.webp",
    "asig-4":"assets/covers/asig-4.webp",
    "asig-5":"assets/covers/asig-5.webp",
    "asig-6":"assets/covers/asig-6.webp",
    "investigacion-1":"assets/covers/investigacion-1.webp",
    "presentacion-1":"assets/covers/presentacion-1.webp"
  };
  const typeLabel = category => byId.get(category)?.label || category;

  const filterButtons = [{id:"todas",label:"Todas"}, ...categories];
  filters.innerHTML = filterButtons.map(item => `<button class="filter-chip" type="button" data-category="${escapeHTML(item.id)}" aria-pressed="${item.id === activeCategory}">${escapeHTML(item.label)}${item.id !== "todas" ? ` <span aria-hidden="true">· ${activities.filter(a => a.category === item.id).length}</span>` : ""}</button>`).join("");
  document.getElementById("stat-activities").textContent = String(activities.length).padStart(2, "0");

  function drawActivities() {
    const term = search.value.trim().toLocaleLowerCase("es");
    const matches = activities.filter(item => {
      const categoryMatches = activeCategory === "todas" || item.category === activeCategory;
      const searchable = [item.title,item.short,item.objective,item.process,item.week,item.code,typeLabel(item.category)].join(" ").toLocaleLowerCase("es");
      return categoryMatches && (!term || searchable.includes(term));
    });
    grid.innerHTML = matches.map(item => {
      const label = typeLabel(item.category);
      const count = item.resources.length;
      const cover = coverImages[item.id];
      return `<article class="activity-card" data-kind="${escapeHTML(item.category)}">
        <div class="card-visual">
          <div class="cover-frame">${cover ? `<img loading="lazy" src="${escapeHTML(cover)}" alt="Portada o evidencia de ${escapeHTML(item.title)}">` : `<span class="cover-wordmark">EXPRESIONES<br>REGULARES</span>`}</div>
          <span class="card-id">${escapeHTML(item.code)}</span>
        </div>
        <div class="card-body"><div class="card-topline"><span class="card-type">${escapeHTML(label)}</span><span class="card-week">${escapeHTML(item.week)}</span></div><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.short)}</p>
          <div class="card-footer"><span class="attachment-count">${count} ${count === 1 ? "archivo" : "archivos"}</span><button class="card-open" type="button" data-open="${escapeHTML(item.id)}" aria-label="Ver documentos de ${escapeHTML(item.title)}">Ver documentos</button></div>
        </div></article>`;
    }).join("");
    resultCount.textContent = `${matches.length} ${matches.length === 1 ? "actividad" : "actividades"}`;
    emptyState.hidden = matches.length !== 0;
  }

  function resourceHTML(resource) {
    const isExternal = resource.role === "external";
    const isVideo = resource.role === "video";
    const linkText = isExternal ? "Visitar" : isVideo ? "Abrir video" : "Abrir";
    return `<div class="resource"><span class="resource-description"><span class="resource-kind" aria-hidden="true">${resourceTypes[resource.role] || "PDF"}</span><span class="resource-name">${escapeHTML(resource.name)}</span></span><a class="resource-action" href="${escapeHTML(resource.url)}" target="_blank" rel="noopener noreferrer" aria-label="${linkText}: ${escapeHTML(resource.name)}">${linkText}</a></div>`;
  }

  function openActivity(id) {
    const item = activities.find(activity => activity.id === id);
    if (!item) return;
    previousFocus = document.activeElement;
    const guides = item.resources.filter(resource => ["guide","support"].includes(resource.role));
    const evidences = item.resources.filter(resource => !["guide","support"].includes(resource.role));
    const images = item.resources.filter(resource => resource.role === "image");
    const videos = item.resources.filter(resource => resource.role === "video");
    dialogContent.innerHTML = `
      <div class="dialog-hero"><span class="dialog-category">${escapeHTML(typeLabel(item.category))} · ${escapeHTML(item.code)} · ${escapeHTML(item.week)}</span><h2 id="dialog-title">${escapeHTML(item.title)}</h2><p>${escapeHTML(item.short)}</p></div>
      <div class="dialog-main">
        <h3 class="dialog-subheading">Objetivo</h3><p>${escapeHTML(item.objective)}</p>
        <h3 class="dialog-subheading">Desarrollo</h3><p>${escapeHTML(item.process)}</p>
        ${guides.length ? `<div class="resource-group"><strong>Material del profesor</strong>${guides.map(resourceHTML).join("")}</div>` : ""}
        ${evidences.length ? `<div class="resource-group"><strong>Trabajo realizado</strong>${evidences.map(resourceHTML).join("")}</div>` : ""}
        ${images.map(resource => `<div class="media-preview"><img loading="lazy" src="${escapeHTML(resource.url)}" alt="${escapeHTML(resource.name)}"><p class="media-caption">Parcial I: 93/100</p></div>`).join("")}
        ${videos.length ? `<div class="media-preview"><h3 class="dialog-subheading">Demostraciones en video</h3>${videos.map(resource => `<p>${escapeHTML(resource.name)}</p><video controls preload="metadata" playsinline aria-label="${escapeHTML(resource.name)}"><source src="${escapeHTML(resource.url)}" type="video/mp4">Tu navegador no puede reproducir este video. Puedes abrirlo desde el enlace anterior.</video>`).join("")}</div>` : ""}
      </div>`;
    dialog.showModal();
    document.getElementById("dialog-close").focus();
  }

  function closeDialog() {
    dialog.querySelectorAll("video").forEach(video => video.pause());
    dialog.close();
    if (previousFocus && typeof previousFocus.focus === "function") previousFocus.focus();
  }

  filters.addEventListener("click", event => {
    const button = event.target.closest("button[data-category]");
    if (!button) return;
    activeCategory = button.dataset.category;
    filters.querySelectorAll("button[data-category]").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
    drawActivities();
  });
  search.addEventListener("input", drawActivities);
  grid.addEventListener("click", event => {
    const button = event.target.closest("button[data-open]");
    if (button) openActivity(button.dataset.open);
  });
  document.getElementById("dialog-close").addEventListener("click", closeDialog);
  dialog.addEventListener("click", event => { if (event.target === dialog) closeDialog(); });
  dialog.addEventListener("close", () => dialog.querySelectorAll("video").forEach(video => video.pause()));

  const materials = [{...courseGuide,role:"guide",activity:"Requisitos finales del curso"}];
  activities.forEach(activity => {
    activity.resources.filter(resource => ["guide","support"].includes(resource.role)).forEach(resource => {
      if (!materials.some(material => material.url === resource.url)) materials.push({...resource,activity:activity.title});
    });
  });
  document.getElementById("material-counter").textContent = `${materials.length} documentos de referencia`;
  document.getElementById("materials-grid").innerHTML = materials.map(material => `<article class="material-item"><span class="material-kind" aria-hidden="true">PDF</span><div class="material-main"><strong>${escapeHTML(material.name)}</strong><span>${escapeHTML(material.activity)}</span></div><a class="material-link" href="${escapeHTML(material.url)}" target="_blank" rel="noopener noreferrer" aria-label="Abrir ${escapeHTML(material.name)}">Abrir</a></article>`).join("");
  drawActivities();
})();
