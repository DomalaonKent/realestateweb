/* ============================================================
   PROPERTIES LISTING RENDERER
   Builds the property rows from UNITS_DATA (units-data.js)
============================================================ */

const FEATURE_ICONS = {
  "Balcony": '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 21V9l8-6 8 6v12"/><path d="M4 15h16"/></svg>',
  "City View": '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21V9l5-4 5 4v12"/><path d="M13 21V13l4-3 4 3v8"/></svg>',
  "High-speed Internet": '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 8.5a16 16 0 0 1 20 0"/><path d="M5.5 12.5a11 11 0 0 1 13 0"/><path d="M9 16.3a6 6 0 0 1 6 0"/><circle cx="12" cy="20" r="1"/></svg>',
  "Built-in Cabinet": '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M12 3v18"/><circle cx="9" cy="12" r=".6" fill="currentColor"/><circle cx="15" cy="12" r=".6" fill="currentColor"/></svg>',
  "Pool View": '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 17c1.5 1.3 3 1.3 4.5 0s3-1.3 4.5 0 3 1.3 4.5 0 3-1.3 4.5 0"/><path d="M2 12c1.5 1.3 3 1.3 4.5 0s3-1.3 4.5 0 3 1.3 4.5 0 3-1.3 4.5 0"/><path d="M8 4l8 3-8 3z"/></svg>',
  "Parking Slot": '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="9" width="18" height="9" rx="2"/><path d="M5 9l1.5-4h11L19 9"/><circle cx="7.5" cy="18" r="1.3"/><circle cx="16.5" cy="18" r="1.3"/></svg>',
  "Panoramic View": '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M3 16l5-4 4 3 5-5 4 4"/></svg>'
};

const SPEC_ICONS = {
  bed: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6"/><path d="M3 18v2M21 18v2"/><path d="M3 12V9a2 2 0 0 1 2-2h5v5"/></svg>',
  bath: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-3z"/><path d="M6 12V6a2 2 0 0 1 2-2h1"/><path d="M4 19v2M18 19v2"/></svg>',
  sqm: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 3v4M16 3v4M3 8h4M17 8h4M3 16h4M17 16h4M8 17v4M16 17v4"/></svg>',
  extra: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="10" width="18" height="7" rx="1.5"/><path d="M5 10V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2"/><path d="M4 17v2M20 17v2"/></svg>'
};

function badgeClass(badge){
  if (badge === "Premium") return "premium";
  if (badge === "Popular") return "popular";
  return "";
}

function renderPropertyRow(unit){
  const specsHtml = `
    ${unit.bedrooms ? `<span class="spec">${SPEC_ICONS.bed} ${unit.bedrooms}</span>` : ""}
    <span class="spec">${SPEC_ICONS.bath} ${unit.bathrooms}</span>
    <span class="spec">${SPEC_ICONS.sqm} ${unit.sqm}</span>
  `;
  const featuresHtml = unit.features.map(f => `
    <div class="feature">${FEATURE_ICONS[f] || ""} ${f}</div>
  `).join("");

  return `
    <div class="property-row" data-unit="${unit.id}">
      <div class="property-row-media">
        <span class="unit-badge ${badgeClass(unit.badge)}">${unit.badge}</span>
        <img src="${unit.image}" alt="${unit.title}">
      </div>
      <div class="property-row-body">
        <h3>${unit.title}</h3>
        <div class="property-row-loc">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          ${unit.tower}
        </div>
        <div class="property-row-specs">${specsHtml}</div>
        <p class="property-row-desc">${unit.shortDesc}</p>
      </div>
      <div class="property-row-price">
        <div class="label">Starts at</div>
        <div class="price">${unit.price}</div>
        <a href="unit-details.html?unit=${unit.id}" class="row-btn solid">View Details</a>
        <button type="button" class="row-btn outline js-inquire-btn" data-unit="${unit.id}">Inquire Now</button>
      </div>
      <div class="property-row-features">${featuresHtml}</div>
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  const list = document.getElementById("propertyList");
  if (!list || typeof UNITS_DATA === "undefined") return;
  list.innerHTML = UNITS_DATA.map(renderPropertyRow).join("");

  // ===== INQUIRE MODAL (opens per-row, populated per clicked unit) =====
  const inquireModalOverlay = document.getElementById("inquireModalOverlay");
  const inquireModalClose = document.getElementById("inquireModalClose");
  const inquireCancelBtn = document.getElementById("inquireCancelBtn");
  const inquireForm2 = document.getElementById("inquireForm2");
  const inquireFormMsg2 = document.getElementById("inquireFormMsg2");
  if (!inquireModalOverlay) return;

  function specsHtmlSmall(unit){
    const items = [];
    if (unit.bedrooms) items.push(`<span>${SPEC_ICONS.bed} ${unit.bedrooms}</span>`);
    items.push(`<span>${SPEC_ICONS.bath} ${unit.bathrooms}</span>`);
    items.push(`<span>${SPEC_ICONS.extra} ${unit.extra}</span>`);
    items.push(`<span>${SPEC_ICONS.sqm} ${unit.sqm}</span>`);
    return items.join("");
  }

  function openInquireModal(unit){
    document.getElementById("inqUnitImg").src = unit.image;
    document.getElementById("inqUnitImg").alt = unit.title;
    document.getElementById("inqUnitTitle").textContent = unit.title;
    document.getElementById("inqUnitLoc").textContent = unit.tower;
    document.getElementById("inqUnitSpecs").innerHTML = specsHtmlSmall(unit);
    document.getElementById("inqUnitPrice").textContent = unit.price;
    document.getElementById("inqMessage").value = "I'm interested in the " + unit.title + ". Please provide more details.";
    inquireFormMsg2.classList.remove("show");
    inquireModalOverlay.classList.add("show");
    document.body.style.overflow = "hidden";
  }
  function closeInquireModal(){
    inquireModalOverlay.classList.remove("show");
    document.body.style.overflow = "";
  }

  list.addEventListener("click", (e) => {
    const btn = e.target.closest(".js-inquire-btn");
    if (!btn) return;
    const unit = getUnitById(btn.getAttribute("data-unit"));
    openInquireModal(unit);
  });

  inquireModalClose.addEventListener("click", closeInquireModal);
  inquireCancelBtn.addEventListener("click", closeInquireModal);
  inquireModalOverlay.addEventListener("click", (e) => { if (e.target === inquireModalOverlay) closeInquireModal(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && inquireModalOverlay.classList.contains("show")) closeInquireModal();
  });
  inquireForm2.addEventListener("submit", function(e){
    e.preventDefault();
    inquireFormMsg2.classList.add("show");
    inquireFormMsg2.style.color = "#1e8e3e";
    setTimeout(() => { closeInquireModal(); inquireForm2.reset(); inquireFormMsg2.classList.remove("show"); }, 1800);
  });
});