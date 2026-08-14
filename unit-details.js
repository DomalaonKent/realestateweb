/* ============================================================
   UNIT DETAILS PAGE RENDERER
   Reads ?unit=<id> from the URL and populates the page
   using data from units-data.js (UNITS_DATA / getUnitById)
============================================================ */

const UD_FEATURE_ICONS = {
  "Balcony": '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 21V9l8-6 8 6v12"/><path d="M4 15h16"/></svg>',
  "City View": '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21V9l5-4 5 4v12"/><path d="M13 21V13l4-3 4 3v8"/></svg>',
  "High-speed Internet": '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 8.5a16 16 0 0 1 20 0"/><path d="M5.5 12.5a11 11 0 0 1 13 0"/><path d="M9 16.3a6 6 0 0 1 6 0"/><circle cx="12" cy="20" r="1"/></svg>',
  "Built-in Cabinet": '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M12 3v18"/><circle cx="9" cy="12" r=".6" fill="currentColor"/><circle cx="15" cy="12" r=".6" fill="currentColor"/></svg>',
  "Pool View": '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 17c1.5 1.3 3 1.3 4.5 0s3-1.3 4.5 0 3 1.3 4.5 0 3-1.3 4.5 0"/><path d="M2 12c1.5 1.3 3 1.3 4.5 0s3-1.3 4.5 0 3 1.3 4.5 0 3-1.3 4.5 0"/><path d="M8 4l8 3-8 3z"/></svg>',
  "Parking Slot": '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="9" width="18" height="9" rx="2"/><path d="M5 9l1.5-4h11L19 9"/><circle cx="7.5" cy="18" r="1.3"/><circle cx="16.5" cy="18" r="1.3"/></svg>',
  "Panoramic View": '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M3 16l5-4 4 3 5-5 4 4"/></svg>'
};

function udBadgeClass(badge){
  if (badge === "Premium") return "premium";
  if (badge === "Popular") return "popular";
  return "";
}

function renderSpecItem(iconSvg, label){
  return `<div class="ud-spec-item">${iconSvg}<span>${label}</span></div>`;
}

document.addEventListener("DOMContentLoaded", () => {
  if (typeof UNITS_DATA === "undefined") return;

  const params = new URLSearchParams(window.location.search);
  const unitId = params.get("unit");
  const unit = getUnitById(unitId);

  // Title & breadcrumb
  document.title = unit.title + " | Skyline Residences";
  document.getElementById("crumbTitle").textContent = unit.title;

  // Gallery
  const mainImg = document.getElementById("udMainImage");
  mainImg.src = unit.image;
  mainImg.alt = unit.title;

  const badgeEl = document.getElementById("udBadge");
  badgeEl.textContent = unit.badge;
  badgeEl.className = "unit-badge " + udBadgeClass(unit.badge);

  const thumbsEl = document.getElementById("udThumbs");
  thumbsEl.innerHTML = unit.gallery.map((img, i) => `
    <button type="button" class="${i === 0 ? 'active' : ''}" data-src="${img}">
      <img src="${img}" alt="${unit.title} view ${i + 1}">
    </button>
  `).join("");
  thumbsEl.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
      mainImg.src = btn.getAttribute("data-src");
      thumbsEl.querySelectorAll("button").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  // Info
  document.getElementById("udTitle").textContent = unit.title;
  document.getElementById("udLocation").textContent = unit.tower;
  document.getElementById("udPrice").textContent = unit.price;
  document.getElementById("udDesc").textContent = unit.longDesc;

  // Specs grid
  const bedIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6"/><path d="M3 18v2M21 18v2"/><path d="M3 12V9a2 2 0 0 1 2-2h5v5"/></svg>';
  const bathIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-3z"/><path d="M6 12V6a2 2 0 0 1 2-2h1"/><path d="M4 19v2M18 19v2"/></svg>';
  const sqmIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 3v4M16 3v4M3 8h4M17 8h4M3 16h4M17 16h4M8 17v4M16 17v4"/></svg>';
  const extraIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="10" width="18" height="7" rx="1.5"/><path d="M5 10V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2"/><path d="M4 17v2M20 17v2"/></svg>';

  const specsHtml = [
    unit.bedrooms ? renderSpecItem(bedIcon, unit.bedrooms) : "",
    renderSpecItem(bathIcon, unit.bathrooms),
    renderSpecItem(sqmIcon, unit.sqm),
    renderSpecItem(extraIcon, unit.extra)
  ].join("");
  document.getElementById("udSpecsGrid").innerHTML = specsHtml;

  // Features
  document.getElementById("udFeatures").innerHTML = unit.features.map(f => `
    <span class="feature-pill">${UD_FEATURE_ICONS[f] || ""} ${f}</span>
  `).join("");

  // Other units (exclude current)
  const others = UNITS_DATA.filter(u => u.id !== unit.id).slice(0, 3);
  document.getElementById("udOtherGrid").innerHTML = others.map(u => `
    <div class="ud-other-card">
      <div class="ud-other-thumb"><img src="${u.image}" alt="${u.title}"></div>
      <div class="ud-other-body">
        <h4>${u.title}</h4>
        <div class="price">${u.price}</div>
        <a href="unit-details.html?unit=${u.id}">View Details</a>
      </div>
    </div>
  `).join("");

  // ===== INQUIRE / TOUR MODALS =====
  const bathIconSm = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-3z"/><path d="M6 12V6a2 2 0 0 1 2-2h1"/><path d="M4 19v2M18 19v2"/></svg>';
  const sqmIconSm = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 3v4M16 3v4M3 8h4M17 8h4M3 16h4M17 16h4M8 17v4M16 17v4"/></svg>';
  const extraIconSm = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="10" width="18" height="7" rx="1.5"/><path d="M5 10V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2"/><path d="M4 17v2M20 17v2"/></svg>';
  const bedIconSm = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6"/><path d="M3 18v2M21 18v2"/><path d="M3 12V9a2 2 0 0 1 2-2h5v5"/></svg>';

  function specsHtmlSmall(){
    const items = [];
    if (unit.bedrooms) items.push(`<span>${bedIconSm} ${unit.bedrooms}</span>`);
    items.push(`<span>${bathIconSm} ${unit.bathrooms}</span>`);
    items.push(`<span>${extraIconSm} ${unit.extra}</span>`);
    items.push(`<span>${sqmIconSm} ${unit.sqm}</span>`);
    return items.join("");
  }

  // ---- Inquire Modal ----
  const inquireModalOverlay = document.getElementById("inquireModalOverlay");
  const inquireModalClose = document.getElementById("inquireModalClose");
  const inquireCancelBtn = document.getElementById("inquireCancelBtn");
  const inquireForm2 = document.getElementById("inquireForm2");
  const inquireFormMsg2 = document.getElementById("inquireFormMsg2");

  function populateInquireModal(){
    document.getElementById("inqUnitImg").src = unit.image;
    document.getElementById("inqUnitImg").alt = unit.title;
    document.getElementById("inqUnitTitle").textContent = unit.title;
    document.getElementById("inqUnitLoc").textContent = unit.tower;
    document.getElementById("inqUnitSpecs").innerHTML = specsHtmlSmall();
    document.getElementById("inqUnitPrice").textContent = unit.price;
    document.getElementById("inqMessage").value = "I'm interested in the " + unit.title + ". Please provide more details.";
  }

  function openInquireModal(){
    populateInquireModal();
    inquireFormMsg2.classList.remove("show");
    inquireModalOverlay.classList.add("show");
    document.body.style.overflow = "hidden";
  }
  function closeInquireModal(){
    inquireModalOverlay.classList.remove("show");
    document.body.style.overflow = "";
  }

  document.getElementById("udInquireBtn").addEventListener("click", openInquireModal);
  inquireModalClose.addEventListener("click", closeInquireModal);
  inquireCancelBtn.addEventListener("click", closeInquireModal);
  inquireModalOverlay.addEventListener("click", (e) => { if (e.target === inquireModalOverlay) closeInquireModal(); });
  inquireForm2.addEventListener("submit", function(e){
    e.preventDefault();
    inquireFormMsg2.classList.add("show");
    inquireFormMsg2.style.color = "#1e8e3e";
    setTimeout(() => { closeInquireModal(); inquireForm2.reset(); inquireFormMsg2.classList.remove("show"); }, 1800);
  });

  // ---- Tour Modal ----
  const tourModalOverlay = document.getElementById("tourModalOverlay");
  const tourModalClose = document.getElementById("tourModalClose");
  const tourForm = document.getElementById("tourForm");
  const tourFormMsg = document.getElementById("tourFormMsg");

  function populateTourModal(){
    document.getElementById("tourUnitImg").src = unit.image;
    document.getElementById("tourUnitImg").alt = unit.title;
    document.getElementById("tourUnitTitle").textContent = unit.title;
    document.getElementById("tourUnitLoc").textContent = unit.tower;
    document.getElementById("tourUnitSpecs").innerHTML = specsHtmlSmall();
  }

  function openTourModal(){
    populateTourModal();
    tourFormMsg.classList.remove("show");
    tourModalOverlay.classList.add("show");
    document.body.style.overflow = "hidden";
  }
  function closeTourModal(){
    tourModalOverlay.classList.remove("show");
    document.body.style.overflow = "";
  }

  document.getElementById("udTourBtn").addEventListener("click", openTourModal);
  tourModalClose.addEventListener("click", closeTourModal);
  tourModalOverlay.addEventListener("click", (e) => { if (e.target === tourModalOverlay) closeTourModal(); });
  tourForm.addEventListener("submit", function(e){
    e.preventDefault();
    tourFormMsg.classList.add("show");
    tourFormMsg.style.color = "#1e8e3e";
    setTimeout(() => { closeTourModal(); tourForm.reset(); tourFormMsg.classList.remove("show"); }, 1800);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (inquireModalOverlay.classList.contains("show")) closeInquireModal();
    if (tourModalOverlay.classList.contains("show")) closeTourModal();
  });
});