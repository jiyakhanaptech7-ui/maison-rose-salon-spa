/**
 * Maison Rosé — Salon & Spa Catalog Data
 * Pure static data powering Services, Curated Packages, Team Artisans, and Initial Reviews.
 */

window.SALON_DATA = {
  brand: {
    name: "Maison Rosé",
    tagline: "Beauty Salon & Holistic Spa",
    address: "248 Rosewater Promenade, Suite 4B",
    phone: "+1 (555) 284-7910",
    email: "concierge@maisonrose.studio",
    hours: {
      weekdays: "Tue – Fri: 9:30 AM – 8:00 PM",
      weekend: "Sat – Sun: 9:00 AM – 6:30 PM",
      closed: "Monday: Closed for Sanctuary Care"
    }
  },

  services: [
    // Hair & Styling
    {
      id: "hair-silk-press",
      category: "hair",
      categoryLabel: "Hair & Styling",
      name: "Silk Rosewater Blowout & Gloss",
      duration: 60,
      price: 85,
      badge: "Signature",
      description: "Botanical rosewater wash, hyaluronic gloss glaze, and bouncy silk-finish blowout with frizz protection.",
      recommendedSpecialist: "sana"
    },
    {
      id: "hair-balayage",
      category: "hair",
      categoryLabel: "Hair & Styling",
      name: "Champagne Rose & Pearl Balayage",
      duration: 150,
      price: 225,
      badge: "Most Requested",
      description: "Hand-painted luminous dimension tailored to your skin undertone, finished with bond-repair mist.",
      recommendedSpecialist: "sana"
    },
    {
      id: "hair-bridal-updo",
      category: "hair",
      categoryLabel: "Hair & Styling",
      name: "Couture Bridal & Event Styling",
      duration: 90,
      price: 145,
      badge: null,
      description: "Sculpted soft chignons, romantic waves, and pearl-pinned updos designed to hold effortlessly all night.",
      recommendedSpecialist: "sana"
    },

    // Facial & Skin Spa
    {
      id: "skin-rose-quartz",
      category: "facial",
      categoryLabel: "Facial & Skin Spa",
      name: "Rose Quartz Sculpting Facial",
      duration: 75,
      price: 155,
      badge: "Bestseller",
      description: "Lifting lymphatic gua sha massage, organic damask rose ampoule infusion, and soothing cryo-globe finish.",
      recommendedSpecialist: "elena"
    },
    {
      id: "skin-24k-rosegold",
      category: "facial",
      categoryLabel: "Facial & Skin Spa",
      name: "24K Rose-Gold Collagen Ritual",
      duration: 90,
      price: 195,
      badge: "Luxury Edit",
      description: "Micro-exfoliation paired with our signature 24K rose-gold peptide mask and red LED cellular renewal.",
      recommendedSpecialist: "elena"
    },
    {
      id: "skin-hydra-luminance",
      category: "facial",
      categoryLabel: "Facial & Skin Spa",
      name: "Hydra-Luminance Glass Skin Peel",
      duration: 60,
      price: 140,
      badge: null,
      description: "Gentle lactic resurfacing with deep vortex hydration for instant pore-refined radiance and zero downtime.",
      recommendedSpecialist: "elena"
    },

    // Nails & Hands
    {
      id: "nails-gelx-rosewater",
      category: "nails",
      categoryLabel: "Nails & Hands",
      name: "Blush Pearl Gel-X Manicure",
      duration: 60,
      price: 75,
      badge: "Signature",
      description: "Precision Russian cuticle care, sheer rose-quartz builder base, and mirror-shine botanical hand balm.",
      recommendedSpecialist: "maya"
    },
    {
      id: "nails-french-pedi",
      category: "nails",
      categoryLabel: "Nails & Hands",
      name: "Rose-Petal Silk Spa Pedicure",
      duration: 70,
      price: 90,
      badge: null,
      description: "Warm milk & rose-petal soak, fine pumice smoothing, hot stone calf massage, and gel or classic polish.",
      recommendedSpecialist: "maya"
    },
    {
      id: "nails-lash-lift",
      category: "nails",
      categoryLabel: "Nails & Hands",
      name: "Keratin Lash Lift & Brow Lamination",
      duration: 75,
      price: 120,
      badge: "Client Favorite",
      description: "Weightless keratin-enriched curl and feathered brow sculpting with custom rose-brown organic tint.",
      recommendedSpecialist: "maya"
    },

    // Body & Wellness
    {
      id: "body-aromatherapy",
      category: "wellness",
      categoryLabel: "Body & Wellness",
      name: "Warm Rose-Oil Aromatherapy Massage",
      duration: 75,
      price: 150,
      badge: "Relaxing",
      description: "Slow rhythmic Swedish-meets-deep-tissue release using warmed organic Bulgarian rose and sweet almond oil.",
      recommendedSpecialist: "camille"
    },
    {
      id: "body-himalayan-scrub",
      category: "wellness",
      categoryLabel: "Body & Wellness",
      name: "Himalayan Pink Salt & Silk Polish",
      duration: 60,
      price: 130,
      badge: null,
      description: "Mineral-rich pink crystal exfoliation followed by warm rain-shower rinse and whipped shea body soufflé.",
      recommendedSpecialist: "camille"
    },
    {
      id: "body-lymphatic",
      category: "wellness",
      categoryLabel: "Body & Wellness",
      name: "Holistic Sculpt & Lymphatic Ritual",
      duration: 90,
      price: 175,
      badge: "Wellness Pick",
      description: "Full-body dry brushing, restorative lymphatic drainage, and warm basalt tension release for deep renewal.",
      recommendedSpecialist: "camille"
    }
  ],

  packages: [
    {
      id: "pkg-petal-refresh",
      tier: "Essential Escape",
      name: "The Petal Refresh",
      duration: 150,
      durationLabel: "2.5 Hours",
      price: 185,
      originalPrice: 220,
      savings: 35,
      featured: false,
      recommendedSpecialist: "elena",
      tagline: "An effortless midday reset to restore luminous skin, glossy hair, and polished hands.",
      includes: [
        "Rose Quartz Sculpting Facial (60 min)",
        "Blush Pearl Gel-X Manicure",
        "Silk Rosewater Blowout Finish",
        "Complimentary Organic Hibiscus Rose Tea"
      ]
    },
    {
      id: "pkg-rosegold-sanctuary",
      tier: "Most Popular Sanctuary",
      name: "The Rose-Gold Sanctuary",
      duration: 240,
      durationLabel: "4 Hours",
      price: 320,
      originalPrice: 385,
      savings: 65,
      featured: true,
      recommendedSpecialist: "camille",
      tagline: "Our signature head-to-toe immersion blending holistic body therapy with 24K rose-gold radiance.",
      includes: [
        "24K Rose-Gold Collagen Facial (90 min)",
        "Warm Rose-Oil Aromatherapy Massage (75 min)",
        "Himalayan Pink Salt Body Polish",
        "Rose-Petal Silk Spa Pedicure",
        "Private Relaxation Lounge & Macaron Pairing"
      ]
    },
    {
      id: "pkg-royal-bridal",
      tier: "Couture & Bridal Suite",
      name: "The Royal Bridal Suite",
      duration: 330,
      durationLabel: "5.5 Hours",
      price: 540,
      originalPrice: 650,
      savings: 110,
      featured: false,
      recommendedSpecialist: "sana",
      tagline: "Curated bridal or milestone celebration prep inside our private blush VIP suite.",
      includes: [
        "Hydra-Luminance Glass Skin Facial",
        "Couture Bridal Hair & Soft-Glam Styling",
        "Blush Pearl Manicure & Silk Spa Pedicure",
        "Keratin Lash Lift & Brow Sculpt",
        "Sparkling Rose Elixirs & Keepsake Gift Box"
      ]
    }
  ],

  team: [
    {
      id: "elena",
      name: "Elena Vance",
      initials: "EV",
      craftIcon: "facial",
      role: "Founder & Master Esthetician",
      experience: "12 Years Exp.",
      specialty: "Facial Sculpting & 24K Rose Therapy",
      bio: "Trained in Paris and Seoul, Elena blends clinical glass-skin techniques with unhurried rose-quartz lymphatic rituals.",
      certifications: ["CIDESCO Diplomat", "Holistic Gua Sha Master"]
    },
    {
      id: "sana",
      name: "Sana Tariq",
      initials: "ST",
      craftIcon: "hair",
      role: "Creative Hair Director",
      experience: "9 Years Exp.",
      specialty: "Lived-In Balayage & Bridal Couture",
      bio: "Renowned for luminous rose-champagne tones and romantic editorial updos that preserve silky hair health.",
      certifications: ["Master Colorist", "Editorial Bridal Lead"]
    },
    {
      id: "camille",
      name: "Camille Laurent",
      initials: "CL",
      craftIcon: "wellness",
      role: "Lead Holistic Spa Therapist",
      experience: "8 Years Exp.",
      specialty: "Aromatherapy & Lymphatic Renewal",
      image: "assets/images/team-camille.jpg",
      bio: "Specializes in deeply restorative sensory body work crafted around custom organic rose and botanical oil blends.",
      certifications: ["Licensed Spa Therapist", "Botanical Aromatherapist"]
    },
    {
      id: "maya",
      name: "Maya Chen",
      initials: "MC",
      craftIcon: "nails",
      role: "Senior Nail & Lash Artisan",
      experience: "6 Years Exp.",
      specialty: "Minimalist Pearl Nails & Lash Lifts",
      bio: "Creates delicate pink-and-pearl Gel-X manicures and weightless keratin lash artistry with meticulous hygiene.",
      certifications: ["Russian E-File Certified", "Keratin Lash Specialist"]
    }
  ],

  reviews: [
    {
      id: "rev-1",
      name: "Aisha Rahman",
      category: "packages",
      treatment: "The Rose-Gold Sanctuary",
      rating: 5,
      date: "2 weeks ago",
      quote: "From the moment they handed me warm rosewater tea in the marble lounge, I felt transported. Elena's 24K facial gave my skin an unreal glow before my engagement dinner."
    },
    {
      id: "rev-2",
      name: "Sophia Martinez",
      category: "hair",
      treatment: "Champagne Rose & Pearl Balayage",
      rating: 5,
      date: "1 month ago",
      quote: "Sana truly listens. My hair feels softer after coloring than it did before, and the soft blush-champagne dimension looks effortless even months later."
    },
    {
      id: "rev-3",
      name: "Nadia Al-Mansoor",
      category: "packages",
      treatment: "The Royal Bridal Suite",
      rating: 5,
      date: "3 weeks ago",
      quote: "Booked the Bridal Suite with my sister. Every detail—the rose-gold mirrors, peaceful music, flawless pearl manicure, and zero rush—made our morning unforgettable."
    },
    {
      id: "rev-4",
      name: "Claire Bennett",
      category: "facial",
      treatment: "Rose Quartz Sculpting Facial",
      rating: 5,
      date: "5 days ago",
      quote: "My cheekbones looked visibly lifted immediately after the gua sha massage, and my sensitive rosacea skin felt completely calm and dewy."
    },
    {
      id: "rev-5",
      name: "Hana Kim",
      category: "nails",
      treatment: "Blush Pearl Gel-X Manicure",
      rating: 5,
      date: "1 week ago",
      quote: "Maya is an absolute perfectionist. Three weeks later my cuticles still look fresh and the sheer pearl glaze has not chipped once."
    },
    {
      id: "rev-6",
      name: "Zara Siddiqui",
      category: "wellness",
      treatment: "Warm Rose-Oil Aromatherapy Massage",
      rating: 5,
      date: "2 months ago",
      quote: "Camille melted away months of desk tension. The heated linens and subtle Bulgarian rose aroma make Maison Rosé my monthly non-negotiable sanctuary."
    },
    {
      id: "rev-7",
      name: "Meera Kapoor",
      category: "hair",
      treatment: "Silk Rosewater Blowout & Gloss",
      rating: 5,
      date: "3 days ago",
      quote: "The gloss treatment gave my hair mirror-like shine without feeling heavy. The blush velvet styling chairs and calm lighting make every visit feel special."
    },
    {
      id: "rev-8",
      name: "Olivia Brooks",
      category: "nails",
      treatment: "Rose-Petal Silk Spa Pedicure",
      rating: 4,
      date: "1 month ago",
      quote: "Super hygienic, gorgeous rose-gold interior, and the warm rose-petal soak was heavenly. Book early on weekends because afternoon slots fill up fast!"
    }
  ],

  timeSlots: [
    { time: "09:30 AM", available: true },
    { time: "11:00 AM", available: true },
    { time: "12:30 PM", available: false },
    { time: "02:00 PM", available: true },
    { time: "03:30 PM", available: true },
    { time: "05:00 PM", available: true },
    { time: "06:30 PM", available: true }
  ]
};
