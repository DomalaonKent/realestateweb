/* ============================================================
   AMENITIES PAGE RENDERER
   Builds the top-amenities grid + more-amenities list from
   AMENITIES_DATA (amenities-data.js), and drives the details modal
============================================================ */

const AMEN_ICONS = {
  pool: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 17c1.5 1.3 3 1.3 4.5 0s3-1.3 4.5 0 3 1.3 4.5 0 3-1.3 4.5 0"/><path d="M2 12c1.5 1.3 3 1.3 4.5 0s3-1.3 4.5 0 3 1.3 4.5 0 3-1.3 4.5 0"/><path d="M8 4l8 3-8 3z"/></svg>',
  gym: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 8v8M2 10v4M20 8v8M22 10v4M4 12h16"/><rect x="7" y="9" width="2" height="6" rx=".5"/><rect x="15" y="9" width="2" height="6" rx=".5"/></svg>',
  function: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 4v5"/><circle cx="12" cy="14" r="2.5"/></svg>',
  garden: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22V12"/><path d="M12 12C7 12 4 9 4 4c5 0 8 3 8 8z"/><path d="M12 12c5 0 8-2.5 8-7-4.5 0-7.5 2-8 7z"/></svg>',
  play: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="8" height="8" rx="2"/><circle cx="17" cy="7" r="4"/><path d="M4 21c0-4 3-6 6-6s6 2 6 6"/></svg>',
  lounge: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 21V9l7-6 7 6v12"/><path d="M9 21v-6h6v6"/></svg>',
  study: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2.5z"/><path d="M4 19.5A2 2 0 0 1 6 17.5h13"/></svg>',
  security: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>',
  lobby: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18"/><path d="M5 21V9l7-5 7 5v12"/><rect x="10" y="13" width="4" height="8"/></svg>',
  mail: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 6l10 7 10-7"/></svg>',
  elevator: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="2" width="12" height="20" rx="1.5"/><path d="M10 8l2-2 2 2M10 16l2 2 2-2"/></svg>',
  power: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2 4 14h6l-1 8 9-12h-6z"/></svg>',
  fire: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2c1.5 3-1 4-1 7a4 4 0 0 0 8 0c1 2 1 4 1 4a8 8 0 1 1-13-6c0 0 3-1 5-5z"/></svg>',
  parking: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="9" width="18" height="9" rx="2"/><path d="M5 9l1.5-4h11L19 9"/><circle cx="7.5" cy="18" r="1.3"/><circle cx="16.5" cy="18" r="1.3"/></svg>',
  bicycle: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="17" r="3.5"/><circle cx="18" cy="17" r="3.5"/><path d="M6 17l4-9h4l3 5M10 8h4"/></svg>',
  water: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2s7 8 7 13a7 7 0 0 1-14 0c0-5 7-13 7-13z"/></svg>',
  waste: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M9 7V4h6v3M6 7l1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13"/></svg>',
  pet: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="10" r="2"/><circle cx="10.5" cy="6" r="2"/><circle cx="15.5" cy="6" r="2"/><circle cx="19" cy="10" r="2"/><path d="M7 20c-1.5 0-3-1-3-3 0-2.5 3-4 8-4s8 1.5 8 4c0 2-1.5 3-3 3-2 0-3-1-5-1s-3 1-5 1z"/></svg>'
};

function renderTopCard(a){
  return `
    <div class="amen-card" data-amenity="${a.id}">
      <div class="amen-card-media">
        <img src="${a.image}" alt="${a.title}">
        <div class="amen-card-icon">${AMEN_ICONS[a.icon] || ""}</div>
      </div>
      <div class="amen-card-body">
        <h4>${a.title}</h4>
        <p>${a.shortDesc}</p>
      </div>
    </div>
  `;
}

function renderMoreItem(a){
  return `
    <div class="more-amen-item" data-amenity="${a.id}">
      <div class="icon-box">${AMEN_ICONS[a.icon] || ""}</div>
      <div>
        <h4>${a.title}</h4>
        <p>${a.shortDesc}</p>
      </div>
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  if (typeof AMENITIES_DATA === "undefined") return;

  const topGrid = document.getElementById("topAmenGrid");
  const moreList = document.getElementById("moreAmenList");
  const topItems = AMENITIES_DATA.filter(a => a.category === "top");
  const moreItems = AMENITIES_DATA.filter(a => a.category === "more");

  if (topGrid) topGrid.innerHTML = topItems.map(renderTopCard).join("");
  if (moreList) moreList.innerHTML = moreItems.map(renderMoreItem).join("");

  // ===== AMENITY DETAILS MODAL =====
  const overlay = document.getElementById("amenModalOverlay");
  const closeBtn = document.getElementById("amenModalClose");
  if (!overlay) return;

  function openAmenModal(id){
    const a = getAmenityById(id);
    document.getElementById("amenModalImg").src = a.image;
    document.getElementById("amenModalImg").alt = a.title;
    document.getElementById("amenModalIcon").innerHTML = AMEN_ICONS[a.icon] || "";
    document.getElementById("amenModalTitle").textContent = a.title;
    document.getElementById("amenModalHours").textContent = a.hours;
    document.getElementById("amenModalDesc").textContent = a.longDesc;
    document.getElementById("amenModalHighlights").innerHTML = a.highlights.map(h => `
      <li><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.5 2.5L16 9.5"/></svg> ${h}</li>
    `).join("");
    overlay.classList.add("show");
    document.body.style.overflow = "hidden";
  }
  function closeAmenModal(){
    overlay.classList.remove("show");
    document.body.style.overflow = "";
  }

  document.addEventListener("click", (e) => {
    const card = e.target.closest("[data-amenity]");
    if (card) openAmenModal(card.getAttribute("data-amenity"));
  });
  closeBtn.addEventListener("click", closeAmenModal);
  overlay.addEventListener("click", (e) => { if (e.target === overlay) closeAmenModal(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlay.classList.contains("show")) closeAmenModal();
  });
});