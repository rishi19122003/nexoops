import React, { useState, useEffect } from 'react';
import { 
  Camera, 
  Heart, 
  Sparkles, 
  Calendar, 
  Users, 
  Film, 
  Sliders, 
  Clock, 
  Award, 
  Menu, 
  X, 
  ArrowDown, 
  MapPin, 
  Phone, 
  Mail, 
  Star, 
  Eye, 
  Check, 
  Loader2 
} from 'lucide-react';

const Instagram = ({ size = 24, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const Facebook = ({ size = 24, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const Youtube = ({ size = 24, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" />
    <polygon points="10 15 15 12 10 9" />
  </svg>
);

const portfolioItems = [
  {
    id: 1,
    category: 'Weddings',
    title: 'A Royal Union',
    url: 'https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?auto=format&fit=crop&w=800&h=1000&q=80',
    largeUrl: 'https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 2,
    category: 'Pre-Wedding',
    title: 'Golden Hour Embrace',
    url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&h=600&q=80',
    largeUrl: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 3,
    category: 'Fashion',
    title: 'Editorial Elegance',
    url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&h=1000&q=80',
    largeUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 4,
    category: 'Weddings',
    title: 'The Eternal Vow',
    url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&h=600&q=80',
    largeUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 5,
    category: 'Events',
    title: 'Gala Night',
    url: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&h=600&q=80',
    largeUrl: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 6,
    category: 'Pre-Wedding',
    title: 'Lakeside Serenade',
    url: 'https://images.unsplash.com/photo-1464746133101-a2c3f88e0dd9?auto=format&fit=crop&w=800&h=1000&q=80',
    largeUrl: 'https://images.unsplash.com/photo-1464746133101-a2c3f88e0dd9?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 7,
    category: 'Fashion',
    title: 'Contemporary Silhouette',
    url: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&h=600&q=80',
    largeUrl: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 8,
    category: 'Weddings',
    title: 'Sacred Rituals',
    url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&h=1000&q=80',
    largeUrl: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 9,
    category: 'Events',
    title: 'Corporate Symposium',
    url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&h=600&q=80',
    largeUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1600&q=80',
  }
];

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxImage, setLightboxImage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    eventDate: '',
    message: ''
  });

  // Scroll handler for sticky navbar transition
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Intersection Observer for scroll reveal animations
  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.15 }
    );

    revealElements.forEach((el) => observer.observe(el));
    return () => {
      revealElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        eventType: '',
        eventDate: '',
        message: ''
      });
      setTimeout(() => setFormSubmitted(false), 5000);
    }, 1500);
  };

  const filteredPortfolio = activeFilter === 'All' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeFilter);

  return (
    <div className="bg-deep-black text-warm-white min-h-screen font-sans selection:bg-gold-accent selection:text-deep-black">
      
      {/* 1. Navbar */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-deep-black/90 backdrop-blur-md py-4 border-b border-white/5 shadow-lg' 
          : 'bg-transparent py-6 border-b border-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <a href="#home" className="flex flex-col group">
            <span className="font-serif text-2xl md:text-3xl tracking-[0.2em] text-gold-accent font-bold leading-none transition-colors duration-300 group-hover:text-white">
              BGP
            </span>
            <span className="text-[9px] uppercase tracking-[0.35em] text-warm-white/60 font-light mt-1">
              Bharat Gopalani
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            {['Home', 'Portfolio', 'Services', 'About', 'Contact'].map((link) => (
              <a 
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-sm tracking-widest uppercase hover:text-gold-accent transition-colors duration-300 relative py-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-gold-accent after:transition-all after:duration-300 hover:after:w-full text-warm-white/80"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <a 
              href="#contact" 
              className="px-6 py-2.5 border border-gold-accent text-gold-accent hover:bg-gold-accent hover:text-deep-black text-xs font-semibold tracking-widest uppercase transition-all duration-300 rounded-sm"
            >
              Book a Session
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-warm-white hover:text-gold-accent transition-colors duration-300"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        <div className={`md:hidden absolute top-full left-0 w-full bg-deep-black/95 backdrop-blur-lg border-b border-white/5 transition-all duration-300 overflow-hidden ${
          mobileMenuOpen ? 'max-h-screen opacity-100 py-8' : 'max-h-0 opacity-0 py-0'
        }`}>
          <div className="flex flex-col items-center space-y-6 px-6">
            {['Home', 'Portfolio', 'Services', 'About', 'Contact'].map((link) => (
              <a 
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg tracking-widest uppercase hover:text-gold-accent transition-colors duration-300 text-warm-white"
              >
                {link}
              </a>
            ))}
            <a 
              href="#contact" 
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center px-6 py-3 border border-gold-accent text-gold-accent hover:bg-gold-accent hover:text-deep-black text-sm font-semibold tracking-widest uppercase transition-all duration-300 rounded-sm"
            >
              Book a Session
            </a>
          </div>
        </div>
      </nav>

      {/* 2. Hero Section */}
      <section 
        id="home" 
        className="relative h-screen flex items-center justify-center bg-cover bg-center overflow-hidden"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1920&q=80')` 
        }}
      >
        {/* Dark radial overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-deep-black/60 via-deep-black/80 to-deep-black z-10" />

        {/* Hero Content */}
        <div className="relative z-20 text-center px-6 max-w-4xl mx-auto flex flex-col items-center mt-12">
          <span className="text-gold-accent font-serif tracking-[0.2em] italic text-lg md:text-xl mb-4 opacity-0 animate-fade-in [animation-delay:200ms]">
            &ldquo;We don't just take pictures. We create stories.&rdquo;
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 leading-tight max-w-3xl opacity-0 animate-fade-in [animation-delay:500ms]">
            Capturing Moments <br />
            <span className="text-gold-accent font-light italic font-serif">That Last Forever</span>
          </h1>
          <p className="text-warm-white/70 text-base md:text-xl tracking-widest uppercase font-light mb-10 max-w-xl opacity-0 animate-fade-in [animation-delay:800ms]">
            Premium Wedding & Lifestyle Photography in Nagpur
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center opacity-0 animate-fade-in [animation-delay:1100ms] w-full max-w-md">
            <a 
              href="#portfolio" 
              className="w-full sm:w-auto px-8 py-3.5 border border-white/30 text-white hover:border-gold-accent hover:text-gold-accent text-xs font-bold tracking-widest uppercase transition-all duration-300 rounded-sm text-center"
            >
              Explore Portfolio
            </a>
            <a 
              href="#contact" 
              className="w-full sm:w-auto px-8 py-3.5 bg-gold-accent text-deep-black hover:bg-gold-hover text-xs font-bold tracking-widest uppercase transition-all duration-300 rounded-sm text-center shadow-lg hover:shadow-gold-accent/20"
            >
              Book Now
            </a>
          </div>

          {/* Scroll down indicator */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-warm-white/40 hover:text-gold-accent transition-colors duration-300 cursor-pointer">
            <a href="#about" aria-label="Scroll down">
              <ArrowDown className="animate-bounce" size={24} />
            </a>
          </div>
        </div>
      </section>

      {/* 3. About Section */}
      <section id="about" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-col-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Left Column: Portrait */}
          <div className="lg:col-span-5 reveal-on-scroll relative">
            <div className="absolute inset-0 border border-gold-accent translate-x-4 translate-y-4 -z-10 rounded-sm" />
            <img 
              src="https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=800&q=80" 
              alt="Cinematic Wedding Shot" 
              className="w-full h-[500px] object-cover shadow-2xl rounded-sm filter brightness-90 grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>

          {/* Right Column: Copy */}
          <div className="lg:col-span-7 reveal-on-scroll">
            <span className="text-gold-accent font-serif tracking-[0.2em] uppercase text-xs font-semibold mb-4 block">
              About BGP
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white font-bold leading-tight mb-6">
              The Art of Storytelling <br />
              <span className="text-gold-accent font-light italic font-serif">Through a Lens</span>
            </h2>
            <p className="text-warm-white/80 font-light leading-relaxed text-base md:text-lg mb-8">
              Under the creative direction of Bharat Gopalani, our studio is dedicated to creating high-fashion, emotionally rich imagery. Based in the elegant surroundings of Ramanagar, Nagpur, we capture weddings, commercial projects, and editorials with an artistic, editorial eye. 
            </p>
            <p className="text-warm-white/70 font-light leading-relaxed text-sm md:text-base mb-12">
              Our signature style blends dramatic lighting with unposed, authentic moments. We believe photography is not merely documenting an event; it is composing a cinematic visual narrative that preserves the depth, tears, laughter, and grandeur of your life's milestones.
            </p>

            {/* Stat Cards */}
            <div className="grid grid-cols-3 gap-4 md:gap-8">
              {[
                { number: '500+', label: 'Weddings' },
                { number: '15+', label: 'Years Experience' },
                { number: '50+', label: 'Cities Covered' }
              ].map((stat, i) => (
                <div key={i} className="bg-dark-charcoal border border-white/5 p-4 md:p-6 text-center rounded-sm transition-transform duration-300 hover:-translate-y-1">
                  <div className="text-2xl md:text-4xl font-serif text-gold-accent font-bold mb-1">
                    {stat.number}
                  </div>
                  <div className="text-[10px] md:text-xs uppercase tracking-widest text-warm-white/60">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Services Section */}
      <section id="services" className="bg-dark-charcoal/40 py-24 md:py-32 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20 reveal-on-scroll">
            <span className="text-gold-accent font-serif tracking-[0.2em] uppercase text-xs font-semibold mb-4 block">
              Our Expertise
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-white font-bold mb-4">
              What We Offer
            </h2>
            <div className="h-[1px] w-20 bg-gold-accent mx-auto mt-6" />
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 reveal-on-scroll">
            {[
              {
                icon: <Heart size={32} className="text-gold-accent" />,
                title: 'Wedding Photography',
                desc: 'Cinematic, emotional storytelling documenting your sacred vows and high-energy celebrations with editorial elegance.'
              },
              {
                icon: <Camera size={32} className="text-gold-accent" />,
                title: 'Pre-Wedding Shoots',
                desc: 'Concept-driven, romantic pre-wedding shoots at breath-taking locations that express your unique love story.'
              },
              {
                icon: <Sparkles size={32} className="text-gold-accent" />,
                title: 'Fashion & Editorial',
                desc: 'Avant-garde editorial, commercial, and high-fashion photography designed for premium brands and portfolios.'
              },
              {
                icon: <Calendar size={32} className="text-gold-accent" />,
                title: 'Events & Corporate',
                desc: 'Polished coverage of elite corporate gala affairs, product launches, cultural gatherings, and live events.'
              }
            ].map((service, index) => (
              <div 
                key={index} 
                className="bg-dark-charcoal border border-white/5 p-8 flex flex-col justify-between transition-all duration-500 rounded-sm hover:-translate-y-2 hover:border-gold-accent/50 group"
              >
                <div>
                  <div className="mb-6 bg-deep-black/40 w-14 h-14 rounded-full flex items-center justify-center border border-white/5 group-hover:border-gold-accent/30 transition-colors duration-300">
                    {service.icon}
                  </div>
                  <h3 className="font-serif text-xl text-white font-semibold mb-4 tracking-wide">
                    {service.title}
                  </h3>
                  <p className="text-warm-white/70 text-sm font-light leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Portfolio Section */}
      <section id="portfolio" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 reveal-on-scroll">
          <span className="text-gold-accent font-serif tracking-[0.2em] uppercase text-xs font-semibold mb-4 block">
            Featured Gallery
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-white font-bold mb-4">
            Our Work Speaks
          </h2>
          <div className="h-[1px] w-20 bg-gold-accent mx-auto mt-6" />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12 reveal-on-scroll">
          {['All', 'Weddings', 'Pre-Wedding', 'Fashion', 'Events'].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 text-xs font-semibold tracking-widest uppercase transition-all duration-300 rounded-full border ${
                activeFilter === filter 
                  ? 'bg-gold-accent border-gold-accent text-deep-black font-bold' 
                  : 'bg-transparent border-white/10 text-warm-white/70 hover:border-gold-accent/50 hover:text-white'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* CSS grid mimicking a luxury magazine/masonry layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:auto-rows-[250px] reveal-on-scroll">
          {filteredPortfolio.map((item, index) => {
            // Apply unique spans for a premium asymmetrical layout on desktop
            let spanClass = "md:col-span-1 md:row-span-2"; // Portrait default
            if (index === 1) spanClass = "md:col-span-2 md:row-span-1"; // Landscape
            if (index === 3) spanClass = "md:col-span-1 md:row-span-1"; // Small landscape
            if (index === 4) spanClass = "md:col-span-1 md:row-span-1"; // Small landscape
            if (index === 6) spanClass = "md:col-span-2 md:row-span-1"; // Landscape
            if (index === 8) spanClass = "md:col-span-1 md:row-span-1"; // Small landscape

            return (
              <div 
                key={item.id}
                onClick={() => setLightboxImage(item)}
                className={`relative overflow-hidden cursor-pointer rounded-sm group h-[300px] md:h-auto ${spanClass}`}
              >
                {/* Background Image */}
                <img 
                  src={item.url} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-90 hover:brightness-100"
                  loading="lazy"
                />

                {/* Subtle Hover Overlay */}
                <div className="absolute inset-0 bg-deep-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 z-10">
                  <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-gold-accent text-[10px] uppercase tracking-widest font-semibold block mb-1">
                      {item.category}
                    </span>
                    <h4 className="font-serif text-lg md:text-xl text-white font-medium">
                      {item.title}
                    </h4>
                    <div className="flex items-center gap-2 mt-3 text-gold-accent text-xs font-semibold tracking-wider uppercase">
                      <span>View Project</span>
                      <Eye size={14} />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. Why Choose Us Section */}
      <section className="bg-dark-charcoal py-24 md:py-32 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20 reveal-on-scroll">
            <span className="text-gold-accent font-serif tracking-[0.2em] uppercase text-xs font-semibold mb-4 block">
              The BGP Edge
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-white font-bold mb-4">
              Why Choose Us
            </h2>
            <div className="h-[1px] w-20 bg-gold-accent mx-auto mt-6" />
          </div>

          {/* Row list */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 reveal-on-scroll">
            {[
              {
                icon: <Film size={28} />,
                title: 'Cinematic Style',
                desc: 'Dramatic focus, deliberate lighting framing, and cinema-grade coloring.'
              },
              {
                icon: <Sliders size={28} />,
                title: 'Customised Packages',
                desc: 'Tailored wedding checklists, schedules, and deliverables matched to you.'
              },
              {
                icon: <Clock size={28} />,
                title: 'On-time Delivery',
                desc: 'Prompt digital deliveries, wedding trailer previews, and premium bound books.'
              },
              {
                icon: <Award size={28} />,
                title: 'High-res Edited Photos',
                desc: 'Flawless individual retouching, print-ready files, and full resolution archives.'
              }
            ].map((feature, i) => (
              <div key={i} className="flex flex-col items-center text-center p-4">
                <div className="text-gold-accent mb-6 bg-deep-black w-14 h-14 rounded-full flex items-center justify-center border border-gold-accent/20">
                  {feature.icon}
                </div>
                <h3 className="font-serif text-lg text-white font-semibold mb-3 tracking-wide">
                  {feature.title}
                </h3>
                <p className="text-warm-white/60 text-sm font-light leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Testimonials Section */}
      <section className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20 reveal-on-scroll">
          <span className="text-gold-accent font-serif tracking-[0.2em] uppercase text-xs font-semibold mb-4 block">
            Love & Appreciations
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-white font-bold mb-4">
            Stories From Our Couples
          </h2>
          <div className="h-[1px] w-20 bg-gold-accent mx-auto mt-6" />
        </div>

        {/* Row Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 reveal-on-scroll">
          {[
            {
              stars: 5,
              quote: "Bharat and his team didn't just document our wedding; they turned our emotions into a beautiful visual symphony. Every time we look at the album, we relive the magic.",
              name: "Priya & Rohan",
              event: "Wedding, 2024"
            },
            {
              stars: 5,
              quote: "The pre-wedding shoot was comfortable and artistic. The team has a rare eye for light, shadows, and candid laughs. Simply the best in Nagpur.",
              name: "Kabir & Tanya",
              event: "Pre-Wedding, 2025"
            },
            {
              stars: 5,
              quote: "Exceptional professionalism and a stellar visual style. BGP delivered high-end commercial fashion shots that exceeded all our global branding standards.",
              name: "Shreya M.",
              event: "Fashion Editorial, 2024"
            }
          ].map((testi, i) => (
            <div key={i} className="bg-dark-charcoal border border-white/5 p-8 md:p-10 flex flex-col justify-between rounded-sm shadow-xl relative transition-transform duration-300 hover:-translate-y-1">
              <div>
                {/* Stars */}
                <div className="flex gap-1 mb-6 text-gold-accent">
                  {[...Array(testi.stars)].map((_, idx) => (
                    <Star key={idx} size={16} fill="currentColor" />
                  ))}
                </div>
                {/* Quote */}
                <p className="text-warm-white/80 italic font-light leading-relaxed mb-8 text-sm md:text-base">
                  &ldquo;{testi.quote}&rdquo;
                </p>
              </div>
              {/* Author */}
              <div>
                <div className="h-[1px] w-12 bg-gold-accent/40 mb-4" />
                <h4 className="text-white font-semibold font-serif tracking-wide">
                  {testi.name}
                </h4>
                <p className="text-gold-accent/80 text-[11px] uppercase tracking-widest font-semibold mt-1">
                  {testi.event}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Contact / Booking Section */}
      <section id="contact" className="bg-dark-charcoal/40 py-24 md:py-32 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            
            {/* Left Column: Contact Details */}
            <div className="lg:col-span-5 reveal-on-scroll">
              <span className="text-gold-accent font-serif tracking-[0.2em] uppercase text-xs font-semibold mb-4 block">
                Get In Touch
              </span>
              <h2 className="font-serif text-3xl md:text-5xl text-white font-bold mb-6">
                Let&rsquo;s Create <br />
                <span className="text-gold-accent font-light italic font-serif">Your Story</span>
              </h2>
              <p className="text-warm-white/70 font-light leading-relaxed mb-10 max-w-md">
                We are excited to hear about your special occasion. Share your details, and let us design a customized photoshoot experience that turns your fleeting moments into permanent works of art.
              </p>

              {/* Specific info rows */}
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="text-gold-accent bg-deep-black w-10 h-10 rounded-full flex items-center justify-center border border-white/5 shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-widest text-warm-white/40 font-semibold mb-1">
                      Our Studio
                    </h4>
                    <p className="text-warm-white/80 font-light text-sm">
                      37, P&T Colony, Ramanagar,<br />
                      Nagpur, Maharashtra – 440033
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-gold-accent bg-deep-black w-10 h-10 rounded-full flex items-center justify-center border border-white/5 shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-widest text-warm-white/40 font-semibold mb-1">
                      Call / WhatsApp
                    </h4>
                    <a href="tel:+919876543210" className="text-warm-white/80 font-light text-sm hover:text-gold-accent transition-colors">
                      +91 98765 43210
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-gold-accent bg-deep-black w-10 h-10 rounded-full flex items-center justify-center border border-white/5 shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-widest text-warm-white/40 font-semibold mb-1">
                      Email
                    </h4>
                    <a href="mailto:hello@bgp.photography" className="text-warm-white/80 font-light text-sm hover:text-gold-accent transition-colors">
                      hello@bgp.photography
                    </a>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex gap-4 mt-10">
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  aria-label="Instagram"
                  className="w-10 h-10 bg-deep-black hover:bg-gold-accent hover:text-deep-black text-warm-white border border-white/5 flex items-center justify-center rounded-full transition-all duration-300"
                >
                  <Instagram size={18} />
                </a>
                <a 
                  href="https://facebook.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  aria-label="Facebook"
                  className="w-10 h-10 bg-deep-black hover:bg-gold-accent hover:text-deep-black text-warm-white border border-white/5 flex items-center justify-center rounded-full transition-all duration-300"
                >
                  <Facebook size={18} />
                </a>
                <a 
                  href="https://youtube.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  aria-label="YouTube"
                  className="w-10 h-10 bg-deep-black hover:bg-gold-accent hover:text-deep-black text-warm-white border border-white/5 flex items-center justify-center rounded-full transition-all duration-300"
                >
                  <Youtube size={18} />
                </a>
              </div>
            </div>

            {/* Right Column: Inquiry Form */}
            <div className="lg:col-span-7 reveal-on-scroll">
              <div className="bg-dark-charcoal border border-white/5 p-8 md:p-10 rounded-sm shadow-2xl">
                {formSubmitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-gold-accent/15 border border-gold-accent text-gold-accent rounded-full flex items-center justify-center mx-auto mb-6">
                      <Check size={32} />
                    </div>
                    <h3 className="font-serif text-2xl text-white font-bold mb-3">
                      Enquiry Sent Successfully!
                    </h3>
                    <p className="text-warm-white/70 font-light text-sm max-w-sm mx-auto">
                      Thank you for contacting Bharat Gopalani Photography. We have received your inquiry and our team will get back to you within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Name */}
                      <div>
                        <label htmlFor="name" className="block text-xs uppercase tracking-widest text-warm-white/60 font-semibold mb-2">
                          Your Name *
                        </label>
                        <input 
                          type="text" 
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleInputChange}
                          className="w-full bg-deep-black/60 border border-white/10 focus:border-gold-accent focus:outline-none p-3.5 text-warm-white text-sm rounded-sm transition-colors duration-300" 
                          placeholder="Priya Sharma"
                        />
                      </div>

                      {/* Email */}
                      <div>
                        <label htmlFor="email" className="block text-xs uppercase tracking-widest text-warm-white/60 font-semibold mb-2">
                          Email Address *
                        </label>
                        <input 
                          type="email" 
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full bg-deep-black/60 border border-white/10 focus:border-gold-accent focus:outline-none p-3.5 text-warm-white text-sm rounded-sm transition-colors duration-300" 
                          placeholder="priya@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Phone */}
                      <div>
                        <label htmlFor="phone" className="block text-xs uppercase tracking-widest text-warm-white/60 font-semibold mb-2">
                          Phone Number *
                        </label>
                        <input 
                          type="tel" 
                          id="phone"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full bg-deep-black/60 border border-white/10 focus:border-gold-accent focus:outline-none p-3.5 text-warm-white text-sm rounded-sm transition-colors duration-300" 
                          placeholder="+91 98765 43210"
                        />
                      </div>

                      {/* Event Type */}
                      <div>
                        <label htmlFor="eventType" className="block text-xs uppercase tracking-widest text-warm-white/60 font-semibold mb-2">
                          Event Type *
                        </label>
                        <select 
                          id="eventType"
                          name="eventType"
                          required
                          value={formData.eventType}
                          onChange={handleInputChange}
                          className="w-full bg-deep-black/60 border border-white/10 focus:border-gold-accent focus:outline-none p-3.5 text-warm-white text-sm rounded-sm transition-colors duration-300 appearance-none"
                        >
                          <option value="" disabled className="bg-deep-black text-warm-white/40">Select event type</option>
                          <option value="Wedding" className="bg-deep-black text-warm-white">Wedding Photography</option>
                          <option value="Pre-Wedding" className="bg-deep-black text-warm-white">Pre-Wedding Shoot</option>
                          <option value="Fashion" className="bg-deep-black text-warm-white">Fashion & Editorial</option>
                          <option value="Event" className="bg-deep-black text-warm-white">Events & Corporate</option>
                          <option value="Other" className="bg-deep-black text-warm-white">Other</option>
                        </select>
                      </div>
                    </div>

                    {/* Date Picker */}
                    <div>
                      <label htmlFor="eventDate" className="block text-xs uppercase tracking-widest text-warm-white/60 font-semibold mb-2">
                        Event Date *
                      </label>
                      <input 
                        type="date" 
                        id="eventDate"
                        name="eventDate"
                        required
                        value={formData.eventDate}
                        onChange={handleInputChange}
                        className="w-full bg-deep-black/60 border border-white/10 focus:border-gold-accent focus:outline-none p-3.5 text-warm-white text-sm rounded-sm transition-colors duration-300" 
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className="block text-xs uppercase tracking-widest text-warm-white/60 font-semibold mb-2">
                        Tell us about your event *
                      </label>
                      <textarea 
                        id="message"
                        name="message"
                        required
                        rows="4"
                        value={formData.message}
                        onChange={handleInputChange}
                        className="w-full bg-deep-black/60 border border-white/10 focus:border-gold-accent focus:outline-none p-3.5 text-warm-white text-sm rounded-sm transition-colors duration-300 resize-none" 
                        placeholder="Share details like venue, number of guests, or special requirements..."
                      ></textarea>
                    </div>

                    {/* Submit */}
                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full bg-gold-accent text-deep-black hover:bg-gold-hover disabled:bg-gold-accent/50 font-semibold tracking-widest uppercase transition-all duration-300 py-4 text-xs font-bold rounded-sm flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:shadow-gold-accent/15"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="animate-spin" size={16} />
                          <span>Sending Enquiry...</span>
                        </>
                      ) : (
                        <span>Send Enquiry</span>
                      )}
                    </button>
                    <p className="text-center text-[10px] text-warm-white/40 tracking-wider">
                      We typically respond within 24 hours.
                    </p>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 9. Footer */}
      <footer className="bg-deep-black border-t border-white/5 py-16 px-6 md:px-12 text-warm-white/60">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center md:items-start gap-12">
          
          {/* Logo and Tagline */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left max-w-sm">
            <span className="font-serif text-2xl tracking-[0.2em] text-gold-accent font-bold leading-none">
              BGP
            </span>
            <span className="text-[9px] uppercase tracking-[0.35em] text-warm-white/80 font-medium mt-1">
              Bharat Gopalani Photography
            </span>
            <p className="text-xs font-light italic text-warm-white/40 mt-4 max-w-[250px]">
              &ldquo;We don't just take pictures. We create stories.&rdquo;
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="text-xs uppercase tracking-widest text-white font-semibold mb-4">
              Explore
            </h4>
            <div className="flex flex-col space-y-2 text-sm font-light text-warm-white/50">
              <a href="#home" className="hover:text-gold-accent transition-colors duration-300">Home</a>
              <a href="#portfolio" className="hover:text-gold-accent transition-colors duration-300">Portfolio</a>
              <a href="#services" className="hover:text-gold-accent transition-colors duration-300">Services</a>
              <a href="#about" className="hover:text-gold-accent transition-colors duration-300">About Us</a>
              <a href="#contact" className="hover:text-gold-accent transition-colors duration-300">Contact & Booking</a>
            </div>
          </div>

          {/* Socials & Location Summary */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="text-xs uppercase tracking-widest text-white font-semibold mb-4">
              Connect
            </h4>
            <div className="flex gap-4 mb-4">
              <a href="https://instagram.com" className="hover:text-gold-accent transition-colors" aria-label="Instagram"><Instagram size={18} /></a>
              <a href="https://facebook.com" className="hover:text-gold-accent transition-colors" aria-label="Facebook"><Facebook size={18} /></a>
              <a href="https://youtube.com" className="hover:text-gold-accent transition-colors" aria-label="YouTube"><Youtube size={18} /></a>
            </div>
            <p className="text-[11px] font-light text-warm-white/40 tracking-wider">
              Nagpur, Maharashtra, India
            </p>
          </div>

        </div>

        <div className="max-w-7xl mx-auto h-[1px] bg-white/5 my-12" />

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-center text-xs font-light text-warm-white/35 gap-4">
          <p>© 2025 Bharat Gopalani Photography. All rights reserved.</p>
          <p className="tracking-wider">Created in 2025 by BGP Creative Labs.</p>
        </div>
      </footer>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div className="fixed inset-0 z-50 bg-deep-black/95 backdrop-blur-md flex items-center justify-center p-4">
          {/* Close button */}
          <button 
            onClick={() => setLightboxImage(null)}
            className="absolute top-6 right-6 text-warm-white/70 hover:text-white bg-white/5 hover:bg-white/10 p-2 rounded-full transition-all duration-300 cursor-pointer"
          >
            <X size={24} />
          </button>

          {/* Large image container */}
          <div className="max-w-5xl max-h-[85vh] flex flex-col justify-center items-center relative">
            <img 
              src={lightboxImage.largeUrl} 
              alt={lightboxImage.title} 
              className="max-w-full max-h-[75vh] object-contain rounded-sm shadow-2xl border border-white/5"
            />
            
            {/* Project Details Footer in Lightbox */}
            <div className="text-center mt-6">
              <span className="text-gold-accent text-xs uppercase tracking-widest font-semibold">
                {lightboxImage.category}
              </span>
              <h3 className="font-serif text-xl md:text-2xl text-white font-medium mt-1">
                {lightboxImage.title}
              </h3>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
