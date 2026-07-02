/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Droplet, ShieldCheck, Leaf, Play, Phone, Mail, MapPin, 
  Menu, X, ArrowRight, CheckCircle2, ChevronRight, 
  Facebook, Twitter, Instagram, Linkedin 
} from 'lucide-react';

const SLIDES = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&q=80&w=2000",
    title: "The Essence of Purity",
    subtitle: "Advanced water treatment solutions bringing safe, refreshing water to your home, inspired by nature's perfection."
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&q=80&w=2000",
    title: "Industrial Excellence",
    subtitle: "Scalable purification engineering for commercial needs, delivering uncompromising quality and performance."
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1536939459926-301728717817?auto=format&fit=crop&q=80&w=2000",
    title: "A Sustainable Tomorrow",
    subtitle: "Eco-conscious treatment methods designed to preserve every drop while protecting our environment."
  }
];

const SOLUTIONS = [
  {
    id: 1,
    title: "Residential Systems",
    desc: "Premium whole-house filtration bringing pristine, pure water to every tap in your family's home.",
    icon: <Droplet className="w-8 h-8 text-brand-gold" />,
    img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 2,
    title: "Commercial Plants",
    desc: "High-capacity reverse osmosis and softening solutions engineered for businesses and large facilities.",
    icon: <ShieldCheck className="w-8 h-8 text-brand-gold" />,
    img: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 3,
    title: "Eco-Wastewater",
    desc: "Robust treatment plants designed for strict compliance and sustainable environmental reuse.",
    icon: <Leaf className="w-8 h-8 text-brand-gold" />,
    img: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&q=80&w=600"
  }
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-500 border-b ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-4 border-slate-200' : 'bg-white py-6 border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img src="/logo-1.png" alt="Kita Water Logo" className="h-12 w-auto" />
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-10">
          {['Home', 'Why Us', 'Solutions', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(' ', '-')}`}
              className="text-sm font-semibold tracking-widest uppercase text-brand-primary hover:text-brand-gold transition-colors duration-300"
            >
              {item}
            </a>
          ))}
          <button className="bg-brand-primary text-white border-2 border-brand-primary hover:bg-white hover:text-brand-primary px-8 py-3 rounded-none text-sm font-bold uppercase tracking-widest transition-all duration-300 shadow-sm">
            Enquire Now
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden p-2 text-brand-primary"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-slate-200 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {['Home', 'Why Us', 'Solutions', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                  className="text-brand-primary font-serif text-xl py-2 border-b border-slate-100 last:border-0"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <button className="bg-brand-gold text-white px-6 py-4 rounded-none text-sm font-bold uppercase tracking-widest mt-4 shadow-sm border border-brand-gold">
                Enquire Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 7000); // Slower, more majestic transitions
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative h-screen min-h-[700px] mt-[88px] overflow-hidden bg-brand-dark">
      {/* Decorative Overlay */}
      <div className="absolute inset-0 bg-mandala-pattern z-10 pointer-events-none mix-blend-screen opacity-20"></div>
      
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: [0.43, 0.13, 0.23, 0.96] }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/90 via-brand-dark/60 to-transparent z-10" />
          <img src={SLIDES[current].image} alt={SLIDES[current].title} className="w-full h-full object-cover" />
          
          <div className="absolute inset-0 z-20 flex items-center">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
                className="max-w-3xl"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-px bg-brand-gold"></div>
                  <span className="text-brand-gold font-bold tracking-widest uppercase text-sm">
                    Premium Water Solutions
                  </span>
                </div>
                <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-[1.1]">
                  {SLIDES[current].title}
                </h1>
                <p className="text-lg md:text-xl text-brand-light/90 mb-10 leading-relaxed font-light max-w-2xl">
                  {SLIDES[current].subtitle}
                </p>
                <div className="flex flex-wrap gap-6">
                  <button className="bg-brand-gold hover:bg-amber-600 text-white px-10 py-4 rounded-none font-bold uppercase tracking-widest text-sm transition-all flex items-center gap-3 group shadow-lg">
                    Discover More
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Elegant Slider Indicators */}
      <div className="absolute bottom-12 left-0 w-full z-30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex gap-4">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className="relative py-4 group"
              aria-label={`Go to slide ${idx + 1}`}
            >
              <div className={`h-px transition-all duration-500 ${
                idx === current ? 'w-16 bg-brand-gold' : 'w-8 bg-white/30 group-hover:bg-white/60'
              }`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  const features = [
    "Over 15 Years of Excellence",
    "Certified Water Treatment Specialists",
    "Eco-Friendly & Sustainable Practices",
    "24/7 Emergency Support & Maintenance",
  ];

  return (
    <section id="why-us" className="py-28 bg-brand-light overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-mandala-pattern opacity-30 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative overflow-hidden aspect-[4/5] shadow-2xl border-l-4 border-b-4 border-brand-gold p-2 bg-white">
              <img 
                src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=1000" 
                alt="Water purification professional" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Elegant Floating Badge */}
            <div className="absolute -bottom-10 -right-10 bg-brand-primary p-8 shadow-2xl border border-brand-primary/50 hidden md:block z-10 text-center">
              <div className="font-serif text-5xl text-brand-gold mb-2">100%</div>
              <div className="text-sm text-white font-bold uppercase tracking-widest">Satisfaction<br/>Guarantee</div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="text-brand-gold font-bold tracking-widest uppercase text-sm">
                Why Choose Kita
              </span>
              <div className="w-12 h-px bg-brand-gold"></div>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-brand-primary mb-8 leading-tight">
              A Legacy of Pure, Flawless Water.
            </h2>
            <p className="text-slate-600 mb-10 leading-relaxed text-lg font-light">
              At Kita Water Treatment, we believe that clean, safe water is a fundamental right. 
              Our passionate team combines advanced engineering with nature-inspired filtration 
              methods to bring you solutions that are highly effective and environmentally responsible.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6 mb-12">
              {features.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center border border-brand-gold rounded-none">
                    <CheckCircle2 className="w-4 h-4 text-brand-gold" />
                  </div>
                  <span className="text-brand-primary font-semibold text-sm leading-relaxed">{feat}</span>
                </div>
              ))}
            </div>

            <button className="bg-transparent border-2 border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white px-10 py-4 rounded-none font-bold tracking-widest uppercase text-sm transition-colors flex items-center gap-3 group">
              Read Our Story
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const VideoSection = () => {
  return (
    <section className="relative py-32 bg-brand-primary overflow-hidden">
      <div className="absolute inset-0 bg-mandala-pattern opacity-10"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 text-center mb-16">
        <div className="flex items-center justify-center gap-4 mb-4">
          <div className="w-8 h-px bg-brand-gold"></div>
          <span className="text-brand-gold font-bold tracking-widest uppercase text-sm">
            Our Process
          </span>
          <div className="w-8 h-px bg-brand-gold"></div>
        </div>
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-white">
          Witness the Purification
        </h2>
      </div>

      <div className="max-w-5xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative overflow-hidden aspect-video shadow-2xl group cursor-pointer border-4 border-brand-gold"
        >
          <img 
            src="https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&q=80&w=1200" 
            alt="Water process video thumbnail" 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-brand-dark/40 group-hover:bg-brand-dark/20 transition-colors duration-500 flex items-center justify-center">
            <div className="w-24 h-24 bg-brand-gold/90 backdrop-blur flex items-center justify-center text-white rounded-none group-hover:bg-brand-gold transition-colors duration-300 shadow-xl border-2 border-white/20">
              <Play className="w-10 h-10 fill-current ml-2" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const SolutionsSection = () => {
  return (
    <section id="solutions" className="py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-8 h-px bg-brand-gold"></div>
            <span className="text-brand-gold font-bold tracking-widest uppercase text-sm">
              Our Portfolio
            </span>
            <div className="w-8 h-px bg-brand-gold"></div>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-brand-primary mb-6">
            Tailored Treatment Solutions
          </h2>
          <p className="text-slate-600 text-lg font-light leading-relaxed">
            From compact residential filters to monumental industrial plants, our systems are meticulously engineered to deliver uncompromising purity.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {SOLUTIONS.map((solution, idx) => (
            <motion.div 
              key={solution.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.2, ease: "easeOut" }}
              className="group bg-brand-light rounded-none overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-200 relative"
            >
              {/* Golden Hover Border Effect */}
              <div className="absolute top-0 left-0 w-full h-1 bg-brand-gold scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 z-20"></div>
              
              <div className="aspect-[4/3] overflow-hidden relative">
                <img 
                  src={solution.img} 
                  alt={solution.title} 
                  className="w-full h-full object-cover group-hover:scale-110 group-hover:rotate-1 transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-brand-primary/20 group-hover:bg-transparent transition-colors duration-500"></div>
              </div>
              <div className="p-10 relative bg-white">
                <div className="absolute -top-12 left-10 bg-white p-4 shadow-lg border border-slate-100 rounded-none">
                  <div className="w-10 h-10 flex items-center justify-center">
                    {solution.icon}
                  </div>
                </div>
                <h3 className="font-serif text-2xl font-bold text-brand-primary mb-4 mt-4 group-hover:text-brand-gold transition-colors duration-300">{solution.title}</h3>
                <p className="text-slate-600 mb-8 leading-relaxed font-light">
                  {solution.desc}
                </p>
                <button className="text-brand-primary font-bold flex items-center gap-2 group-hover:text-brand-gold transition-colors uppercase text-sm tracking-widest border-b border-brand-primary pb-1 group-hover:border-brand-gold">
                  Explore Detail <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="bg-brand-dark text-slate-300 pt-24 pb-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-mandala-pattern opacity-[0.03] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 mb-16 relative z-10">
        {/* Brand Col */}
        <div className="lg:col-span-5">
          <div className="flex items-center gap-4 mb-8">
            <img src="/logo-1.png" alt="Kita Water Logo" className="h-16 w-auto filter brightness-0 invert" />
          </div>
          <p className="text-slate-400 mb-8 leading-relaxed font-light max-w-sm">
            Setting the standard for premium, sustainable water purification. Inspired by nature, perfected by engineering.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="w-12 h-12 border border-slate-700 flex items-center justify-center hover:bg-brand-gold hover:border-brand-gold hover:text-white transition-all duration-300 rounded-none"><Facebook className="w-5 h-5" /></a>
            <a href="#" className="w-12 h-12 border border-slate-700 flex items-center justify-center hover:bg-brand-gold hover:border-brand-gold hover:text-white transition-all duration-300 rounded-none"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="w-12 h-12 border border-slate-700 flex items-center justify-center hover:bg-brand-gold hover:border-brand-gold hover:text-white transition-all duration-300 rounded-none"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="w-12 h-12 border border-slate-700 flex items-center justify-center hover:bg-brand-gold hover:border-brand-gold hover:text-white transition-all duration-300 rounded-none"><Linkedin className="w-5 h-5" /></a>
          </div>
        </div>

        {/* Links */}
        <div className="lg:col-span-3">
          <h4 className="font-serif text-white text-2xl mb-8 relative pb-4 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-12 after:h-px after:bg-brand-gold">Menu</h4>
          <ul className="space-y-4">
            {['About Our Legacy', 'Advanced Solutions', 'Project Gallery', 'Insights & News', 'Contact Concierge'].map(link => (
              <li key={link}>
                <a href="#" className="hover:text-brand-gold transition-colors flex items-center gap-3 text-sm tracking-wide font-light group">
                  <span className="w-4 h-px bg-slate-700 group-hover:bg-brand-gold transition-colors"></span>
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="lg:col-span-4">
          <h4 className="font-serif text-white text-2xl mb-8 relative pb-4 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-12 after:h-px after:bg-brand-gold">Get in Touch</h4>
          <ul className="space-y-6">
            <li className="flex gap-4 items-start">
              <MapPin className="w-6 h-6 text-brand-gold flex-shrink-0" />
              <span className="font-light text-slate-300 leading-relaxed">Kita Water Headquarters<br/>123 Heritage Aqua Blvd<br/>Metropolis, NY 10001</span>
            </li>
            <li className="flex gap-4 items-center">
              <Phone className="w-6 h-6 text-brand-gold flex-shrink-0" />
              <span className="font-light tracking-wide">+1 (800) 123-4567</span>
            </li>
            <li className="flex gap-4 items-center">
              <Mail className="w-6 h-6 text-brand-gold flex-shrink-0" />
              <span className="font-light tracking-wide">namaste@kitawater.com</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs tracking-widest text-slate-500 font-light uppercase relative z-10">
        <p>&copy; {new Date().getFullYear()} Kita Water. All Rights Reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-brand-gold transition-colors">Privacy</a>
          <a href="#" className="hover:text-brand-gold transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-brand-light text-slate-800 font-sans selection:bg-brand-gold/30 selection:text-brand-primary">
      <Navbar />
      <main>
        <HeroSlider />
        <WhyChooseUs />
        <VideoSection />
        <SolutionsSection />
      </main>
      <Footer />
    </div>
  );
}
