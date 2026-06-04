import { useState, useEffect } from 'react';
import { Sun, Moon, Calendar, ShieldCheck, ArrowRight, Menu, X, CheckCircle2, Eye } from 'lucide-react';
import InfiniteGallery from './components/ui/3d-gallery-photography';
import Loader from './components/Loader';
import ProjectShowcase from './components/ui/project-showcase';
import { MusicToggleButton } from './components/ui/music-toggle-btn';

// Artwork Detail Interface for type safety
interface ArtworkDetail {
  id?: string;
  no?: string;
  artist: string;
  title: string;
  image: string;
  description?: string;
  dimensions?: string;
  medium?: string;
  location?: string;
}

// High-fidelity Unsplash Artworks matching the Stitch theme
const galleryImages = [
  { src: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=1200&auto=format&fit=crop", alt: "Ephemeral Structures" },
  { src: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=1200&auto=format&fit=crop", alt: "Static Motion" },
  { src: "https://images.unsplash.com/photo-1554188248-986adbb73be4?q=80&w=1200&auto=format&fit=crop", alt: "Weighted Light" },
  { src: "https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?q=80&w=1200&auto=format&fit=crop", alt: "The Silent Void" },
  { src: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=1200&auto=format&fit=crop", alt: "Acquisition No. 042" },
  { src: "https://images.unsplash.com/photo-1580136579312-94651dfd596d?q=80&w=1200&auto=format&fit=crop", alt: "Acquisition No. 118" }
];

const exhibitions: ArtworkDetail[] = [
  {
    id: "elara",
    artist: "ELARA VANCE",
    title: "Ephemeral Structures",
    location: "Main Hall • Through Nov 24",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=1200&auto=format&fit=crop",
    description: "A detailed exploration of contemporary structural forms using thick, expressive impasto brushstrokes. Elara Vance captures the physical depth of space and temporal transitions, evoking quiet yet powerful emotional responses.",
    dimensions: "180 x 240 cm",
    medium: "Oil and gold leaf on canvas"
  },
  {
    id: "julian",
    artist: "JULIAN ROSSI",
    title: "Static Motion",
    location: "Gallery III • Ongoing",
    image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=1200&auto=format&fit=crop",
    description: "Rossi's vertical abstract paintings capture complex transitions between organic shapes. Dynamic ochre highlights offset the deep charcoal base, presenting a dialogue about structural heritage in the modern digital age.",
    dimensions: "140 x 190 cm",
    medium: "Acrylic and mixed media on archival panel"
  },
  {
    id: "sophia",
    artist: "SOPHIA CHEN",
    title: "Weighted Light",
    location: "Sculpture Court • Through Dec 12",
    image: "https://images.unsplash.com/photo-1554188248-986adbb73be4?q=80&w=1200&auto=format&fit=crop",
    description: "Crafted from brushed bronze and matte black steel, Sophia Chen's sculpture stands as a testament to physical structure. Her geometric lines cast subtle outlines, reflecting light and shadow patterns within the gallery space.",
    dimensions: "85 x 85 x 120 cm",
    medium: "Brushed bronze and patinated steel"
  },
  {
    id: "marcus",
    artist: "MARCUS THORNE",
    title: "The Silent Void",
    location: "West Wing • Seasonal",
    image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?q=80&w=1200&auto=format&fit=crop",
    description: "A rhythmic series of monochrome installations that play on negative space and architectural context. Thorne challenges the boundary between curator and visitor, turning natural light into a physical material.",
    dimensions: "Installation space variables",
    medium: "Site-specific neon and acrylic structures"
  }
];

const archiveAcquisitions: ArtworkDetail[] = [
  { no: "Acquisition No. 042", image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=800&auto=format&fit=crop", artist: "Hale Mercer", title: "Atmospheric Wash", description: "This masterpiece is part of the private archival acquisitions at Canvas & Co. Acquired directly from contemporary estate curators, representing a classic standard of our collection." },
  { no: "Acquisition No. 118", image: "https://images.unsplash.com/photo-1580136579312-94651dfd596d?q=80&w=800&auto=format&fit=crop", artist: "Vance Shore", title: "Dynamic Geometry", description: "This masterpiece is part of the private archival acquisitions at Canvas & Co. Acquired directly from contemporary estate curators, representing a classic standard of our collection." },
  { no: "Acquisition No. 085", image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=800&auto=format&fit=crop", artist: "Kora Sterling", title: "Tonal Landscape", description: "This masterpiece is part of the private archival acquisitions at Canvas & Co. Acquired directly from contemporary estate curators, representing a classic standard of our collection." },
  { no: "Acquisition No. 203", image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=800&auto=format&fit=crop", artist: "Ronin Dax", title: "Generative Metal", description: "This masterpiece is part of the private archival acquisitions at Canvas & Co. Acquired directly from contemporary estate curators, representing a classic standard of our collection." }
];

export default function App() {
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedArtwork, setSelectedArtwork] = useState<ArtworkDetail | null>(null);
  
  // Modals & forms state
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [inquiryType, setInquiryType] = useState('General');
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
  const [bookingType, setBookingType] = useState('Public');
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [bookingName, setBookingName] = useState('');
  const [bookingEmail, setBookingEmail] = useState('');
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  // Custom Policy/Information Modal States
  const [infoModalOpen, setInfoModalOpen] = useState(false);
  const [infoModalTitle, setInfoModalTitle] = useState('');
  const [infoModalContent, setInfoModalContent] = useState('');

  const openInfoModal = (title: string, content: string) => {
    setInfoModalTitle(title);
    setInfoModalContent(content);
    setInfoModalOpen(true);
  };

  // Sync dark mode class on html tag
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Scroll spy to update active nav link
  useEffect(() => {
    if (loading) return;

    const handleScroll = () => {
      const scrollPos = window.scrollY + 160;
      const sections = ['hero', 'explore', 'book-a-tour', 'collected', 'about'];
      
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loading]);

  // Intersection Observer for scroll animations
  useEffect(() => {
    if (loading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.fade-in-section');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, [loading]);

  // Prevent scroll when loading
  useEffect(() => {
    if (loading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [loading]);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInquirySubmitted(true);
    setTimeout(() => {
      setInquirySubmitted(false);
      setInquiryModalOpen(false);
    }, 2500);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSubmitted(true);
    setTimeout(() => {
      setNewsletterSubmitted(false);
      setNewsletterEmail('');
    }, 3000);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSubmitted(true);
    setTimeout(() => {
      setBookingSubmitted(false);
      setBookingDate('');
      setBookingTime('');
      setBookingName('');
      setBookingEmail('');
    }, 4000);
  };

  return (
    <>
      <Loader onFinish={() => setLoading(false)} />

      <div className={`transition-opacity duration-1000 ${loading ? 'opacity-0' : 'opacity-100'}`}>
        
        {/* Top Navigation Bar */}
        <header className="fixed top-0 w-full z-50 bg-background/90 backdrop-blur-md border-b border-outline/10 transition-colors duration-500">
          <nav className="grid grid-cols-3 items-center px-margin-mobile md:px-margin-desktop py-4 max-w-container-max mx-auto">
            
            {/* Left Nav items (Desktop) */}
            <div className="flex justify-start">
              <div className="hidden md:flex items-center gap-8">
                <a
                  href="#explore"
                  className={`font-body text-xs tracking-[0.15em] uppercase pb-1 transition-all duration-300 hover:text-primary ${
                    activeSection === 'explore' ? 'border-b-2 border-tertiary text-primary' : 'text-on-surface-variant'
                  }`}
                >
                  Explore
                </a>
                <a
                  href="#book-a-tour"
                  className={`font-body text-xs tracking-[0.15em] uppercase pb-1 transition-all duration-300 hover:text-primary ${
                    activeSection === 'book-a-tour' ? 'border-b-2 border-tertiary text-primary' : 'text-on-surface-variant'
                  }`}
                >
                  Book a Tour
                </a>
              </div>
            </div>

            {/* Brand Logo */}
            <div className="flex justify-center text-center">
              <a
                href="#hero"
                className="font-display text-lg tracking-[0.1em] text-primary uppercase select-none hover:opacity-85 transition-opacity whitespace-nowrap"
              >
                Canvas &amp; Co
              </a>
            </div>

            {/* Right Nav items (Desktop) */}
            <div className="flex justify-end items-center gap-6">
              <div className="hidden md:flex items-center gap-8 mr-2">
                <a
                  href="#collected"
                  className={`font-body text-xs tracking-[0.15em] uppercase pb-1 transition-all duration-300 hover:text-primary ${
                    activeSection === 'collected' ? 'border-b-2 border-tertiary text-primary' : 'text-on-surface-variant'
                  }`}
                >
                  Collected
                </a>
                <a
                  href="#about"
                  className={`font-body text-xs tracking-[0.15em] uppercase pb-1 transition-all duration-300 hover:text-primary ${
                    activeSection === 'about' ? 'border-b-2 border-tertiary text-primary' : 'text-on-surface-variant'
                  }`}
                >
                  About
                </a>
              </div>

              <MusicToggleButton />

              {/* Mobile menu trigger */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-primary"
                aria-label="Menu"
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </nav>

          {/* Mobile dropdown menu */}
          <div
            className={`md:hidden absolute w-full bg-background border-b border-outline/15 transition-all duration-300 overflow-hidden ${
              mobileMenuOpen ? 'max-h-56 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
            }`}
          >
            <div className="flex flex-col px-margin-mobile py-6 gap-5">
              <a
                href="#explore"
                onClick={() => setMobileMenuOpen(false)}
                className="font-body text-xs tracking-[0.15em] uppercase text-on-surface-variant hover:text-primary"
              >
                Explore
              </a>
              <a
                href="#book-a-tour"
                onClick={() => setMobileMenuOpen(false)}
                className="font-body text-xs tracking-[0.15em] uppercase text-on-surface-variant hover:text-primary"
              >
                Book a Tour
              </a>
              <a
                href="#collected"
                onClick={() => setMobileMenuOpen(false)}
                className="font-body text-xs tracking-[0.15em] uppercase text-on-surface-variant hover:text-primary"
              >
                Collected
              </a>
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="font-body text-xs tracking-[0.15em] uppercase text-on-surface-variant hover:text-primary"
              >
                About
              </a>
            </div>
          </div>
        </header>

        <main>
          
          {/* Hero Section with 3D Gallery */}
          <section id="hero" className="relative h-screen w-full bg-[#121212] overflow-hidden">
            {/* 3D Canvas Background */}
            <div className="absolute inset-0 z-10 w-full h-full">
              <InfiniteGallery images={galleryImages} className="w-full h-full" />
            </div>

            {/* Brand Overlay */}
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none">
              <h2 className="font-display text-[48px] md:text-[84px] text-white mix-blend-difference tracking-[0.05em] uppercase select-none text-center leading-none px-4">
                Canvas &amp; Co
              </h2>
              <p className="font-body text-[10px] md:text-xs text-white/50 mix-blend-difference tracking-[0.15em] uppercase mt-4 select-none">
                The Silent Curator
              </p>
            </div>

            {/* HUD / Interaction Indicator */}
            <div className="absolute bottom-8 left-0 w-full z-30 px-margin-mobile text-center pointer-events-none">
              <span className="font-body text-[9px] md:text-[10px] text-white/40 tracking-[0.2em] uppercase max-w-sm mx-auto block leading-relaxed">
                Scroll mouse wheel, drag, or use arrow keys to navigate the collection.
              </span>
            </div>
          </section>

          {/* Section 2: Explore Exhibitions */}
          <section id="explore" className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto fade-in-section">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <div className="max-w-xl">
                <span className="font-body text-[10px] md:text-xs tracking-[0.15em] text-tertiary font-bold mb-3 block uppercase">
                  Exhibitions
                </span>
                <h3 className="text-3xl md:text-5xl font-semibold tracking-tight text-primary leading-tight">
                  Current Curations
                </h3>
              </div>
              <p className="font-body text-sm md:text-base text-on-surface-variant max-w-sm leading-relaxed">
                Explore our seasonal rotations of contemporary masters and emerging visionaries from around the globe.
              </p>
            </div>

            {/* Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
              {exhibitions.map((art, index) => {
                const isLarge = index === 0 || index === 3;
                return (
                  <div
                    key={art.id}
                    onClick={() => setSelectedArtwork(art)}
                    className={`${
                      isLarge ? 'md:col-span-8' : 'md:col-span-4'
                    } group artwork-hover cursor-pointer border border-outline/10 hover:border-outline/40 transition-colors duration-500 bg-surface-container-low p-4 md:p-6 flex flex-col justify-between`}
                  >
                    <div>
                      <div className={`overflow-hidden mb-6 aspect-video ${!isLarge ? 'md:aspect-[3/4]' : ''} bg-surface-container`}>
                        <img
                          src={art.image}
                          alt={art.title}
                          className="w-full h-full object-cover grayscale brightness-95 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700"
                          loading="lazy"
                        />
                      </div>
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="font-body text-[10px] md:text-xs tracking-[0.15em] text-tertiary font-bold uppercase">
                            {art.artist}
                          </span>
                          <h4 className="text-xl md:text-2xl font-medium text-primary mt-1 group-hover:text-tertiary transition-colors duration-300">
                            {art.title}
                          </h4>
                        </div>
                        <button className="p-2 border border-outline/10 rounded-full group-hover:bg-primary group-hover:text-on-primary transition-all duration-300">
                          <Eye size={14} />
                        </button>
                      </div>
                    </div>
                    <p className="font-body text-xs text-on-surface-variant mt-4 pt-4 border-t border-outline/5">
                      {art.location}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Section 3: Book a Tour */}
          <section id="book-a-tour" className="bg-surface-container py-section-gap relative overflow-hidden transition-colors duration-500">
            <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-2 gap-section-gap items-center">
              
              {/* Left Column - Graphic/Info */}
              <div className="relative fade-in-section">
                <div className="absolute inset-0 bg-outline/5 border border-outline/10 -top-6 -left-6 -z-10 translate-x-3 translate-y-3" />
                <img
                  src="https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=1200&auto=format&fit=crop"
                  alt="Gallery curators"
                  className="w-full aspect-[4/5] object-cover shadow-xl border border-outline/10"
                />
              </div>

              {/* Right Column - Schedule Appointment Form */}
              <div className="space-y-8 fade-in-section">
                <div>
                  <span className="font-body text-[10px] md:text-xs tracking-[0.15em] text-tertiary font-bold mb-3 block uppercase">
                    Private Access
                  </span>
                  <h3 className="text-3xl md:text-5xl font-semibold tracking-tight text-primary">
                    Experience the Art
                  </h3>
                  <p className="font-body text-sm md:text-base text-on-surface-variant mt-6 leading-relaxed">
                    Join our lead curators for an intimate, after-hours exploration of the gallery. Gain deeper insights into the artists' processes and the architectural history of Canvas &amp; Co.
                  </p>
                </div>

                {bookingSubmitted ? (
                  <div className="p-8 border border-tertiary/20 bg-background/50 flex flex-col items-center text-center space-y-4 animate-reveal-up">
                    <CheckCircle2 size={36} className="text-tertiary" />
                    <h4 className="text-xl font-medium text-primary">Tour Requested Successfully</h4>
                    <p className="font-body text-xs text-on-surface-variant max-w-xs">
                      We have sent an confirmation request to <span className="underline">{bookingEmail}</span>. A curator will contact you shortly to finalize your request.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleBookingSubmit} className="space-y-5 pt-4">
                    <div className="grid grid-cols-2 gap-4">
                      {/* Public Tour Option */}
                      <div
                        onClick={() => setBookingType('Public')}
                        className={`flex items-center gap-4 p-4 border cursor-pointer transition-all ${
                          bookingType === 'Public' ? 'border-tertiary bg-background' : 'border-outline/15 bg-background/30 hover:border-outline/40'
                        }`}
                      >
                        <Calendar className="text-tertiary" size={18} />
                        <div>
                          <p className="font-body text-xs font-semibold text-primary uppercase tracking-[0.05em]">Public Tours</p>
                          <p className="font-body text-[10px] text-on-surface-variant mt-0.5">Tue—Sat, 2:00 PM</p>
                        </div>
                      </div>

                      {/* Private Curator Option */}
                      <div
                        onClick={() => setBookingType('Private')}
                        className={`flex items-center gap-4 p-4 border cursor-pointer transition-all ${
                          bookingType === 'Private' ? 'border-tertiary bg-background' : 'border-outline/15 bg-background/30 hover:border-outline/40'
                        }`}
                      >
                        <ShieldCheck className="text-tertiary" size={18} />
                        <div>
                          <p className="font-body text-xs font-semibold text-primary uppercase tracking-[0.05em]">Private Tour</p>
                          <p className="font-body text-[10px] text-on-surface-variant mt-0.5">By appointment</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <input
                          type="date"
                          required
                          value={bookingDate}
                          onChange={(e) => setBookingDate(e.target.value)}
                          className="bg-background border border-outline/25 focus:border-tertiary outline-none font-body text-xs px-4 py-3 text-primary placeholder:text-on-surface-variant/50 w-full"
                        />
                        <input
                          type="time"
                          required
                          value={bookingTime}
                          onChange={(e) => setBookingTime(e.target.value)}
                          className="bg-background border border-outline/25 focus:border-tertiary outline-none font-body text-xs px-4 py-3 text-primary placeholder:text-on-surface-variant/50 w-full"
                        />
                      </div>
                      <input
                        type="text"
                        required
                        placeholder="Your Full Name"
                        value={bookingName}
                        onChange={(e) => setBookingName(e.target.value)}
                        className="bg-background border border-outline/25 focus:border-tertiary outline-none font-body text-xs px-4 py-3 text-primary placeholder:text-on-surface-variant/50 w-full"
                      />
                      <input
                        type="email"
                        required
                        placeholder="Your Email Address"
                        value={bookingEmail}
                        onChange={(e) => setBookingEmail(e.target.value)}
                        className="bg-background border border-outline/25 focus:border-tertiary outline-none font-body text-xs px-4 py-3 text-primary placeholder:text-on-surface-variant/50 w-full"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-primary text-on-primary font-body text-xs font-semibold tracking-[0.1em] uppercase py-4 hover:opacity-95 transition-opacity"
                    >
                      Schedule a Visit
                    </button>
                  </form>
                )}
              </div>
            </div>
          </section>

          {/* Section 4: Collected Archive */}
          <section id="collected" className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto fade-in-section">
            <div className="text-center mb-16 space-y-4">
              <span className="font-body text-[10px] md:text-xs tracking-[0.15em] text-tertiary font-bold uppercase">
                The Archives
              </span>
              <h3 className="text-3xl md:text-5xl font-semibold tracking-tight text-primary">
                The Permanent Collection
              </h3>
              <div className="w-24 h-px bg-tertiary mx-auto mt-6" />
            </div>

            <ProjectShowcase 
              items={archiveAcquisitions} 
              onItemClick={(item) => setSelectedArtwork(item as ArtworkDetail)} 
            />

            <div className="mt-20 text-center">
              <button
                onClick={() => {
                  setInquiryType('Digital Archive');
                  setInquiryModalOpen(true);
                }}
                className="inline-flex items-center gap-3 group text-primary hover:text-tertiary transition-colors"
              >
                <span className="font-body text-xs tracking-[0.15em] uppercase border-b border-primary/20 pb-1 group-hover:border-tertiary">
                  Explore the Digital Archive
                </span>
                <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform duration-300" />
              </button>
            </div>
          </section>

          {/* Section 5: About & Mission */}
          <section id="about" className="py-section-gap border-t border-outline/10 fade-in-section bg-surface-container-low transition-colors duration-500">
            <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
                
                {/* Mission Statement */}
                <div className="md:col-span-5 space-y-6">
                  <span className="font-body text-[10px] md:text-xs tracking-[0.15em] text-tertiary font-bold uppercase block">
                    Our Mission
                  </span>
                  <h3 className="text-3xl md:text-5xl font-semibold tracking-tight text-primary leading-tight">
                    Curating the Future of Modern Heritage
                  </h3>
                  <div className="space-y-6 text-on-surface-variant font-body text-sm md:text-base leading-relaxed">
                    <p>
                      Founded in 2024, Canvas &amp; Co was established to bridge the gap between traditional prestige and contemporary innovation. Our space is more than a gallery; it is a sanctuary for the curious.
                    </p>
                    <p>
                      We partner with global institutions and private estates to bring never-before-seen works to our audience, ensuring that the legacy of great art continues to evolve.
                    </p>
                  </div>
                </div>

                {/* Details list & Newsletter Form */}
                <div className="md:col-span-6 md:col-start-7 mt-12 md:mt-0 flex flex-col justify-between">
                  <div className="grid grid-cols-2 gap-12">
                    <div>
                      <h4 className="font-body text-[10px] font-bold tracking-[0.1em] text-primary uppercase mb-3">Location</h4>
                      <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                        128 Curzon St.<br />London, W1J 7TQ<br />United Kingdom
                      </p>
                    </div>
                    <div>
                      <h4 className="font-body text-[10px] font-bold tracking-[0.1em] text-primary uppercase mb-3">Hours</h4>
                      <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                        Mon: Closed<br />Tue — Sat: 10:00 — 19:00<br />Sun: 12:00 — 17:00
                      </p>
                    </div>
                    <div>
                      <h4 className="font-body text-[10px] font-bold tracking-[0.1em] text-primary uppercase mb-3">Inquiries</h4>
                      <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                        hello@canvasandco.com<br />+44 20 7946 0123
                      </p>
                    </div>
                    <div>
                      <h4 className="font-body text-[10px] font-bold tracking-[0.1em] text-primary uppercase mb-3">Social</h4>
                      <p className="font-body text-xs text-on-surface-variant leading-relaxed flex flex-col gap-1">
                        <a href="#" className="hover:text-tertiary transition-colors">Instagram</a>
                        <a href="#" className="hover:text-tertiary transition-colors">Artsy</a>
                        <a href="#" className="hover:text-tertiary transition-colors">LinkedIn</a>
                      </p>
                    </div>
                  </div>

                  {/* Newsletter Block */}
                  <div className="mt-16 p-6 md:p-8 border border-outline/10 bg-background transition-colors duration-500">
                    <h4 className="text-xl md:text-2xl font-medium text-primary mb-2 italic">Newsletter</h4>
                    <p className="font-body text-xs text-on-surface-variant mb-6 leading-relaxed">
                      Receive exclusive invitations to preview nights and artist talks.
                    </p>
                    {newsletterSubmitted ? (
                      <div className="flex items-center gap-3 p-4 border border-tertiary/20 bg-tertiary/5 animate-reveal-up">
                        <CheckCircle2 size={16} className="text-tertiary" />
                        <span className="font-body text-xs text-primary font-medium">Thank you for joining our curators!</span>
                      </div>
                    ) : (
                      <form onSubmit={handleNewsletterSubmit} className="flex gap-4">
                        <input
                          type="email"
                          required
                          value={newsletterEmail}
                          onChange={(e) => setNewsletterEmail(e.target.value)}
                          placeholder="Your Email Address"
                          className="bg-transparent border-b border-outline/30 focus:border-tertiary outline-none font-body text-xs py-2 flex-grow text-primary placeholder:text-on-surface-variant/40"
                        />
                        <button
                          type="submit"
                          className="font-body text-xs font-semibold text-primary border-b border-primary pb-1 hover:text-tertiary hover:border-tertiary transition-colors duration-300 uppercase tracking-[0.05em]"
                        >
                          Join
                        </button>
                      </form>
                    )}
                  </div>
                </div>

              </div>
            </div>
          </section>
        </main>

         {/* Footer */}
        <footer className="bg-background border-t border-outline/10 py-16 transition-colors duration-500">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop flex flex-col md:flex-row justify-between items-center gap-8">
            <a href="#hero" className="font-display text-lg text-primary tracking-[0.1em] uppercase hover:text-tertiary transition-colors">
              Canvas &amp; Co
            </a>
            <div className="flex flex-wrap justify-center gap-8">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  openInfoModal(
                    "Privacy Policy",
                    "At Canvas & Co, we hold client privacy in the highest regard. Any client curations, purchase history, and personal advisory records are kept strictly confidential. We do not sell or share your data with external brokers or advertisers. All web interactions are protected by modern encryption standards."
                  );
                }}
                className="font-body text-xs text-on-surface-variant hover:text-tertiary tracking-wider uppercase transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  openInfoModal(
                    "Terms of Service",
                    "By accessing the silent curations and galleries of Canvas & Co (whether virtually or in-person), you agree to respect the physical and intellectual properties displayed. Photography and reproduction of contemporary works are subject to artist estate permissions. Please consult our advisors for commercial usage licenses."
                  );
                }}
                className="font-body text-xs text-on-surface-variant hover:text-tertiary tracking-wider uppercase transition-colors cursor-pointer"
              >
                Terms of Service
              </button>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  openInfoModal(
                    "Press Kit",
                    "For media inquiries, institutional catalogs, and publication assets, please submit a request in our inquiry center. The digital press archive contains high-resolution curatorial imagery, artist bios, and architectural history folders."
                  );
                }}
                className="font-body text-xs text-on-surface-variant hover:text-tertiary tracking-wider uppercase transition-colors cursor-pointer"
              >
                Press Kit
              </button>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  setInquiryType('General');
                  setInquiryModalOpen(true);
                }}
                className="font-body text-xs text-on-surface-variant hover:text-tertiary tracking-wider uppercase transition-colors cursor-pointer"
              >
                Contact
              </button>
            </div>
            <p className="font-body text-xs text-on-surface-variant tracking-wider">
              &copy; {new Date().getFullYear()} Canvas &amp; Co. All rights reserved.
            </p>
          </div>
        </footer>

        {/* Interactive Lightbox Details Modal */}
        {selectedArtwork && (
          <div className="fixed inset-0 z-50 bg-[#000]/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div
              className="bg-background max-w-4xl w-full flex flex-col md:flex-row border border-outline/25 relative animate-reveal-up"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedArtwork(null)}
                className="absolute top-4 right-4 p-2 bg-black/60 hover:bg-black/85 text-white z-10 transition-colors"
                aria-label="Close modal"
              >
                <X size={16} />
              </button>

              {/* Graphic half */}
              <div className="md:w-1/2 bg-black flex items-center justify-center aspect-video md:aspect-auto">
                <img
                  src={selectedArtwork.image}
                  alt={selectedArtwork.title}
                  className="max-h-[500px] object-contain w-full"
                />
              </div>

              {/* Detail info half */}
              <div className="md:w-1/2 p-6 md:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <span className="font-body text-[10px] tracking-[0.15em] text-tertiary font-bold uppercase block">
                    {selectedArtwork.artist || 'Acquisition Entry'}
                  </span>
                  <h4 className="text-2xl md:text-3xl font-semibold text-primary leading-tight">
                    {selectedArtwork.title}
                  </h4>
                  {selectedArtwork.medium && (
                    <div className="flex flex-wrap gap-2 pt-2">
                      <span className="px-3 py-1 border border-outline/20 font-body text-[10px] text-on-surface-variant uppercase tracking-wider">
                        {selectedArtwork.medium}
                      </span>
                      {selectedArtwork.dimensions && (
                        <span className="px-3 py-1 border border-outline/20 font-body text-[10px] text-on-surface-variant uppercase tracking-wider">
                          {selectedArtwork.dimensions}
                        </span>
                      )}
                    </div>
                  )}
                  <p className="font-body text-xs md:text-sm text-on-surface-variant leading-relaxed pt-2">
                    {selectedArtwork.description}
                  </p>
                </div>

                <div className="flex gap-4 pt-4 border-t border-outline/10">
                  <button
                    onClick={() => {
                      setInquiryType(selectedArtwork.title ? `Inquiry on "${selectedArtwork.title}"` : `Inquiry on ${selectedArtwork.no}`);
                      setInquiryModalOpen(true);
                      setSelectedArtwork(null);
                    }}
                    className="flex-grow bg-primary text-on-primary font-body text-xs font-semibold tracking-wider uppercase py-3.5 hover:opacity-90 transition-opacity"
                  >
                    Request Pricing
                  </button>
                  <button
                    onClick={() => setSelectedArtwork(null)}
                    className="px-6 border border-outline/25 text-primary hover:border-primary font-body text-xs uppercase tracking-wider transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Global Inquiry Overlay Modal */}
        {inquiryModalOpen && (
          <div className="fixed inset-0 z-50 bg-[#000]/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-background max-w-md w-full border border-outline/25 p-8 relative animate-reveal-up">
              
              <button
                onClick={() => setInquiryModalOpen(false)}
                className="absolute top-4 right-4 p-2 text-on-surface hover:text-tertiary transition-colors"
                aria-label="Close"
              >
                <X size={18} />
              </button>

              <div className="mb-6">
                <span className="font-body text-[10px] tracking-[0.15em] text-tertiary font-bold uppercase block mb-1">
                  Private Office
                </span>
                <h4 className="text-2xl font-semibold text-primary">Submit Inquiry</h4>
                <p className="font-body text-xs text-on-surface-variant mt-2">
                  Topic: <span className="text-tertiary font-medium">{inquiryType}</span>
                </p>
              </div>

              {inquirySubmitted ? (
                <div className="py-12 flex flex-col items-center justify-center space-y-4 text-center">
                  <CheckCircle2 size={36} className="text-tertiary" />
                  <h5 className="text-lg font-medium text-primary">Inquiry Sent</h5>
                  <p className="font-body text-xs text-on-surface-variant max-w-xs">
                    Your inquiry has been successfully transmitted to our silent curatorial advisors. We will get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-4">
                  <div className="space-y-4">
                    <div>
                      <label className="font-body text-[10px] font-bold tracking-[0.1em] uppercase text-on-surface-variant mb-1 block">Full Name</label>
                      <input
                        type="text"
                        required
                        className="bg-transparent border border-outline/25 focus:border-tertiary outline-none font-body text-xs px-4 py-3 text-primary w-full"
                      />
                    </div>
                    <div>
                      <label className="font-body text-[10px] font-bold tracking-[0.1em] uppercase text-on-surface-variant mb-1 block">Email Address</label>
                      <input
                        type="email"
                        required
                        className="bg-transparent border border-outline/25 focus:border-tertiary outline-none font-body text-xs px-4 py-3 text-primary w-full"
                      />
                    </div>
                    <div>
                      <label className="font-body text-[10px] font-bold tracking-[0.1em] uppercase text-on-surface-variant mb-1 block">Message</label>
                      <textarea
                        required
                        rows={4}
                        placeholder="Please write details of your pricing inquiry, private curation request, or questions here..."
                        className="bg-transparent border border-outline/25 focus:border-tertiary outline-none font-body text-xs px-4 py-3 text-primary w-full resize-none placeholder:text-on-surface-variant/40"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-primary text-on-primary font-body text-xs font-semibold tracking-wider uppercase py-4 hover:opacity-90 transition-opacity mt-2"
                  >
                    Submit Request
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

        {/* Policy & Information Modal */}
        {infoModalOpen && (
          <div className="fixed inset-0 z-50 bg-[#000]/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-background max-w-md w-full border border-outline/25 p-8 relative animate-reveal-up" onClick={(e) => e.stopPropagation()}>
              
              <button
                onClick={() => setInfoModalOpen(false)}
                className="absolute top-4 right-4 p-2 text-on-surface hover:text-tertiary transition-colors"
                aria-label="Close"
              >
                <X size={18} />
              </button>

              <div className="mb-6">
                <span className="font-body text-[10px] tracking-[0.15em] text-tertiary font-bold uppercase block mb-1">
                  Information Desk
                </span>
                <h4 className="text-2xl font-semibold text-primary">{infoModalTitle}</h4>
              </div>

              <div className="font-body text-xs md:text-sm text-on-surface-variant leading-relaxed space-y-4 pt-4 border-t border-outline/10">
                <p>{infoModalContent}</p>
              </div>

              <div className="pt-6 mt-6 border-t border-outline/10">
                <button
                  onClick={() => setInfoModalOpen(false)}
                  className="w-full bg-primary text-on-primary font-body text-xs font-semibold tracking-wider uppercase py-3.5 hover:opacity-90 transition-opacity"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </>
  );
}
