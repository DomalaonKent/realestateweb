/* ============================================================
   SHARED AMENITIES DATA
   Single source of truth for all amenity info.
   Used by: amenities.html (grid + modal)
============================================================ */

const AMENITIES_DATA = [
  // ===== TOP AMENITIES (with photos) =====
  {
    id: "pool",
    category: "top",
    icon: "pool",
    title: "Swimming Pool",
    shortDesc: "Take a refreshing dip and unwind in our resort-style swimming pool.",
    longDesc: "Our resort-style swimming pool is designed for both relaxation and recreation. Surrounded by lush landscaping and comfortable lounge seating, it's the perfect spot to cool off after a workout or simply unwind with a good book. Shallow and deep sections make it enjoyable for both casual swimmers and those looking for a proper lap swim.",
    hours: "6:00 AM – 9:00 PM daily",
    highlights: ["Resort-style design with lounge deck", "Separate shallow area for kids", "Regularly maintained water quality"],
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "gym",
    category: "top",
    icon: "gym",
    title: "Fitness Gym",
    shortDesc: "Stay fit and healthy with our fully equipped, modern fitness center.",
    longDesc: "The fitness gym is outfitted with modern cardio machines, free weights, and functional training equipment to support any workout routine. Floor-to-ceiling windows bring in natural light, and the space is designed to feel open and motivating whether you're in for a quick session or a full workout.",
    hours: "5:00 AM – 10:00 PM daily",
    highlights: ["Cardio and strength training equipment", "Bright, well-ventilated space", "Regularly sanitized and maintained"],
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "function-room",
    category: "top",
    icon: "function",
    title: "Function Room",
    shortDesc: "Host your events and celebrations in our stylish function rooms.",
    longDesc: "Whether it's a birthday celebration, a business meeting, or a family gathering, our function rooms provide a stylish and flexible venue right within the residence. Equipped with tables, seating, and AV essentials, the space can be arranged to fit different event sizes and formats.",
    hours: "By reservation, 8:00 AM – 10:00 PM",
    highlights: ["Flexible seating arrangements", "Available for private events", "Advance booking through admin office"],
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "gardens",
    category: "top",
    icon: "garden",
    title: "Landscaped Gardens",
    shortDesc: "Relax and reconnect with nature in our beautifully landscaped grounds.",
    longDesc: "Our landscaped gardens offer a quiet green escape within the property. Winding pathways, shaded seating nooks, and carefully curated plantings make it an ideal spot for a morning walk, an afternoon read, or simply a breath of fresh air away from the city noise.",
    hours: "Open 24 hours",
    highlights: ["Shaded walking paths", "Seating nooks throughout", "Pet-friendly green spaces"],
    image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "play-area",
    category: "top",
    icon: "play",
    title: "Play Area",
    shortDesc: "A safe and fun environment for kids to play and make new friends.",
    longDesc: "Designed with safety and fun in mind, our dedicated play area gives the youngest residents a space to be kids. Soft-impact flooring, age-appropriate play structures, and shaded seating for parents make this a favorite spot for families in the community.",
    hours: "6:00 AM – 8:00 PM daily",
    highlights: ["Soft-impact safety flooring", "Age-appropriate play structures", "Shaded parent seating nearby"],
    image: "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "sky-lounge",
    category: "top",
    icon: "lounge",
    title: "Sky Lounge",
    shortDesc: "Enjoy breathtaking views and relax in our exclusive sky lounge.",
    longDesc: "Perched above the city skyline, the Sky Lounge is an exclusive retreat for residents to unwind, entertain guests, or simply take in the view. Comfortable seating and an open-air layout make it a popular spot for evening relaxation or small gatherings.",
    hours: "4:00 PM – 12:00 AM daily",
    highlights: ["Panoramic city and skyline views", "Comfortable lounge seating", "Ideal for small gatherings"],
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "study-room",
    category: "top",
    icon: "study",
    title: "Study Room",
    shortDesc: "A quiet space designed for focus, productivity, and creativity.",
    longDesc: "For residents who need a change of scenery from their unit, the Study Room offers a quiet, well-lit space designed for deep focus. Individual and shared work areas, reliable Wi-Fi, and a calm atmosphere make it ideal for remote work, studying, or creative projects.",
    hours: "6:00 AM – 11:00 PM daily",
    highlights: ["Individual and shared work desks", "Quiet, distraction-free environment", "Reliable high-speed Wi-Fi"],
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "security",
    category: "top",
    icon: "security",
    title: "24/7 Security",
    shortDesc: "Your safety is our priority with round-the-clock security and CCTV.",
    longDesc: "Skyline Residences maintains round-the-clock security with trained personnel stationed at key access points, complemented by a comprehensive CCTV network covering common areas. Controlled entry systems ensure only residents and authorized visitors can access the property.",
    hours: "Available 24/7",
    highlights: ["Trained security personnel on-site", "CCTV coverage of common areas", "Controlled access at entry points"],
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=1000&auto=format&fit=crop"
  },

  // ===== MORE AMENITIES (icon list, no large photo) =====
  {
    id: "lobby",
    category: "more",
    icon: "lobby",
    title: "Lobby & Reception",
    shortDesc: "A welcoming lobby with professional reception service.",
    longDesc: "The grand lobby serves as the welcoming heart of the residence, staffed with a professional reception team ready to assist residents and guests. From receiving deliveries to answering everyday queries, the front desk is your first point of contact for anything you need.",
    hours: "Staffed 24/7",
    highlights: ["Professional front desk staff", "Guest and visitor assistance", "Central point for inquiries"],
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "mail-room",
    category: "more",
    icon: "mail",
    title: "Mail Room",
    shortDesc: "Secure mail and parcel handling for your convenience.",
    longDesc: "Our dedicated mail room provides secure, organized handling of incoming mail and parcels. Residents are notified upon delivery and can conveniently pick up packages at their own time, with proper logging to keep everything accounted for.",
    hours: "8:00 AM – 8:00 PM daily",
    highlights: ["Secure parcel storage", "Delivery notifications", "Logged pick-up system"],
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "elevators",
    category: "more",
    icon: "elevator",
    title: "Elevators",
    shortDesc: "High-speed elevators for a smooth and efficient everyday travel.",
    longDesc: "Multiple high-speed elevators service the tower to minimize wait times, even during peak hours. Regularly maintained and monitored, they're built for smooth, reliable, everyday travel between floors.",
    hours: "Available 24/7",
    highlights: ["High-speed, low-wait service", "Regular maintenance checks", "Separate service elevator for moving"],
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "backup-power",
    category: "more",
    icon: "power",
    title: "Backup Power",
    shortDesc: "Reliable backup power for common areas and emergency use.",
    longDesc: "In the event of a power interruption, our backup generator system automatically powers essential common areas, elevators, and emergency systems, keeping the property running safely and smoothly until utility power is restored.",
    hours: "Automatic, always on standby",
    highlights: ["Automatic generator activation", "Covers elevators and common areas", "Routine testing and maintenance"],
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "fire-protection",
    category: "more",
    icon: "fire",
    title: "Fire Protection System",
    shortDesc: "Advanced fire detection and suppression system for your safety.",
    longDesc: "The property is equipped with a modern fire detection and suppression system, including smoke detectors, sprinklers, and fire extinguishers distributed throughout common areas and units, all regularly inspected to meet safety standards.",
    hours: "Monitored 24/7",
    highlights: ["Smoke detectors in every unit", "Automatic sprinkler system", "Routine safety inspections"],
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "parking",
    category: "more",
    icon: "parking",
    title: "Parking Spaces",
    shortDesc: "Ample parking spaces for residents and visitors.",
    longDesc: "Dedicated parking spaces are available for residents, with additional visitor slots to accommodate guests. The parking area is well-lit and covered by CCTV for added security and peace of mind.",
    hours: "Available 24/7",
    highlights: ["Resident and visitor slots", "Well-lit, CCTV-covered area", "Optional slot purchase or rental"],
    image: "https://images.unsplash.com/photo-1590674899484-d5640e854abe?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "bicycle-parking",
    category: "more",
    icon: "bicycle",
    title: "Bicycle Parking",
    shortDesc: "Designated area for bicycle parking and storage.",
    longDesc: "For residents who bike to work or simply enjoy cycling, a designated bicycle parking area offers secure racks and storage, encouraging a more active and sustainable way to get around the city.",
    hours: "Available 24/7",
    highlights: ["Secure bike racks", "Covered storage area", "Encourages sustainable commuting"],
    image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "water-treatment",
    category: "more",
    icon: "water",
    title: "Water Treatment",
    shortDesc: "Clean and safe water for a healthier everyday living.",
    longDesc: "Our on-site water treatment system ensures that every unit receives clean, safe water for daily use. Regular quality testing and maintenance keep the system running at the standards residents expect.",
    hours: "Continuous operation",
    highlights: ["On-site treatment facility", "Regular water quality testing", "Consistent supply to all units"],
    image: "https://images.unsplash.com/photo-1541544741938-0af808871cc0?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "waste-management",
    category: "more",
    icon: "waste",
    title: "Waste Management",
    shortDesc: "Proper waste disposal system for a cleaner environment.",
    longDesc: "A structured waste management system, including segregation points for recyclables and regular collection schedules, helps keep the property clean and supports a more sustainable community.",
    hours: "Collection daily",
    highlights: ["Segregated disposal points", "Scheduled daily collection", "Supports property cleanliness"],
    image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "pet-friendly",
    category: "more",
    icon: "pet",
    title: "Pet-Friendly",
    shortDesc: "We welcome your furry friends in our pet-friendly community.",
    longDesc: "Skyline Residences is proud to be a pet-friendly community. From pet-friendly common areas to nearby green spaces perfect for walks, we make sure your furry companions feel just as at home as you do.",
    hours: "N/A",
    highlights: ["Pet-friendly common areas", "Nearby green spaces for walks", "Community of fellow pet owners"],
    image: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?q=80&w=1000&auto=format&fit=crop"
  }
];

function getAmenityById(id) {
  return AMENITIES_DATA.find(a => a.id === id) || AMENITIES_DATA[0];
}