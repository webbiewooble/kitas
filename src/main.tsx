import './index.css';

// 1. DATA DEFINITIONS
const SLIDES = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&q=80&w=2000",
    title: "Advanced Stainless Steel Treatments",
    subtitle: "India's first fully developed stainless steel water treatment systems. Non-toxic by design, engineered for maximum longevity."
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=2000",
    title: "Engineered for Real Water, Not Lab Water",
    subtitle: "7-Stage purification built to handle extreme hardness, high TDS, and heavy metals that slip past lower-grade filters."
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&q=80&w=2000",
    title: "Kita Cool RO+UV Storage",
    subtitle: "Combining RO, UV, and Alkaline purification with built-in cooling and storage. A revolutionary combination for the Indian workplace."
  }
];

const CATEGORIES = [
  { id: 'all', name: 'All Solutions' },
  { id: 'domestic', name: 'Domestic Purifiers' },
  { id: 'ionizers', name: 'Water Ionizers' },
  { id: 'industrial', name: 'Industrial & Pre-Treatment' }
];

const PRODUCTS = [
  {
    id: 1,
    category: 'domestic',
    title: "Kita Cool RO+UV Storage Cooler-Purifier",
    tagline: "India's First Integrated RO+UV+Alkaline Cooler",
    desc: "Combines RO, UV, and alkaline purification with built-in high-efficiency cooling and storage. Designed specifically for Indian workplace demands.",
    specs: ["7-Stage purification", "Fully stainless steel body", "Anti-overflow electronic stop", "High-efficiency cooling"],
    img: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&q=80&w=600",
    status: "Available Now",
    techSpecs: {
      type: "RO + UV + UF + Alkaline + Cooling",
      capacity: "50 to 100 LPH (Liters Per Hour)",
      storage: "80 Liters fully stainless steel tank",
      material: "Heavy-duty Food-Grade Stainless Steel 304 (0.8mm gauge)",
      dimensions: "18 x 18 x 54 inches",
      power: "Compressor: 180W | Purifier: 40W",
      idealTds: "Up to 2,500 ppm",
      features: "Anti-scale technology, Electronic auto-shutoff, LED indicators, dual dispensing faucets",
      warranty: "1 Year Comprehensive Warranty"
    }
  },
  {
    id: 2,
    category: 'ionizers',
    title: "Euphoria Alkaline Ionizer",
    tagline: "Medical-Grade Hydrogen-Rich Alkaline Water",
    desc: "Advanced water ionizer transforming ordinary drinking water into rich, premium alkaline water. Features 7 Solid Hybrid Plates with E-Cell Titanium coated with Platinum.",
    specs: ["7 Platinum-Titanium Plates", "3 Levels of Alkaline Water", "2 Levels of Acidic Water", "Designed for Indian Water"],
    img: "https://images.unsplash.com/photo-1548811579-017fc2a7268b?auto=format&fit=crop&q=80&w=600",
    status: "Available Now",
    techSpecs: {
      type: "Solid-hybrid Electrolytic Ionizer",
      capacity: "1.5 to 3.0 Liters Per Minute",
      storage: "Direct flow (No storage required to keep water fresh)",
      material: "Medical Grade Platinum-coated Titanium E-Cell Plates",
      dimensions: "11.8 x 5.5 x 14.2 inches",
      power: "150W (during ionization state)",
      idealTds: "80 to 250 ppm (Pre-filtration required)",
      features: "7 pH levels, Smart Voice Assistance, Automatic reverse self-cleaning, LCD touch controls",
      warranty: "3 Years on Electrolytic Cell, 1 Year on Unit"
    }
  },
  {
    id: 3,
    category: 'domestic',
    title: "Kita Domestic Water Purifier",
    tagline: "Compact Cabinet RO+UV+UF with Mineral Fortification",
    desc: "State-of-the-art domestic RO systems engineered to eliminate modern chemical contaminants, pesticide residues, and pathogens.",
    specs: ["Multi-stage RO+UV+UF", "Mineral enrichment", "Compact space-saving design", "Food-grade storage tank"],
    img: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=600",
    status: "Available Now",
    techSpecs: {
      type: "Domestic RO + UV + UF + Mineral Fortifier + Active Copper",
      capacity: "15 Liters Per Hour (LPH)",
      storage: "12 Liters food-grade insulated tank",
      material: "Food-grade Engineering ABS Plastic & Copper fittings",
      dimensions: "14.5 x 10.2 x 20.1 inches",
      power: "36W (24V DC Booster Pump)",
      idealTds: "Up to 2,000 ppm",
      features: "Active Copper technology, Mineral infusion, Water level indicator, wall-mountable design",
      warranty: "1 Year Comprehensive Warranty"
    }
  },
  {
    id: 4,
    category: 'industrial',
    title: "Sand Filters Collection",
    tagline: "Pre-Treatment Stainless Steel Vessel Suspended Solids Remover",
    desc: "Effectively removes suspended particles, dirt, rust, and physical impurities. Built with durable stainless steel vessels.",
    specs: ["Stainless Steel Vessel", "Automatic Backwash options", "High-capacity operation", "Zero toxic plastic contact"],
    img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=600",
    status: "Coming Soon",
    techSpecs: {
      type: "Multi-grade Pressure Sand Filtration Vessel",
      capacity: "1,000 to 10,000 LPH (Custom sizing available)",
      storage: "Direct inline processing (No storage)",
      material: "Structural Grade Stainless Steel 304 Shell (No FRP, no toxic plastics)",
      dimensions: "Customized based on required flow rate (e.g. 13x54, 16x65 inches)",
      power: "Zero (Operates on inlet water line pressure; auto-valves require 15W)",
      idealTds: "Suitable for all TDS ranges",
      features: "Silex & Quartz sand media, Automatic or manual multiport valve options, rust-free heavy gauge design",
      warranty: "2 Years on Stainless Steel Vessel, 1 Year on valves"
    }
  },
  {
    id: 5,
    category: 'industrial',
    title: "Carbon Filters Collection",
    tagline: "Active Adsorption of Chlorine, Odour, and Pesticides",
    desc: "Advanced activated carbon media designed to adsorb chlorine, volatile organic compounds (VOCs), and pesticides, improving taste.",
    specs: ["High-grade activated carbon", "Stainless steel shell", "Improves taste and color", "Low maintenance design"],
    img: "https://images.unsplash.com/photo-1542332213-9b5a5a3f8c4e?auto=format&fit=crop&q=80&w=600",
    status: "Coming Soon",
    techSpecs: {
      type: "Activated Carbon Filtration & Adsorption System",
      capacity: "1,000 to 10,000 LPH",
      storage: "Direct inline processing",
      material: "Structural Grade Stainless Steel 304 (Heavy duty)",
      dimensions: "Customized based on flow rate requirements",
      power: "Zero (Line pressure driven; automated valves require 15W)",
      idealTds: "Suitable for all TDS ranges",
      features: "High iodine-value coconut shell carbon media, eliminates chlorine, bad odors, organic dyes & pesticide trace",
      warranty: "2 Years on Stainless Steel Vessel, 1 Year on valves"
    }
  },
  {
    id: 6,
    category: 'industrial',
    title: "Water Softeners Collection",
    tagline: "Scale Prevention & Water Softening Ion Exchange",
    desc: "Protect your appliances, piping, and skin from the harsh effects of hard water. Advanced ion exchange resin technology.",
    specs: ["Stainless steel construction", "Precise calcium & magnesium removal", "Automatic regeneration", "User-friendly control valve"],
    img: "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?auto=format&fit=crop&q=80&w=600",
    status: "Coming Soon",
    techSpecs: {
      type: "Ion Exchange Sodium Cation Water Softener",
      capacity: "1,500 to 5,000 Liters per regeneration cycle",
      storage: "External brine tank included",
      material: "Food-grade Stainless Steel 304 outer vessel shell",
      dimensions: "Vessel size depending on hardness load (e.g. 10x54, 13x54 inches)",
      power: "15W (Auto regeneration head timer)",
      idealTds: "Reduces hardness up to 1,500 ppm",
      features: "Strong acid cation resin media, automatic flow-based regeneration control, prevents scale buildup on fixtures & boilers",
      warranty: "2 Years on Vessel shell, 1 Year on electronic softener head"
    }
  },
  {
    id: 7,
    category: 'industrial',
    title: "Iron Filters Collection",
    tagline: "High-Efficiency Iron & Manganese Removal Catalyst",
    desc: "Prevent rust staining and plumbing clogs with robust iron and manganese filtration, perfect for deep borewell and well water.",
    specs: ["High-efficiency oxidation media", "Stainless steel structure", "Banish metallic taste", "Automatic backwash cycle"],
    img: "https://images.unsplash.com/photo-1470075801209-17f9ec0cada6?auto=format&fit=crop&q=80&w=600",
    status: "Coming Soon",
    techSpecs: {
      type: "Catalytic Oxidation Iron & Heavy Metal Removal Vessel",
      capacity: "1,000 to 5,000 LPH",
      storage: "Direct inline processing",
      material: "Structural Grade Stainless Steel 304 Vessel Shell",
      dimensions: "Customized based on flow rate & iron concentrations",
      power: "15W (Auto backwash head timer)",
      idealTds: "Suitable for all TDS; removes iron up to 10 ppm",
      features: "Manganese dioxide catalytic media, automatic backwash to prevent clogging, eradicates metallic smell, color, and stains",
      warranty: "2 Years on Vessel shell, 1 Year on automatic valves"
    }
  }
];

const KITA_COOL_PILLARS = [
  {
    id: 0,
    number: "01",
    title: "The First of Its Kind in India",
    short: "Integrated RO, UV, Alkaline & Cooling",
    desc: "The Kita Cool RO+UV storage water cooler-purifier combines RO, UV, and alkaline purification with built-in cooling and storage — a combination that, until now, hasn't existed in the Indian market in one unit.",
    subDesc: "It's not just a new feature set. It's a different standard for what a workplace water solution should do.",
    specs: ["Integrated RO + UV + Alkaline", "Built-in Compressor Cooling", "Sleek Single-Cabinet Design"],
    bgImage: "https://images.unsplash.com/photo-1548811579-017fc2a7268b?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 1,
    number: "02",
    title: "Engineered for Real Water, Not Lab Water",
    short: "7-Stage Purification for Tap & Borewell",
    desc: "Kita Cool's 7-stage purification process is built to handle what actually comes out of Indian taps and borewells: hardness, high TDS, heavy metals like arsenic, lead, and mercury, plus the pathogens that slip past lower-grade filters.",
    subDesc: "The result is water that's both chemically and microbiologically safe — and that actually tastes the way water should.",
    specs: ["Removes Arsenic, Lead, Mercury", "Reduces high TDS & Hardness", "Chemical & Pathogen-free water"],
    bgImage: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    number: "03",
    title: "Components That Match the Promise",
    short: "Sized for Real Continuously Demanding Use",
    desc: "Every purification and filtration module inside Kita Cool uses high-grade components sized for real demand — not a stripped-down version built to hit a price point.",
    subDesc: "That means consistent performance even under higher-capacity use, and meaningfully less scale buildup when the water is heated.",
    specs: ["Commercial-Grade Filter Sizing", "Anti-Scale Heating protection", "Consistent Peak Capacity output"],
    bgImage: "https://images.unsplash.com/photo-1581092335397-9583eb92d232?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    number: "04",
    title: "Backed, Not Just Sold",
    short: "Nationwide On-Site Service Network",
    desc: "Kita Cool is supported by a nationwide service network and built on years of manufacturing experience. We understand that a commercial facility requires constant uptime.",
    subDesc: "When you choose it for your workplace, you're choosing a system — and a team — that stands behind it after the sale.",
    specs: ["Nationwide Direct Support", "Expert On-Site Technicians", "10+ Years Manufacturing Base"],
    bgImage: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800"
  }
];

const FAQS = [
  {
    q: "Why does Kita use stainless steel instead of plastic or FRP?",
    a: "Unlike plastic or FRP (Fiber Reinforced Plastic) vessels which can degrade over time and leach micro-toxins or chemicals into your water, stainless steel is entirely food-grade, highly hygienic, and corrosion-resistant. It is non-toxic by design and built to last generations."
  },
  {
    q: "What makes the Kita Cool RO+UV unique in India?",
    a: "Kita Cool is the first system in the Indian market to combine high-performance RO, UV, and alkaline purification with integrated high-efficiency storage and cooling in a single, robust, fully stainless steel unit. It eliminates the need for separate purifiers and water coolers."
  },
  {
    q: "What are the benefits of Alkaline Ionic Water?",
    a: "Alkaline ionic water produced by our machines (like the Euphoria) provides superior hydration, rich antioxidants to neutralize free radicals, detoxifies the body, increases energy levels, and helps balance daily acidity levels."
  },
  {
    q: "Where is Kita Systems' factory and how do I get support?",
    a: "Our factory and head office are located in Sonia Vihar, Near Radha Swami Sabhapur, Delhi. We have a nationwide service network. You can call our Toll Free number 18002701121 or reach us at +91 9289043483 / support@kitasystems.com."
  }
];

// 2. STATE VARIABLES
let currentSlide = 0;
let activeCategory = 'all';
let activeKitaCoolTab = 0;
const compareList: number[] = [];
let dailyWater = 2; // default 2L

// 3. PAGE INITIALIZATION
document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu setup
  const mobileMenuBtn = document.getElementById('mobile-menu-btn')!;
  const mobileMenu = document.getElementById('mobile-menu')!;
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    const icon = mobileMenuBtn.querySelector('i')!;
    if (mobileMenu.classList.contains('hidden')) {
      icon.setAttribute('data-lucide', 'menu');
    } else {
      icon.setAttribute('data-lucide', 'x');
    }
    (window as any).lucide?.createIcons();
  });

  // Close mobile drawer on link click
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      const icon = mobileMenuBtn.querySelector('i')!;
      icon.setAttribute('data-lucide', 'menu');
      (window as any).lucide?.createIcons();
    });
  });

  // Initialize and Render all static sections
  renderHeroSlides();
  renderWhyKitaCool();
  renderCategoryFilters();
  renderProductCards();
  renderFaqs();
  initializeCalculator();
  initializeForms();
  initializeCompareSystem();
  
  // Re-run lucide to render icon elements
  (window as any).lucide?.createIcons();
});

// 4. RENDERING FUNCTIONS

// HERO SLIDESHOW
function renderHeroSlides() {
  const container = document.getElementById('hero-slides-container')!;
  const indicators = document.getElementById('hero-indicators')!;
  
  // Create slides HTML
  container.innerHTML = SLIDES.map((slide, idx) => `
    <div id="slide-${idx}" class="absolute inset-0 transition-opacity duration-1000 ease-in-out ${idx === 0 ? 'opacity-100' : 'opacity-0 pointer-events-none'}">
      <div class="absolute inset-0 bg-gradient-to-r from-brand-dark/95 via-brand-dark/60 to-transparent z-10"></div>
      <img src="${slide.image}" alt="${slide.title}" class="w-full h-full object-cover" />
      
      <div class="absolute inset-0 z-20 flex items-center">
        <div class="max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <div class="max-w-3xl transform transition-transform duration-1000 ${idx === 0 ? 'translate-x-0' : '-translate-x-8'}">
            <div class="flex items-center gap-3 mb-6">
              <div class="w-10 h-0.5 bg-brand-gold"></div>
              <span class="text-brand-gold font-bold tracking-widest uppercase text-xs sm:text-sm">
                KITA Systems India Pvt. Ltd.
              </span>
            </div>
            <h1 class="font-serif text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 leading-[1.15]">
              ${slide.title}
            </h1>
            <p class="text-base sm:text-lg lg:text-xl text-brand-light/90 mb-10 leading-relaxed font-light max-w-2xl">
              ${slide.subtitle}
            </p>
            <div class="flex flex-wrap gap-4">
              <a href="#products" class="bg-brand-gold hover:bg-amber-600 text-white px-8 py-3.5 font-bold uppercase tracking-widest text-xs sm:text-sm transition-all duration-300 shadow-lg flex items-center gap-2 group">
                Explore Solutions
                <i data-lucide="arrow-right" class="w-4 h-4 group-hover:translate-x-1.5 transition-transform"></i>
              </a>
              <a href="#story" class="bg-transparent border-2 border-white text-white hover:bg-white hover:text-brand-dark px-8 py-3.5 font-bold uppercase tracking-widest text-xs sm:text-sm transition-all duration-300">
                Our Legacy
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  // Create indicators
  indicators.innerHTML = SLIDES.map((_, idx) => `
    <button id="indicator-${idx}" class="py-2 group" aria-label="Go to slide ${idx + 1}">
      <div class="h-1.5 transition-all duration-500 rounded-none ${idx === 0 ? 'w-12 bg-brand-gold' : 'w-6 bg-white/30 group-hover:bg-white/60'}"></div>
    </button>
  `).join('');

  // Set click handlers
  SLIDES.forEach((_, idx) => {
    document.getElementById(`indicator-${idx}`)!.addEventListener('click', () => {
      goToSlide(idx);
    });
  });

  // Autoplay
  setInterval(() => {
    goToSlide((currentSlide + 1) % SLIDES.length);
  }, 7000);
}

function goToSlide(idx: number) {
  // Hide current
  const oldSlide = document.getElementById(`slide-${currentSlide}`)!;
  const oldIndicator = document.getElementById(`indicator-${currentSlide}`)!.querySelector('div')!;
  oldSlide.classList.replace('opacity-100', 'opacity-0');
  oldSlide.classList.add('pointer-events-none');
  oldIndicator.classList.replace('w-12', 'w-6');
  oldIndicator.classList.replace('bg-brand-gold', 'bg-white/30');

  // Show new
  currentSlide = idx;
  const newSlide = document.getElementById(`slide-${currentSlide}`)!;
  const newIndicator = document.getElementById(`indicator-${currentSlide}`)!.querySelector('div')!;
  newSlide.classList.replace('opacity-0', 'opacity-100');
  newSlide.classList.remove('pointer-events-none');
  newIndicator.classList.replace('w-6', 'w-12');
  newIndicator.classList.replace('bg-white/30', 'bg-brand-gold');
  
  (window as any).lucide?.createIcons();
}

// WHY KITA COOL INTERACTIVE TABS & CONTENT
function renderWhyKitaCool() {
  const tabsContainer = document.getElementById('why-kita-tabs')!;
  const panelsContainer = document.getElementById('why-kita-content-panels')!;

  // Tabs Left
  tabsContainer.innerHTML = KITA_COOL_PILLARS.map((pillar, idx) => `
    <button id="pillar-tab-${idx}" class="w-full text-left p-6 border-l-4 transition-all duration-300 flex items-start gap-4 cursor-pointer ${
      idx === 0 ? 'bg-white/5 border-brand-gold shadow-md' : 'border-transparent hover:bg-white/5 hover:border-slate-500/30'
    }">
      <span class="font-mono text-sm font-bold tracking-widest ${idx === 0 ? 'text-brand-gold' : 'text-slate-400'}">${pillar.number}</span>
      <div>
        <h3 class="font-serif text-lg sm:text-xl font-bold mb-1 ${idx === 0 ? 'text-white' : 'text-slate-300'}">${pillar.title}</h3>
        <p class="text-slate-400 text-xs sm:text-sm font-light line-clamp-1">${pillar.short}</p>
      </div>
    </button>
  `).join('');

  // Panel Right
  panelsContainer.innerHTML = `
    <div class="bg-white/5 border border-slate-700/50 p-8 sm:p-12 w-full flex flex-col justify-between relative overflow-hidden" id="pillar-content-panel">
      <!-- Dynamically changed depending on tab -->
    </div>
  `;

  updatePillarPanel(0);

  // Bind clicks
  KITA_COOL_PILLARS.forEach((_, idx) => {
    document.getElementById(`pillar-tab-${idx}`)!.addEventListener('click', () => {
      selectPillarTab(idx);
    });
  });
}

function selectPillarTab(idx: number) {
  // Update left tab buttons active state
  KITA_COOL_PILLARS.forEach((_, tabIdx) => {
    const tab = document.getElementById(`pillar-tab-${tabIdx}`)!;
    const numSpan = tab.querySelector('span')!;
    const titleH3 = tab.querySelector('h3')!;
    if (tabIdx === idx) {
      tab.className = "w-full text-left p-6 border-l-4 transition-all duration-300 flex items-start gap-4 cursor-pointer bg-white/5 border-brand-gold shadow-md";
      numSpan.className = "font-mono text-sm font-bold tracking-widest text-brand-gold";
      titleH3.className = "font-serif text-lg sm:text-xl font-bold mb-1 text-white";
    } else {
      tab.className = "w-full text-left p-6 border-l-4 transition-all duration-300 flex items-start gap-4 cursor-pointer border-transparent hover:bg-white/5 hover:border-slate-500/30";
      numSpan.className = "font-mono text-sm font-bold tracking-widest text-slate-400";
      titleH3.className = "font-serif text-lg sm:text-xl font-bold mb-1 text-slate-300";
    }
  });

  // Update right panel
  activeKitaCoolTab = idx;
  updatePillarPanel(idx);
}

function updatePillarPanel(idx: number) {
  const p = KITA_COOL_PILLARS[idx];
  const panel = document.getElementById('pillar-content-panel')!;
  
  // Fade content-panel out and in
  panel.style.opacity = '0';
  panel.style.transform = 'translateX(10px)';
  panel.style.transition = 'opacity 0.2s, transform 0.2s';
  
  setTimeout(() => {
    panel.innerHTML = `
      <div>
        <div class="flex justify-between items-center mb-6">
          <span class="text-brand-gold text-[10px] font-bold uppercase tracking-widest px-3 py-1 bg-brand-gold/10 inline-block border border-brand-gold/20 font-sans">
            ${p.short}
          </span>
          <span class="font-mono text-3xl font-bold text-slate-500/50">
            ${p.number}
          </span>
        </div>

        <h3 class="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight">
          ${p.title}
        </h3>

        <div class="space-y-4 text-slate-300 font-light text-base sm:text-lg leading-relaxed font-sans">
          <p>${p.desc}</p>
          ${p.subDesc ? `
            <p class="border-l-2 border-brand-gold pl-4 italic text-brand-gold/90 text-sm sm:text-base">
              ${p.subDesc}
            </p>
          ` : ''}
        </div>
      </div>

      <div class="border-t border-slate-700/50 pt-8 mt-8">
        <h4 class="text-xs uppercase tracking-widest font-bold text-slate-400 mb-4 font-mono">
          Key Performance Indicators:
        </h4>
        <div class="grid sm:grid-cols-3 gap-4">
          ${p.specs.map(spec => `
            <div class="bg-white/5 border border-slate-800 p-4 relative overflow-hidden group/item">
              <div class="absolute -right-4 -bottom-4 w-10 h-10 bg-brand-gold/5 rounded-full transition-transform duration-300 group-hover/item:scale-150"></div>
              <div class="flex items-center gap-2 text-brand-gold mb-1">
                <i data-lucide="shield-check" class="w-4 h-4"></i>
                <span class="text-[9px] font-bold uppercase tracking-wider font-mono">Verified standard</span>
              </div>
              <p class="text-slate-200 text-xs font-semibold font-sans leading-relaxed">${spec}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    
    panel.style.opacity = '1';
    panel.style.transform = 'translateX(0)';
    (window as any).lucide?.createIcons();
  }, 200);
}

// PRODUCT CATALOGUE FILTERS
function renderCategoryFilters() {
  const container = document.getElementById('category-filters')!;
  container.innerHTML = CATEGORIES.map(cat => `
    <button id="cat-filter-${cat.id}" class="px-5 py-2.5 text-xs font-bold uppercase tracking-widest border transition-all duration-300 cursor-pointer ${
      cat.id === activeCategory 
        ? 'bg-brand-primary border-brand-primary text-white shadow-md' 
        : 'bg-white border-slate-200 text-brand-primary hover:border-brand-primary'
    }">
      ${cat.name}
    </button>
  `).join('');

  CATEGORIES.forEach(cat => {
    document.getElementById(`cat-filter-${cat.id}`)!.addEventListener('click', () => {
      selectCategoryFilter(cat.id);
    });
  });
}

function selectCategoryFilter(id: string) {
  activeCategory = id;
  
  // Update buttons CSS
  CATEGORIES.forEach(cat => {
    const btn = document.getElementById(`cat-filter-${cat.id}`)!;
    if (cat.id === id) {
      btn.className = "px-5 py-2.5 text-xs font-bold uppercase tracking-widest border transition-all duration-300 cursor-pointer bg-brand-primary border-brand-primary text-white shadow-md";
    } else {
      btn.className = "px-5 py-2.5 text-xs font-bold uppercase tracking-widest border transition-all duration-300 cursor-pointer bg-white border-slate-200 text-brand-primary hover:border-brand-primary";
    }
  });

  // Filter cards
  const grid = document.getElementById('products-grid')!;
  grid.style.opacity = '0';
  grid.style.transition = 'opacity 0.2s';
  
  setTimeout(() => {
    renderProductCards();
    grid.style.opacity = '1';
    (window as any).lucide?.createIcons();
  }, 200);
}

// PRODUCT CARDS GRID
function renderProductCards() {
  const grid = document.getElementById('products-grid')!;
  const filtered = activeCategory === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  grid.innerHTML = filtered.map(p => {
    const isCompared = compareList.includes(p.id);
    return `
      <div class="bg-slate-50 border border-slate-200 group flex flex-col justify-between overflow-hidden relative">
        <!-- Badge -->
        <span class="absolute top-4 left-4 z-10 px-3 py-1 font-sans text-[9px] font-bold uppercase tracking-widest shadow-sm ${
          p.status === 'Coming Soon' ? 'bg-amber-500 text-white' : 'bg-brand-primary text-white'
        }">
          ${p.status}
        </span>

        <div class="relative overflow-hidden aspect-[4/3] bg-slate-100">
          <img src="${p.img}" alt="${p.title}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
            <button onclick="openProductSpecs(${p.id})" class="bg-white hover:bg-brand-gold hover:text-white text-brand-primary text-[10px] font-bold uppercase tracking-widest py-2.5 px-5 transition-colors cursor-pointer w-full text-center shadow-lg flex items-center justify-center gap-1.5">
              <i data-lucide="eye" class="w-3.5 h-3.5"></i> Fast Specs Preview
            </button>
          </div>
        </div>

        <div class="p-6 sm:p-8 flex-1 flex flex-col justify-between">
          <div>
            <span class="text-brand-gold text-[10px] font-bold uppercase tracking-widest mb-1.5 block">${p.tagline}</span>
            <h3 class="font-serif text-xl font-bold text-brand-primary mb-3 leading-snug">${p.title}</h3>
            <p class="text-slate-500 text-xs font-light leading-relaxed mb-6">${p.desc}</p>
            
            <ul class="space-y-2 mb-8">
              ${p.specs.map(spec => `
                <li class="flex items-center gap-2 text-xs font-medium text-slate-700 font-sans">
                  <i data-lucide="check" class="w-3.5 h-3.5 text-emerald-600 stroke-[2.5]"></i>
                  ${spec}
                </li>
              `).join('')}
            </ul>
          </div>

          <div class="border-t border-slate-200 pt-6 flex flex-col gap-3">
            <div class="flex items-center justify-between gap-3">
              <button onclick="openProductSpecs(${p.id})" class="text-xs font-bold uppercase tracking-widest text-brand-primary hover:text-brand-gold transition-colors flex items-center gap-1 cursor-pointer">
                View Specs <i data-lucide="chevron-right" class="w-4 h-4"></i>
              </button>
              
              <!-- Compare Check -->
              <button onclick="toggleCompare(${p.id})" class="text-[10px] font-bold uppercase tracking-widest transition-all px-3 py-1.5 flex items-center gap-1.5 cursor-pointer border ${
                isCompared 
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-700' 
                  : 'bg-white border-slate-200 text-slate-500 hover:border-slate-400'
              }">
                <i data-lucide="${isCompared ? 'check' : 'arrow-left-right'}" class="w-3.5 h-3.5"></i>
                ${isCompared ? 'Compared' : 'Compare'}
              </button>
            </div>

            <button onclick="triggerEnquiry('${p.title}', '${p.category}')" class="w-full bg-brand-primary hover:bg-brand-secondary text-white py-3.5 text-[10px] font-bold uppercase tracking-widest transition-colors duration-300 cursor-pointer flex items-center justify-center gap-1.5 shadow-sm">
              <i data-lucide="mail" class="w-3.5 h-3.5"></i> Get Quote / Brief
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// SPEC SHEET MODAL OPEN
(window as any).openProductSpecs = function(id: number) {
  const p = PRODUCTS.find(prod => prod.id === id);
  if (!p) return;

  const modal = document.getElementById('details-modal')!;
  document.getElementById('details-img')!.setAttribute('src', p.img);
  document.getElementById('details-img')!.setAttribute('alt', p.title);
  document.getElementById('details-title')!.innerText = p.title;
  document.getElementById('details-tagline')!.innerText = p.tagline;
  document.getElementById('details-desc')!.innerText = p.desc;

  const list = document.getElementById('details-specs-list')!;
  list.innerHTML = `
    <div class="grid grid-cols-12 gap-2 py-2 border-b border-slate-100">
      <div class="col-span-4 font-bold text-brand-primary uppercase tracking-wider text-[9px]">Technology Type</div>
      <div class="col-span-8 text-slate-600">${p.techSpecs.type}</div>
    </div>
    <div class="grid grid-cols-12 gap-2 py-2 border-b border-slate-100">
      <div class="col-span-4 font-bold text-brand-primary uppercase tracking-wider text-[9px]">Processing Capacity</div>
      <div class="col-span-8 text-slate-600">${p.techSpecs.capacity}</div>
    </div>
    <div class="grid grid-cols-12 gap-2 py-2 border-b border-slate-100">
      <div class="col-span-4 font-bold text-brand-primary uppercase tracking-wider text-[9px]">Storage Volume</div>
      <div class="col-span-8 text-slate-600">${p.techSpecs.storage}</div>
    </div>
    <div class="grid grid-cols-12 gap-2 py-2 border-b border-slate-100">
      <div class="col-span-4 font-bold text-brand-primary uppercase tracking-wider text-[9px]">Vessel Material</div>
      <div class="col-span-8 text-slate-600">${p.techSpecs.material}</div>
    </div>
    <div class="grid grid-cols-12 gap-2 py-2 border-b border-slate-100">
      <div class="col-span-4 font-bold text-brand-primary uppercase tracking-wider text-[9px]">Dimensions (H×W×D)</div>
      <div class="col-span-8 text-slate-600">${p.techSpecs.dimensions}</div>
    </div>
    <div class="grid grid-cols-12 gap-2 py-2 border-b border-slate-100">
      <div class="col-span-4 font-bold text-brand-primary uppercase tracking-wider text-[9px]">Power Consumption</div>
      <div class="col-span-8 text-slate-600">${p.techSpecs.power}</div>
    </div>
    <div class="grid grid-cols-12 gap-2 py-2 border-b border-slate-100">
      <div class="col-span-4 font-bold text-brand-primary uppercase tracking-wider text-[9px]">Ideal Inlet TDS</div>
      <div class="col-span-8 text-slate-600">${p.techSpecs.idealTds}</div>
    </div>
    <div class="grid grid-cols-12 gap-2 py-2 border-b border-slate-100">
      <div class="col-span-4 font-bold text-brand-primary uppercase tracking-wider text-[9px]">Key Features</div>
      <div class="col-span-8 text-slate-600">${p.techSpecs.features}</div>
    </div>
    <div class="grid grid-cols-12 gap-2 py-2">
      <div class="col-span-4 font-bold text-brand-primary uppercase tracking-wider text-[9px]">Warranty Coverage</div>
      <div class="col-span-8 text-slate-600">${p.techSpecs.warranty}</div>
    </div>
  `;

  // Bind quote btn inside specs modal to trigger callback form focus with system set
  const quoteBtn = document.getElementById('details-quote-btn')!;
  quoteBtn.onclick = () => {
    modal.classList.add('hidden');
    triggerEnquiry(p.title, p.category);
  };

  modal.classList.remove('hidden');
  (window as any).lucide?.createIcons();
};

document.getElementById('details-modal-close')!.addEventListener('click', () => {
  document.getElementById('details-modal')!.classList.add('hidden');
});
document.getElementById('details-close-btn')!.addEventListener('click', () => {
  document.getElementById('details-modal')!.classList.add('hidden');
});

// FAQS ACCORDION
function renderFaqs() {
  const container = document.getElementById('faqs-accordion')!;
  container.innerHTML = FAQS.map((faq, idx) => `
    <div class="bg-white border border-slate-200">
      <button id="faq-btn-${idx}" class="w-full text-left p-6 flex justify-between items-center text-brand-primary hover:text-brand-gold transition-colors font-serif text-base sm:text-lg font-bold cursor-pointer">
        <span>${faq.q}</span>
        <i data-lucide="plus" class="w-5 h-5 transition-transform duration-300" id="faq-icon-${idx}"></i>
      </button>
      <div id="faq-answer-${idx}" class="hidden px-6 pb-6 text-slate-500 font-light text-sm sm:text-base leading-relaxed border-t border-slate-100 pt-4">
        ${faq.a}
      </div>
    </div>
  `).join('');

  FAQS.forEach((_, idx) => {
    document.getElementById(`faq-btn-${idx}`)!.addEventListener('click', () => {
      toggleFaq(idx);
    });
  });
}

function toggleFaq(idx: number) {
  const ans = document.getElementById(`faq-answer-${idx}`)!;
  const icon = document.getElementById(`faq-icon-${idx}`)!;
  
  const isHidden = ans.classList.contains('hidden');
  
  // Close all other FAQs first
  FAQS.forEach((_, otherIdx) => {
    if (otherIdx !== idx) {
      document.getElementById(`faq-answer-${otherIdx}`)!.classList.add('hidden');
      const otherIcon = document.getElementById(`faq-icon-${otherIdx}`)!;
      otherIcon.setAttribute('data-lucide', 'plus');
      otherIcon.style.transform = 'rotate(0deg)';
    }
  });

  if (isHidden) {
    ans.classList.remove('hidden');
    icon.setAttribute('data-lucide', 'minus');
    icon.style.transform = 'rotate(180deg)';
  } else {
    ans.classList.add('hidden');
    icon.setAttribute('data-lucide', 'plus');
    icon.style.transform = 'rotate(0deg)';
  }
  
  (window as any).lucide?.createIcons();
}

// 5. COMMERCIAL SAVINGS CALCULATOR MATH & SVG
function initializeCalculator() {
  const empRange = document.getElementById('employees-range') as HTMLInputElement;
  const jarInput = document.getElementById('jar-cost-input') as HTMLInputElement;
  const decBtn = document.getElementById('daily-water-dec')!;
  const incBtn = document.getElementById('daily-water-inc')!;
  
  empRange.addEventListener('input', updateCalculator);
  jarInput.addEventListener('input', updateCalculator);
  
  decBtn.addEventListener('click', () => {
    if (dailyWater > 1) {
      dailyWater -= 0.5;
      document.getElementById('daily-water-val')!.innerText = `${dailyWater}L`;
      updateCalculator();
    }
  });

  incBtn.addEventListener('click', () => {
    if (dailyWater < 5) {
      dailyWater += 0.5;
      document.getElementById('daily-water-val')!.innerText = `${dailyWater}L`;
      updateCalculator();
    }
  });

  // Workplace Install Button Click -> set solution to "cool" and focus contact section
  document.getElementById('calculator-enquire-btn')!.addEventListener('click', () => {
    triggerEnquiry('Kita Cool RO+UV Cooler-Purifier', 'domestic');
  });

  updateCalculator();
}

function updateCalculator() {
  const empRange = document.getElementById('employees-range') as HTMLInputElement;
  const jarInput = document.getElementById('jar-cost-input') as HTMLInputElement;
  const employeesVal = document.getElementById('employees-val')!;
  
  const employees = parseInt(empRange.value);
  employeesVal.innerText = `${employees} Employees`;
  
  const jarCost = parseFloat(jarInput.value) || 80;
  
  const dailyLiters = employees * dailyWater;
  const monthlyJars = Math.ceil((dailyLiters * 25) / 20); // 25 working days
  const currentMonthlyCost = monthlyJars * jarCost;
  const currentYearlyCost = currentMonthlyCost * 12;
  
  // Kita Cool Equivalent Cost Structure (Electricity + Maintenance Filters replace/reconditioning)
  const kitaPowerYearly = Math.ceil(employees * 0.15 * 8 * 250 * 10); // estimate Rs. 10 per unit
  const kitaMaintenanceYearly = 12000; // Rs. 12,000 baseline annually
  const kitaTotalYearly = kitaPowerYearly + kitaMaintenanceYearly;
  
  const yearlySavings = Math.max(0, currentYearlyCost - kitaTotalYearly);
  const jarsSavedYearly = monthlyJars * 12;
  
  // Update UI Figures
  document.getElementById('calc-jar-cost')!.innerText = `₹${currentYearlyCost.toLocaleString('en-IN')}`;
  document.getElementById('calc-kita-cost')!.innerText = `₹${kitaTotalYearly.toLocaleString('en-IN')}`;
  document.getElementById('calc-net-savings')!.innerText = `₹${yearlySavings.toLocaleString('en-IN')}`;
  document.getElementById('calc-plastic-saved')!.innerText = jarsSavedYearly.toLocaleString('en-IN');
  
  // RENDER SVG CHART
  const svgWidth = 500;
  const svgHeight = 220;
  const chartLeft = 60;
  const chartRight = 20;
  const chartTop = 20;
  const chartBottom = 40;
  
  const widthAvailable = svgWidth - chartLeft - chartRight;
  const heightAvailable = svgHeight - chartTop - chartBottom;
  
  const maxSavings = yearlySavings || 100000;
  
  const points = Array.from({ length: 12 }, (_, i) => {
    const x = chartLeft + (i * widthAvailable) / 11;
    const monthSavings = (yearlySavings / 12) * (i + 1);
    const y = chartTop + heightAvailable - (monthSavings / maxSavings) * heightAvailable;
    return { x, y, val: monthSavings };
  });
  
  const pathD = points.length > 0 
    ? `M ${points[0].x} ${points[0].y} ` + points.slice(1).map(p => `L ${p.x} ${p.y}`).join(' ')
    : '';
    
  const areaD = points.length > 0
    ? `${pathD} L ${points[points.length-1].x} ${chartTop + heightAvailable} L ${points[0].x} ${chartTop + heightAvailable} Z`
    : '';
    
  const chartSvg = document.getElementById('chart-svg')!;
  let gridLines = '';
  
  // horizontal grid lines (4 intervals)
  for (let i = 0; i <= 4; i++) {
    const y = chartTop + (heightAvailable * i) / 4;
    const value = maxSavings - (maxSavings * i) / 4;
    gridLines += `
      <line x1="${chartLeft}" y1="${y}" x2="${svgWidth - chartRight}" y2="${y}" stroke="#f1f5f9" stroke-width="1" />
      <text x="${chartLeft - 10}" y="${y + 3}" fill="#94a3b8" font-size="9" text-anchor="end" font-family="sans-serif" font-weight="500">₹${Math.round(value/1000)}k</text>
    `;
  }
  
  // month markings on x-axis
  for (let i = 0; i < 12; i++) {
    const x = chartLeft + (i * widthAvailable) / 11;
    gridLines += `
      <text x="${x}" y="${svgHeight - 15}" fill="#94a3b8" font-size="9" text-anchor="middle" font-family="sans-serif" font-weight="600">M${i+1}</text>
    `;
  }
  
  chartSvg.innerHTML = `
    <!-- Background Area Fill -->
    <path d="${areaD}" fill="url(#chart-area-grad)" opacity="0.12" />
    
    <!-- Axis lines and labels -->
    ${gridLines}
    
    <defs>
      <linearGradient id="chart-area-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#3c3c8c" />
        <stop offset="100%" stop-color="#3c3c8c" stop-opacity="0" />
      </linearGradient>
    </defs>
    
    <!-- Primary Line Path -->
    <path d="${pathD}" fill="none" stroke="#3c3c8c" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
    
    <!-- Nodes / Circle markers -->
    ${points.map((p, idx) => `
      <circle cx="${p.x}" cy="${p.y}" r="4.5" fill="#d97706" stroke="#ffffff" stroke-width="1.5" />
      ${idx === 11 || idx === 5 ? `
        <g class="transition-all duration-300 transform hover:scale-110">
          <rect x="${p.x - 30}" y="${p.y - 25}" width="60" height="17" fill="#3c3c8c" rx="2" />
          <text x="${p.x}" y="${p.y - 13}" fill="#ffffff" font-size="8.5" font-weight="bold" text-anchor="middle" font-family="sans-serif">₹${Math.round(p.val/1000)}k</text>
        </g>
      ` : ''}
    `).join('')}
  `;
}

// 6. FORM PROCESSING SUBMISSIONS
function initializeForms() {
  // A. Free On-Site Water Test Request Form
  const testForm = document.getElementById('water-test-form') as HTMLFormElement;
  const testSuccess = document.getElementById('test-success-container')!;
  const testFormContainer = document.getElementById('test-form-container')!;
  const testSuccessMsg = document.getElementById('test-success-msg')!;
  const testResetBtn = document.getElementById('test-reset-btn')!;
  
  testForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = (document.getElementById('test-name') as HTMLInputElement).value;
    const phoneInput = (document.getElementById('test-phone') as HTMLInputElement).value;
    
    testSuccessMsg.innerHTML = `
      Namaste, <strong>${nameInput || 'Valued Customer'}</strong>. We have registered your water quality evaluation request. Our certified technical officer from Delhi NCR will call you on <strong>${phoneInput}</strong> inside 2 hours to coordinate the on-site visit.
    `;
    
    testFormContainer.classList.add('hidden');
    testSuccess.classList.remove('hidden');
    
    (window as any).lucide?.createIcons();
  });

  testResetBtn.addEventListener('click', () => {
    testForm.reset();
    testSuccess.classList.add('hidden');
    testFormContainer.classList.remove('hidden');
    (window as any).lucide?.createIcons();
  });

  // B. Quick Callback Request Form (Contact Form)
  const callbackForm = document.getElementById('callback-form') as HTMLFormElement;
  const contactSuccess = document.getElementById('contact-success-container')!;
  const contactFormContainer = document.getElementById('contact-form-container')!;
  const contactSuccessMsg = document.getElementById('contact-success-msg')!;
  const contactResetBtn = document.getElementById('contact-reset-btn')!;

  callbackForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const contactName = (document.getElementById('contact-name') as HTMLInputElement).value;
    const contactPhone = (document.getElementById('contact-phone') as HTMLInputElement).value;
    
    contactSuccessMsg.innerHTML = `
      Namaste, <strong>${contactName || 'Valued Customer'}</strong>. We have successfully received your inquiry regarding our advanced purification systems. A Kita Systems corporate technical consultant will review your specifications and contact you on <strong>${contactPhone}</strong> shortly.
    `;

    contactFormContainer.classList.add('hidden');
    contactSuccess.classList.remove('hidden');
    
    (window as any).lucide?.createIcons();
  });

  contactResetBtn.addEventListener('click', () => {
    callbackForm.reset();
    contactSuccess.classList.add('hidden');
    contactFormContainer.classList.remove('hidden');
    (window as any).lucide?.createIcons();
  });
}

// 7. PRODUCT COMPARISON STATE & DRAWER
function initializeCompareSystem() {
  const bar = document.getElementById('compare-sticky-bar')!;
  const closeBtn = document.getElementById('compare-modal-close')!;
  const modalCloseBtn2 = document.getElementById('compare-modal-close-btn')!;
  const modal = document.getElementById('compare-modal')!;
  const clearBtn = document.getElementById('compare-clear-btn')!;
  const launchBtn = document.getElementById('compare-launch-btn')!;
  
  closeBtn.addEventListener('click', () => {
    modal.classList.add('hidden');
  });
  modalCloseBtn2.addEventListener('click', () => {
    modal.classList.add('hidden');
  });

  clearBtn.addEventListener('click', () => {
    compareList.length = 0;
    updateCompareStickyBar();
    renderProductCards();
  });

  launchBtn.addEventListener('click', () => {
    openComparisonModal();
  });
}

(window as any).toggleCompare = function(id: number) {
  const index = compareList.indexOf(id);
  if (index > -1) {
    compareList.splice(index, 1);
  } else {
    if (compareList.length >= 3) {
      alert("You can compare up to 3 products at a time.");
      return;
    }
    compareList.push(id);
  }

  updateCompareStickyBar();
  renderProductCards();
  (window as any).lucide?.createIcons();
};

function updateCompareStickyBar() {
  const bar = document.getElementById('compare-sticky-bar')!;
  const countSpan = document.getElementById('compare-count')!;
  const container = document.getElementById('compare-items-list')!;

  if (compareList.length === 0) {
    bar.classList.add('hidden');
    return;
  }

  bar.classList.remove('hidden');
  countSpan.innerText = compareList.length.toString();

  container.innerHTML = compareList.map(id => {
    const p = PRODUCTS.find(prod => prod.id === id)!;
    return `
      <div class="bg-white/10 border border-white/20 px-3 py-1.5 flex items-center gap-2 text-xs">
        <span class="font-semibold text-slate-100 font-sans truncate max-w-[120px]">${p.title}</span>
        <button onclick="toggleCompare(${p.id})" class="text-white hover:text-brand-gold font-bold transition-colors shrink-0">
          <i data-lucide="x" class="w-3.5 h-3.5"></i>
        </button>
      </div>
    `;
  }).join('');
}

function openComparisonModal() {
  const table = document.getElementById('compare-table')!;
  const modal = document.getElementById('compare-modal')!;

  const items = compareList.map(id => PRODUCTS.find(p => p.id === id)!);

  table.innerHTML = `
    <thead>
      <tr class="bg-brand-primary text-white font-sans text-xs uppercase tracking-widest border-b border-brand-secondary">
        <th class="p-4 border border-brand-secondary">Parameters / Specification</th>
        ${items.map(item => `
          <th class="p-4 border border-brand-secondary">
            <span class="block text-brand-gold text-[10px] font-bold uppercase tracking-widest mb-1">${item.tagline}</span>
            <div class="font-serif text-base font-bold">${item.title}</div>
          </th>
        `).join('')}
      </tr>
    </thead>
    <tbody class="text-xs sm:text-sm text-slate-700 font-light font-medium">
      <tr class="bg-slate-50">
        <td class="p-4 border border-slate-200 font-bold text-brand-primary uppercase tracking-wider text-[10px] font-mono">System Category</td>
        ${items.map(item => `
          <td class="p-4 border border-slate-200">${CATEGORIES.find(c => c.id === item.category)!.name}</td>
        `).join('')}
      </tr>
      <tr>
        <td class="p-4 border border-slate-200 font-bold text-brand-primary uppercase tracking-wider text-[10px] font-mono">Purification Method</td>
        ${items.map(item => `
          <td class="p-4 border border-slate-200">${item.techSpecs.type}</td>
        `).join('')}
      </tr>
      <tr class="bg-slate-50">
        <td class="p-4 border border-slate-200 font-bold text-brand-primary uppercase tracking-wider text-[10px] font-mono">Operating Capacity</td>
        ${items.map(item => `
          <td class="p-4 border border-slate-200">${item.techSpecs.capacity}</td>
        `).join('')}
      </tr>
      <tr>
        <td class="p-4 border border-slate-200 font-bold text-brand-primary uppercase tracking-wider text-[10px] font-mono">Storage Volume</td>
        ${items.map(item => `
          <td class="p-4 border border-slate-200">${item.techSpecs.storage}</td>
        `).join('')}
      </tr>
      <tr class="bg-slate-50">
        <td class="p-4 border border-slate-200 font-bold text-brand-primary uppercase tracking-wider text-[10px] font-mono">Chassis Material</td>
        ${items.map(item => `
          <td class="p-4 border border-slate-200">${item.techSpecs.material}</td>
        `).join('')}
      </tr>
      <tr>
        <td class="p-4 border border-slate-200 font-bold text-brand-primary uppercase tracking-wider text-[10px] font-mono">Physical Dimensions</td>
        ${items.map(item => `
          <td class="p-4 border border-slate-200">${item.techSpecs.dimensions}</td>
        `).join('')}
      </tr>
      <tr class="bg-slate-50">
        <td class="p-4 border border-slate-200 font-bold text-brand-primary uppercase tracking-wider text-[10px] font-mono">Ideal Inlet TDS</td>
        ${items.map(item => `
          <td class="p-4 border border-slate-200">${item.techSpecs.idealTds}</td>
        `).join('')}
      </tr>
      <tr>
        <td class="p-4 border border-slate-200 font-bold text-brand-primary uppercase tracking-wider text-[10px] font-mono">Core Characteristics</td>
        ${items.map(item => `
          <td class="p-4 border border-slate-200">${item.techSpecs.features}</td>
        `).join('')}
      </tr>
      <tr class="bg-slate-50">
        <td class="p-4 border border-slate-200 font-bold text-brand-primary uppercase tracking-wider text-[10px] font-mono">Warranty Protection</td>
        ${items.map(item => `
          <td class="p-4 border border-slate-200">${item.techSpecs.warranty}</td>
        `).join('')}
      </tr>
      <tr>
        <td class="p-4 border border-slate-200 font-bold text-brand-primary uppercase tracking-wider text-[10px] font-mono">Action</td>
        ${items.map(item => `
          <td class="p-4 border border-slate-200">
            <button onclick="triggerEnquiry('${item.title}', '${item.category}')" class="bg-brand-primary hover:bg-brand-secondary text-white py-2 px-4 text-[10px] font-bold uppercase tracking-widest transition-colors cursor-pointer w-full text-center">
              Request Quote
            </button>
          </td>
        `).join('')}
      </tr>
    </tbody>
  `;

  modal.classList.remove('hidden');
  (window as any).lucide?.createIcons();
}

// SHARED INTERACTIVE TRIGGER FOR ENQUIRY (Focus and prepopulate contact callback form)
function triggerEnquiry(title: string, category: string) {
  // Hide details modal if open
  document.getElementById('details-modal')!.classList.add('hidden');
  // Hide compare modal if open
  document.getElementById('compare-modal')!.classList.add('hidden');
  
  // Set solution in select box
  const selectBox = document.getElementById('contact-solution') as HTMLSelectElement;
  const titleLower = title.toLowerCase();
  
  if (titleLower.includes('cool')) {
    selectBox.value = 'cool';
  } else if (titleLower.includes('ionizer')) {
    selectBox.value = 'ionizer';
  } else if (titleLower.includes('domestic')) {
    selectBox.value = 'domestic';
  } else if (category === 'industrial') {
    selectBox.value = 'industrial';
  } else {
    selectBox.value = 'stainless';
  }

  // Prepopulate message box
  const msgBox = document.getElementById('contact-message') as HTMLTextAreaElement;
  msgBox.value = `Namaste, I am interested in custom specifications, pricing, and on-site delivery for: "${title}". Please have a system engineer call me back.`;

  // Scroll to contact form
  document.getElementById('contact')!.scrollIntoView({ behavior: 'smooth' });

  // Focus contact name input
  setTimeout(() => {
    document.getElementById('contact-name')!.focus();
  }, 800);
}
(window as any).triggerEnquiry = triggerEnquiry;
