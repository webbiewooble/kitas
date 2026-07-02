/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Droplet, ShieldCheck, Leaf, Play, Phone, Mail, MapPin, 
  Menu, X, ArrowRight, CheckCircle2, ChevronRight, 
  Facebook, Twitter, Instagram, Linkedin, Activity,
  Globe, BarChart3, Settings, HelpCircle, Sparkles, Award
} from 'lucide-react';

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
    tagline: "First of its Kind in India",
    desc: "Combines RO, UV, and alkaline purification with built-in high-efficiency cooling and storage. Designed specifically for Indian workplace demands.",
    specs: ["7-Stage purification", "Fully stainless steel body", "Anti-overflow electronic stop", "High-efficiency cooling"],
    img: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&q=80&w=600",
    status: "Available Now"
  },
  {
    id: 2,
    category: 'ionizers',
    title: "Euphoria Alkaline Ionizer",
    tagline: "Premium Antioxidant Hydration",
    desc: "Advanced water ionizer transforming ordinary drinking water into rich, premium alkaline water. Features 7 Solid Hybrid Plates with E-Cell Titanium coated with Platinum.",
    specs: ["7 Platinum-Titanium Plates", "3 Levels of Alkaline Water", "2 Levels of Acidic Water", "Designed for Indian Water"],
    img: "https://images.unsplash.com/photo-1548811579-017fc2a7268b?auto=format&fit=crop&q=80&w=600",
    status: "Available Now"
  },
  {
    id: 3,
    category: 'domestic',
    title: "Kita Domestic Water Purifier",
    tagline: "Compact, Stylish & Incredibly Powerful",
    desc: "State-of-the-art domestic RO systems engineered to eliminate modern chemical contaminants, pesticide residues, and pathogens.",
    specs: ["Multi-stage RO+UV+UF", "Mineral enrichment", "Compact space-saving design", "Food-grade storage tank"],
    img: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=600",
    status: "Available Now"
  },
  {
    id: 4,
    category: 'industrial',
    title: "Sand Filters Collection",
    tagline: "High Flow Rates & Durability",
    desc: "Effectively removes suspended particles, dirt, rust, and physical impurities. Built with durable stainless steel vessels.",
    specs: ["Stainless Steel Vessel", "Automatic Backwash options", "High-capacity operation", "Zero toxic plastic contact"],
    img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=600",
    status: "Coming Soon"
  },
  {
    id: 5,
    category: 'industrial',
    title: "Carbon Filters Collection",
    tagline: "Odour & Organic Adsorption",
    desc: "Advanced activated carbon media designed to adsorb chlorine, volatile organic compounds (VOCs), and pesticides, improving taste.",
    specs: ["High-grade activated carbon", "Stainless steel shell", "Improves taste and color", "Low maintenance design"],
    img: "https://images.unsplash.com/photo-1542332213-9b5a5a3f8c4e?auto=format&fit=crop&q=80&w=600",
    status: "Coming Soon"
  },
  {
    id: 6,
    category: 'industrial',
    title: "Water Softeners Collection",
    tagline: "Appliance & Pipe Protection",
    desc: "Protect your appliances, piping, and skin from the harsh effects of hard water. Advanced ion exchange resin technology.",
    specs: ["Stainless steel construction", "Precise calcium & magnesium removal", "Automatic regeneration", "User-friendly control valve"],
    img: "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?auto=format&fit=crop&q=80&w=600",
    status: "Coming Soon"
  },
  {
    id: 7,
    category: 'industrial',
    title: "Iron Filters Collection",
    tagline: "Perfect for Indian Well Water",
    desc: "Prevent rust staining and plumbing clogs with robust iron and manganese filtration, perfect for deep borewell and well water.",
    specs: ["High-efficiency oxidation media", "Stainless steel structure", "Banish metallic taste", "Automatic backwash cycle"],
    img: "https://images.unsplash.com/photo-1470075801209-17f9ec0cada6?auto=format&fit=crop&q=80&w=600",
    status: "Coming Soon"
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
    bgImage: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=800"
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

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [activeKitaCoolTab, setActiveKitaCoolTab] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const filteredProducts = selectedCategory === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-brand-light text-slate-800 font-sans selection:bg-brand-gold/30 selection:text-brand-primary">
      
      {/* Top Banner Contact Bar */}
      <div className="bg-brand-primary text-white py-2.5 px-6 border-b border-brand-secondary text-xs sm:text-sm tracking-wide relative z-50">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <span className="flex items-center gap-1 text-brand-accent">
              <span className="inline-block w-2 h-2 rounded-full bg-brand-gold animate-ping"></span>
              Trusted by Indian Families
            </span>
            <span className="hidden md:inline text-slate-300">|</span>
            <a href="tel:18002701121" className="flex items-center gap-1.5 hover:text-brand-gold transition-colors font-semibold">
              <Phone className="w-3.5 h-3.5" /> Toll Free: 18002701121
            </a>
            <span className="hidden md:inline text-slate-300">|</span>
            <a href="tel:+919289043483" className="flex items-center gap-1.5 hover:text-brand-gold transition-colors font-semibold">
              Mobile: +91 9289043483
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a href="mailto:support@kitasystems.com" className="flex items-center gap-1.5 hover:text-brand-gold transition-colors">
              <Mail className="w-3.5 h-3.5" /> support@kitasystems.com
            </a>
          </div>
        </div>
      </div>

      {/* Main Header / Navigation */}
      <header className="sticky top-0 bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100 z-40 py-4 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3 group">
            <img src="/logo-1.png" alt="Kita Water Logo" className="h-12 w-auto transition-transform duration-300 group-hover:scale-105" />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <a href="#home" className="text-sm font-bold tracking-widest uppercase text-brand-primary hover:text-brand-gold transition-colors">Home</a>
            <a href="#story" className="text-sm font-bold tracking-widest uppercase text-brand-primary hover:text-brand-gold transition-colors">Our Story</a>
            <a href="#products" className="text-sm font-bold tracking-widest uppercase text-brand-primary hover:text-brand-gold transition-colors">Products</a>
            <a href="#technology" className="text-sm font-bold tracking-widest uppercase text-brand-primary hover:text-brand-gold transition-colors">Technology</a>
            <a href="#contact" className="text-sm font-bold tracking-widest uppercase text-brand-primary hover:text-brand-gold transition-colors">Contact</a>
            
            <a 
              href="#contact" 
              className="bg-brand-primary text-white border-2 border-brand-primary hover:bg-transparent hover:text-brand-primary px-6 py-2.5 rounded-none text-xs font-bold uppercase tracking-widest transition-all duration-300"
            >
              Enquire Now
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 text-brand-primary hover:text-brand-gold transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-slate-200 overflow-hidden"
            >
              <div className="px-6 py-6 flex flex-col gap-4">
                <a href="#home" onClick={() => setMobileMenuOpen(false)} className="text-brand-primary font-bold text-lg border-b border-slate-50 pb-2">Home</a>
                <a href="#story" onClick={() => setMobileMenuOpen(false)} className="text-brand-primary font-bold text-lg border-b border-slate-50 pb-2">Our Story</a>
                <a href="#products" onClick={() => setMobileMenuOpen(false)} className="text-brand-primary font-bold text-lg border-b border-slate-50 pb-2">Products</a>
                <a href="#technology" onClick={() => setMobileMenuOpen(false)} className="text-brand-primary font-bold text-lg border-b border-slate-50 pb-2">Technology</a>
                <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-brand-primary font-bold text-lg border-b border-slate-50 pb-2">Contact</a>
                <a 
                  href="#contact" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="bg-brand-primary text-white text-center py-3.5 rounded-none text-sm font-bold uppercase tracking-widest mt-2 block border-2 border-brand-primary"
                >
                  Enquire Now
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Slider Section */}
      <section id="home" className="relative h-[650px] lg:h-[750px] overflow-hidden bg-brand-dark">
        {/* Mandala Indian-Aesthetic Pattern Overlay */}
        <div className="absolute inset-0 bg-mandala-pattern z-10 pointer-events-none mix-blend-screen opacity-10"></div>
        
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.43, 0.13, 0.23, 0.96] }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/95 via-brand-dark/60 to-transparent z-10" />
            <img src={SLIDES[currentSlide].image} alt={SLIDES[currentSlide].title} className="w-full h-full object-cover" />
            
            <div className="absolute inset-0 z-20 flex items-center">
              <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
                <motion.div 
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                  className="max-w-3xl"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-0.5 bg-brand-gold"></div>
                    <span className="text-brand-gold font-bold tracking-widest uppercase text-xs sm:text-sm">
                      KITA Systems India Pvt. Ltd.
                    </span>
                  </div>
                  <h1 className="font-serif text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 leading-[1.15]">
                    {SLIDES[currentSlide].title}
                  </h1>
                  <p className="text-base sm:text-lg lg:text-xl text-brand-light/90 mb-10 leading-relaxed font-light max-w-2xl">
                    {SLIDES[currentSlide].subtitle}
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <a href="#products" className="bg-brand-gold hover:bg-amber-600 text-white px-8 py-3.5 rounded-none font-bold uppercase tracking-widest text-xs sm:text-sm transition-all duration-300 shadow-lg flex items-center gap-2 group">
                      Explore Solutions
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                    </a>
                    <a href="#story" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-brand-dark px-8 py-3.5 rounded-none font-bold uppercase tracking-widest text-xs sm:text-sm transition-all duration-300">
                      Our Legacy
                    </a>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Slide Indicators */}
        <div className="absolute bottom-10 left-0 w-full z-30">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 flex gap-3">
            {SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className="py-2 group"
                aria-label={`Go to slide ${idx + 1}`}
              >
                <div className={`h-1.5 transition-all duration-500 rounded-none ${
                  idx === currentSlide ? 'w-12 bg-brand-gold' : 'w-6 bg-white/30 group-hover:bg-white/60'
                }`} />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Introduction Story Section */}
      <section id="story" className="py-24 bg-white relative overflow-hidden">
        <div className="absolute right-0 top-0 w-1/3 h-full bg-mandala-pattern opacity-[0.04] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            
            {/* Story Image / Graphical Block */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative border-l-4 border-brand-gold pl-2 pb-2">
                <div className="aspect-[4/5] overflow-hidden bg-brand-light relative shadow-xl">
                  <img 
                    src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=1000" 
                    alt="Kita Systems Manufacturing" 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-brand-primary/10 mix-blend-multiply"></div>
                </div>
                {/* Floating Badge */}
                <div className="absolute -bottom-6 -right-6 bg-brand-primary text-white p-6 shadow-2xl border border-brand-secondary">
                  <div className="font-serif text-4xl text-brand-gold font-bold">10+</div>
                  <div className="text-[10px] tracking-widest uppercase font-bold text-slate-300">Years of Integrity</div>
                </div>
              </div>
            </motion.div>

            {/* Story Text Block */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-7"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-brand-gold font-bold tracking-widest uppercase text-xs sm:text-sm">
                  Welcome to KITA Systems India
                </span>
                <div className="w-10 h-px bg-brand-gold"></div>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-primary mb-8 leading-tight">
                KITA is Japanese for "happiness." It's not a tagline — it's the standard we hold every product to.
              </h2>
              
              <div className="space-y-6 text-slate-600 font-light text-base sm:text-lg leading-relaxed">
                <p>
                  We didn't start as a manufacturer. Over ten years ago, Kita began as a supplier of water treatment spare parts — the unglamorous, behind-the-scenes work that keeps other people's systems running. That work put us in close contact with industry leaders like <strong className="font-semibold text-brand-primary">Nasaka (Okaya), Blue Mount, Bluebird, and Hindware</strong>, and it gave us a front-row seat to how water treatment equipment is actually built.
                </p>
                <p className="border-l-2 border-brand-gold pl-4 italic text-brand-primary/90">
                  What we saw convinced us we could build it better. So we did.
                </p>
                <p>
                  Today, Kita Systems designs and manufactures water treatment solutions engineered to cut recurring costs and increase output — starting with a decision almost no one else in the market has made: <strong className="font-semibold text-brand-primary">building our water softeners and sand filters with stainless steel vessels</strong> instead of plastic or FRP. It's the only fully developed product of its kind available in India, and the water it treats is non-toxic by design.
                </p>
                <p>
                  We didn't stop at water. Our in-house team of engineers and industry veterans has gone on to build home appliances aimed at the same goal that started this company — making everyday life a little easier, a little healthier, and a little happier.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Kita Cool Interactive Section */}
      <section id="why-kitacool" className="py-24 bg-gradient-to-br from-brand-primary to-[#0c162b] text-white relative overflow-hidden">
        {/* Abstract visual background elements */}
        <div className="absolute inset-0 bg-mandala-pattern opacity-[0.04] pointer-events-none"></div>
        <div className="absolute -left-32 -top-32 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -right-32 -bottom-32 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          
          {/* Section Header */}
          <div className="max-w-3xl mb-16">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-brand-gold font-bold tracking-widest uppercase text-xs sm:text-sm">
                A New Standard For Workplace Water
              </span>
              <div className="w-10 h-px bg-brand-gold"></div>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Why Kita Cool
            </h2>
            <p className="text-slate-300 font-light text-base sm:text-lg max-w-2xl">
              The Kita Cool RO+UV storage water cooler-purifier is not just a new feature set. It's a different standard for what a workplace water solution should do.
            </p>
          </div>

          {/* Interactive Feature Tabs & Content Card */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            
            {/* Left Side: Navigation Tabs */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              {KITA_COOL_PILLARS.map((pillar, idx) => (
                <button
                  key={pillar.id}
                  onClick={() => setActiveKitaCoolTab(idx)}
                  className={`w-full text-left p-6 border-l-4 transition-all duration-300 flex items-start gap-4 ${
                    activeKitaCoolTab === idx
                      ? "bg-white/5 border-brand-gold shadow-md"
                      : "border-transparent hover:bg-white/5 hover:border-slate-500/30"
                  }`}
                >
                  <span className={`font-mono text-sm font-bold tracking-widest ${
                    activeKitaCoolTab === idx ? "text-brand-gold" : "text-slate-400"
                  }`}>
                    {pillar.number}
                  </span>
                  <div>
                    <h3 className={`font-serif text-lg sm:text-xl font-bold mb-1 ${
                      activeKitaCoolTab === idx ? "text-white" : "text-slate-300"
                    }`}>
                      {pillar.title}
                    </h3>
                    <p className="text-slate-400 text-xs sm:text-sm font-light line-clamp-1 font-sans">
                      {pillar.short}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            {/* Right Side: Animated Detailed Content Display Card */}
            <div className="lg:col-span-7 flex">
              <div className="bg-white/5 border border-slate-700/50 p-8 sm:p-12 w-full flex flex-col justify-between relative overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeKitaCoolTab}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.4 }}
                    className="space-y-8 flex flex-col justify-between h-full"
                  >
                    <div>
                      {/* Top Decorative Tag & Number */}
                      <div className="flex justify-between items-center mb-6">
                        <span className="text-brand-gold text-[10px] font-bold uppercase tracking-widest px-3 py-1 bg-brand-gold/10 inline-block border border-brand-gold/20 font-sans">
                          {KITA_COOL_PILLARS[activeKitaCoolTab].short}
                        </span>
                        <span className="font-mono text-3xl font-bold text-slate-500/50">
                          {KITA_COOL_PILLARS[activeKitaCoolTab].number}
                        </span>
                      </div>

                      {/* Heading */}
                      <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight">
                        {KITA_COOL_PILLARS[activeKitaCoolTab].title}
                      </h3>

                      {/* Description */}
                      <div className="space-y-4 text-slate-300 font-light text-base sm:text-lg leading-relaxed font-sans">
                        <p>{KITA_COOL_PILLARS[activeKitaCoolTab].desc}</p>
                        {KITA_COOL_PILLARS[activeKitaCoolTab].subDesc && (
                          <p className="border-l-2 border-brand-gold pl-4 italic text-brand-gold/90 text-sm sm:text-base">
                            {KITA_COOL_PILLARS[activeKitaCoolTab].subDesc}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Features checklist or Specs Grid */}
                    <div className="border-t border-slate-700/50 pt-8 mt-8">
                      <h4 className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-4 font-mono">
                        Key Performance Indicators:
                      </h4>
                      <div className="grid sm:grid-cols-3 gap-4">
                        {KITA_COOL_PILLARS[activeKitaCoolTab].specs.map((spec, sIdx) => (
                          <div key={sIdx} className="bg-[#122244] border border-slate-700/30 p-4 relative group hover:border-brand-gold/30 transition-colors duration-300">
                            <CheckCircle2 className="w-5 h-5 text-brand-gold mb-2" />
                            <p className="text-xs font-semibold text-slate-200 leading-tight font-sans">
                              {spec}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Core Technology Spotlight (Kita Cool & Ionizer) */}
      <section id="technology" className="py-24 bg-brand-light relative border-t border-b border-slate-200/60">
        <div className="absolute inset-0 bg-mandala-pattern opacity-[0.03] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-brand-gold font-bold tracking-widest uppercase text-sm block mb-3">
              Technical Pioneers
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-brand-primary mb-6">
              Engineered for Real Water, Not Lab Water.
            </h2>
            <div className="w-16 h-1 bg-brand-gold mx-auto mb-6"></div>
            <p className="text-slate-600 font-light text-lg">
              Our advanced 7-stage purification process is built to handle what actually comes out of Indian taps and borewells: high TDS, heavy metals, hardness, and hidden pathogens.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            
            {/* Kita Cool Highlight Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white border border-slate-200 p-8 sm:p-12 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start gap-4 mb-6">
                  <div>
                    <span className="bg-brand-gold/10 text-brand-gold text-xs font-bold uppercase tracking-widest px-3 py-1 inline-block mb-3">
                      First of Its Kind in India
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-brand-primary">
                      Kita Cool RO+UV Cooler-Purifier
                    </h3>
                  </div>
                  <Award className="text-brand-gold w-10 h-10 shrink-0" />
                </div>
                <p className="text-slate-600 font-light mb-8 leading-relaxed">
                  The Kita Cool storage water cooler-purifier combines RO, UV, and alkaline purification with built-in cooling and storage — a combination that, until now, hasn't existed in the Indian market in one single workspace-optimized unit.
                </p>
                
                <div className="space-y-4 mb-8">
                  <div className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                    <span className="text-slate-700 text-sm"><strong className="font-semibold text-brand-primary">Stainless Steel Body:</strong> Reduces corrosion, extends system life, and meets strict hygienic guidelines.</span>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                    <span className="text-slate-700 text-sm"><strong className="font-semibold text-brand-primary">Electronic Shut-off:</strong> Water flow is electronically stopped if the purified tank is full to prevent overflow.</span>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                    <span className="text-slate-700 text-sm"><strong className="font-semibold text-brand-primary">High-Grade Modules:</strong> Components sized for real continuous demand, preventing scale build-up when heated.</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-6">
                <a href="#contact" className="text-brand-primary font-bold uppercase tracking-widest text-xs flex items-center gap-2 hover:text-brand-gold transition-colors">
                  Request Specifications <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

            {/* Euphoria Ionizer Highlight Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="bg-white border border-slate-200 p-8 sm:p-12 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start gap-4 mb-6">
                  <div>
                    <span className="bg-brand-primary/10 text-brand-primary text-xs font-bold uppercase tracking-widest px-3 py-1 inline-block mb-3">
                      Alkaline Ionic Water
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-brand-primary">
                      Euphoria Alkaline Ionizer
                    </h3>
                  </div>
                  <Sparkles className="text-brand-gold w-10 h-10 shrink-0" />
                </div>
                <p className="text-slate-600 font-light mb-8 leading-relaxed">
                  Transform ordinary tap water into medical-grade, antioxidant-rich alkaline water. Designed specifically to handle challenging Indian water parameters and provide optimal wellness hydration.
                </p>
                
                <div className="space-y-4 mb-8">
                  <div className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                    <span className="text-slate-700 text-sm"><strong className="font-semibold text-brand-primary">7 Solid Hybrid Plates:</strong> E-Cell Titanium coated with Platinum for flawless performance.</span>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                    <span className="text-slate-700 text-sm"><strong className="font-semibold text-brand-primary">Multi-Level Control:</strong> Provides 3 levels of healthy alkaline water and 2 levels of safe acidic water.</span>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                    <span className="text-slate-700 text-sm"><strong className="font-semibold text-brand-primary">Detoxification:</strong> Powerful properties that hydrate, energize, revitalize, and slow aging.</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-6">
                <a href="#contact" className="text-brand-primary font-bold uppercase tracking-widest text-xs flex items-center gap-2 hover:text-brand-gold transition-colors">
                  Request Specifications <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Video Demonstration Section */}
      <section className="py-24 bg-brand-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-mandala-pattern opacity-10"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-brand-gold font-bold tracking-widest uppercase text-sm block mb-3">
              Precision Manufacturing
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold">
              Watch Our Stainless Steel Process
            </h2>
            <p className="text-slate-300 font-light mt-4">
              Take a virtual tour of our precision-engineered water purification products and professional installations.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-video border-4 border-brand-gold shadow-2xl overflow-hidden cursor-pointer group"
            >
              <img 
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1200" 
                alt="Water treatment manufacturing process" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-brand-dark/40 flex items-center justify-center group-hover:bg-brand-dark/30 transition-all duration-300">
                <div className="w-20 h-20 bg-brand-gold hover:bg-amber-500 text-white flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110 border border-white/20">
                  <Play className="w-8 h-8 fill-current ml-1" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Comprehensive Product Catalog / Collections Section */}
      <section id="products" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <span className="text-brand-gold font-bold tracking-widest uppercase text-sm block mb-3">
                Complete Catalog
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-primary">
                Advanced Treatment Range
              </h2>
            </div>
            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-5 py-2.5 text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                    selectedCategory === cat.id 
                      ? 'bg-brand-primary text-white border-2 border-brand-primary' 
                      : 'bg-slate-50 text-brand-primary hover:bg-slate-100 border-2 border-slate-200'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="border border-slate-200 bg-slate-50 p-6 flex flex-col justify-between group hover:border-brand-primary/50 transition-all duration-300 relative"
                >
                  {product.status === "Coming Soon" && (
                    <span className="absolute top-4 right-4 bg-brand-gold text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 z-10">
                      Coming Soon
                    </span>
                  )}
                  
                  <div>
                    <div className="aspect-[4/3] overflow-hidden bg-white mb-6 border border-slate-200 relative">
                      <img 
                        src={product.img} 
                        alt={product.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700" 
                      />
                      <div className="absolute inset-0 bg-brand-primary/10 mix-blend-multiply"></div>
                    </div>
                    
                    <span className="text-brand-gold text-[10px] font-bold tracking-widest uppercase block mb-1">
                      {product.tagline}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-brand-primary mb-3">
                      {product.title}
                    </h3>
                    <p className="text-slate-600 font-light text-sm mb-6 leading-relaxed">
                      {product.desc}
                    </p>
                    
                    <ul className="space-y-2 mb-8">
                      {product.specs.map((spec, i) => (
                        <li key={i} className="flex items-center gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-slate-200 pt-6">
                    {product.status === "Coming Soon" ? (
                      <a href="#contact" className="text-slate-500 font-bold uppercase tracking-widest text-xs flex items-center gap-1 hover:text-brand-gold transition-colors">
                        Notify When Available <ChevronRight className="w-4 h-4" />
                      </a>
                    ) : (
                      <a href="#contact" className="text-brand-primary font-bold uppercase tracking-widest text-xs flex items-center gap-1 hover:text-brand-gold transition-colors">
                        Get Pricing details <ChevronRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* Frequently Asked Questions Section */}
      <section className="py-24 bg-brand-light border-t border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-brand-gold font-bold tracking-widest uppercase text-xs sm:text-sm block mb-3">
              Help & Information
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-primary">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <div key={idx} className="border border-slate-200 bg-white">
                <button
                  className="w-full flex justify-between items-center p-6 text-left font-serif font-semibold text-lg text-brand-primary hover:text-brand-gold transition-colors"
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                >
                  <span>{faq.q}</span>
                  <ChevronRight className={`w-5 h-5 text-brand-gold transition-transform duration-300 ${activeFaq === idx ? 'rotate-90' : ''}`} />
                </button>
                <AnimatePresence initial={false}>
                  {activeFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="p-6 pt-0 text-slate-600 font-light text-sm leading-relaxed border-t border-slate-50">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section / Form */}
      <section id="contact" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-16">
            
            {/* Contact Details Column */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-brand-gold font-bold tracking-widest uppercase text-xs sm:text-sm">
                  Get in Touch
                </span>
                <div className="w-10 h-px bg-brand-gold"></div>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-primary mb-8">
                Consult With Our Water Experts
              </h2>
              <p className="text-slate-600 font-light mb-10 leading-relaxed text-base sm:text-lg">
                Have questions about our domestic water coolers, alkaline ionizer machines, or custom stainless steel industrial treatments? Reach out to our specialized engineering team today.
              </p>

              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 bg-slate-50 flex items-center justify-center border border-slate-200">
                    <MapPin className="w-5 h-5 text-brand-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-primary text-sm tracking-wide uppercase">Head Office & Factory</h4>
                    <p className="text-slate-600 text-sm font-light mt-1 leading-relaxed">
                      E-1/255, Khasra No 106 Pusta 41/2,<br />
                      Sonia Vihar Karawal, Near Radha Swami Sabhapur,<br />
                      Delhi, India
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 bg-slate-50 flex items-center justify-center border border-slate-200">
                    <Phone className="w-5 h-5 text-brand-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-primary text-sm tracking-wide uppercase">Connect Directly</h4>
                    <p className="text-slate-600 text-sm font-light mt-1">
                      Mobile: +91 9289043483<br />
                      Toll Free: 18002701121
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 bg-slate-50 flex items-center justify-center border border-slate-200">
                    <Mail className="w-5 h-5 text-brand-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-primary text-sm tracking-wide uppercase">Electronic Support</h4>
                    <p className="text-slate-600 text-sm font-light mt-1">
                      support@kitasystems.com
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Consultation Form */}
            <div className="lg:col-span-7 bg-brand-light p-8 sm:p-12 border border-slate-200">
              <h3 className="font-serif text-2xl font-bold text-brand-primary mb-6">
                Request a Quick Callback
              </h3>
              <form onSubmit={(e) => { e.preventDefault(); alert("Namaste! We have received your inquiry. An expert will call you shortly."); }} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-brand-primary mb-2">Your Name *</label>
                    <input type="text" required className="w-full bg-white border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:border-brand-primary" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-brand-primary mb-2">Phone Number *</label>
                    <input type="tel" required className="w-full bg-white border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:border-brand-primary" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-brand-primary mb-2">Email Address</label>
                  <input type="email" className="w-full bg-white border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:border-brand-primary" />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-brand-primary mb-2">Solution Required *</label>
                  <select required className="w-full bg-white border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:border-brand-primary">
                    <option value="">Select a System</option>
                    <option value="cool">Kita Cool RO+UV Cooler-Purifier</option>
                    <option value="ionizer">Euphoria Alkaline Water Ionizer</option>
                    <option value="domestic">Domestic Water Purifier</option>
                    <option value="industrial">Industrial Water Purifiers / Pre-filtration</option>
                    <option value="stainless">Stainless Steel Custom Treatments</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-brand-primary mb-2">Your Message / Inquiry</label>
                  <textarea rows={4} className="w-full bg-white border border-slate-300 p-4 text-sm focus:outline-none focus:border-brand-primary"></textarea>
                </div>

                <button type="submit" className="w-full bg-brand-primary hover:bg-brand-secondary text-white py-4 font-bold uppercase tracking-widest text-xs transition-colors duration-300">
                  Submit Inquiry
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* Professional Footer */}
      <footer className="bg-brand-dark text-slate-300 pt-24 pb-12 relative overflow-hidden border-t-4 border-brand-gold">
        <div className="absolute inset-0 bg-mandala-pattern opacity-[0.03] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 mb-16">
            
            {/* Brand block */}
            <div className="lg:col-span-5">
              <img src="/logo-1.png" alt="Kita Systems Logo" className="h-14 w-auto filter brightness-0 invert opacity-90 mb-6" />
              <p className="text-slate-400 font-light text-sm leading-relaxed max-w-sm">
                Kita Systems India Pvt. Ltd. specializes in powerful alkaline water ionizers, water coolers, and a wide range of domestic and industrial water treatment systems. KITA represents direction, guidestar leadership, and uncompromising water purity.
              </p>
              
              <div className="flex gap-3 mt-8">
                <a href="#" className="w-10 h-10 border border-slate-800 flex items-center justify-center hover:bg-brand-gold hover:border-brand-gold hover:text-white transition-all duration-300"><Facebook className="w-4 h-4" /></a>
                <a href="#" className="w-10 h-10 border border-slate-800 flex items-center justify-center hover:bg-brand-gold hover:border-brand-gold hover:text-white transition-all duration-300"><Twitter className="w-4 h-4" /></a>
                <a href="#" className="w-10 h-10 border border-slate-800 flex items-center justify-center hover:bg-brand-gold hover:border-brand-gold hover:text-white transition-all duration-300"><Instagram className="w-4 h-4" /></a>
                <a href="#" className="w-10 h-10 border border-slate-800 flex items-center justify-center hover:bg-brand-gold hover:border-brand-gold hover:text-white transition-all duration-300"><Linkedin className="w-4 h-4" /></a>
              </div>
            </div>

            {/* Links block */}
            <div className="lg:col-span-3">
              <h4 className="font-serif text-white text-lg font-bold mb-6 relative pb-3 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-8 after:h-px after:bg-brand-gold">
                Solutions Collection
              </h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#products" className="text-slate-400 hover:text-brand-gold transition-colors font-light">Water Ionizer Machines</a></li>
                <li><a href="#products" className="text-slate-400 hover:text-brand-gold transition-colors font-light">Sand Filters Collection</a></li>
                <li><a href="#products" className="text-slate-400 hover:text-brand-gold transition-colors font-light">Carbon Filters Collection</a></li>
                <li><a href="#products" className="text-slate-400 hover:text-brand-gold transition-colors font-light">Iron Filters Collection</a></li>
                <li><a href="#products" className="text-slate-400 hover:text-brand-gold transition-colors font-light">Water Softeners Collection</a></li>
                <li><a href="#products" className="text-slate-400 hover:text-brand-gold transition-colors font-light">Stainless Steel Treatments</a></li>
              </ul>
            </div>

            {/* Contact details */}
            <div className="lg:col-span-4">
              <h4 className="font-serif text-white text-lg font-bold mb-6 relative pb-3 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-8 after:h-px after:bg-brand-gold">
                Namaste & Welcome
              </h4>
              <ul className="space-y-4 text-sm font-light text-slate-400">
                <li className="flex gap-3">
                  <MapPin className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                  <span>E-1/255, Khasra No 106 Pusta 41/2, Sonia Vihar Karawal, Near Radha Swami Sabhapur, Delhi</span>
                </li>
                <li className="flex gap-3 items-center">
                  <Phone className="w-5 h-5 text-brand-gold shrink-0" />
                  <span>+91 9289043483 | 18002701121</span>
                </li>
                <li className="flex gap-3 items-center">
                  <Mail className="w-5 h-5 text-brand-gold shrink-0" />
                  <span>support@kitasystems.com</span>
                </li>
              </ul>
            </div>

          </div>

          <div className="border-t border-slate-850 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 tracking-wider uppercase font-light">
            <p>&copy; {new Date().getFullYear()} KITA Systems India Private Limited. All Rights Reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-brand-gold transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-brand-gold transition-colors">Terms of Use</a>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
