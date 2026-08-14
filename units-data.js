/* ============================================================
   SHARED UNIT DATA
   Single source of truth for all condo unit info.
   Used by: properties.html (listing) and unit-details.html (detail page)
============================================================ */

const UNITS_DATA = [
  {
    id: "studio",
    badge: "Best Seller",
    title: "Studio Unit",
    tower: "Skyline Residences Tower A, Metro City",
    sqm: "22.50 sqm",
    bedrooms: null,
    bathrooms: "1 Bathroom",
    extra: "Kitchen Area",
    price: "₱1,890,000",
    shortDesc: "Smart and efficient living space perfect for students, young professionals, or investors.",
    longDesc: "Designed for smart, efficient living, the Studio Unit makes the most of every square meter without compromising on comfort. It's an ideal fit for students, young professionals, or investors looking for a low-maintenance property with strong rental appeal. The open layout combines the sleeping, living, and kitchen areas into one bright, airy space with large windows that bring in natural light throughout the day.",
    features: ["Balcony", "City View", "High-speed Internet"],
    image: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1615874959474-d609969a20ed?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop"
    ]
  },
  {
    id: "one-bedroom",
    badge: "Popular",
    title: "1 Bedroom Unit",
    tower: "Skyline Residences Tower B, Metro City",
    sqm: "28.50 sqm",
    bedrooms: "1 Bedroom",
    bathrooms: "1 Bathroom",
    extra: "Living Area",
    price: "₱2,590,000",
    shortDesc: "Cozy and functional unit with a separate bedroom for your privacy and comfort.",
    longDesc: "The 1 Bedroom Unit offers a clean separation between your living and sleeping spaces, giving you privacy without sacrificing openness. A dedicated living area makes it easy to entertain guests or simply unwind after a long day, while the well-appointed kitchen and built-in storage keep everything within reach. Perfect for young couples, small families, or anyone who wants a bit more room to breathe.",
    features: ["Balcony", "City View", "Built-in Cabinet"],
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop"
    ]
  },
  {
    id: "two-bedroom",
    badge: "Most Chosen",
    title: "2 Bedroom Unit",
    tower: "Skyline Residences Tower A, Metro City",
    sqm: "48.00 sqm",
    bedrooms: "2 Bedrooms",
    bathrooms: "1 Bathroom",
    extra: "Living & Dining Area",
    price: "₱4,290,000",
    shortDesc: "Spacious unit with ample room for family living and entertaining guests.",
    longDesc: "Built with growing families in mind, the 2 Bedroom Unit offers generous living and dining spaces alongside two comfortable bedrooms. Large windows frame views of the pool and skyline, filling the unit with natural light. It's spacious enough for everyday family life yet intimate enough to feel like home, with plenty of room for entertaining guests on weekends.",
    features: ["Balcony", "Pool View", "Parking Slot"],
    image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop"
    ]
  },
  {
    id: "three-bedroom",
    badge: "Premium",
    title: "3 Bedroom Unit",
    tower: "Skyline Residences Tower C, Metro City",
    sqm: "72.00 sqm",
    bedrooms: "3 Bedrooms",
    bathrooms: "2 Bathrooms",
    extra: "Living & Dining Area",
    price: "₱6,590,000",
    shortDesc: "Premium unit offering more space, comfort, and a luxurious living experience.",
    longDesc: "The 3 Bedroom Unit is Skyline Residences' most spacious offering, crafted for families and individuals who want more room, more comfort, and a genuinely luxurious living experience. Panoramic views stretch across the city skyline, while the expansive living and dining areas are ideal for hosting. With two full bathrooms and a dedicated parking slot, every detail is designed around ease and everyday indulgence.",
    features: ["Balcony", "Panoramic View", "Parking Slot"],
    image: "https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop"
    ]
  }
];

// Helper to find a unit by its id
function getUnitById(id) {
  return UNITS_DATA.find(u => u.id === id) || UNITS_DATA[0];
}