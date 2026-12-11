import { Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  Menu,
  X,
  Sparkles,
  ShieldCheck,
  Instagram,
  Facebook,
  MessageCircle,
  Map,
  Handshake,
  HelpCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { IMAGES } from "@/lib/images";
import { Logo } from "@/components/Logo";
export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 30);
        ticking = false;
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Banner Contact Bar */}
      <div className="bg-primary text-primary-foreground text-xs py-2 px-4 sm:px-8 border-b border-primary/20">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-5">
            <a
              href="tel:+212630373745"
              className="flex items-center gap-1.5 hover:text-accent transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-accent" />
              <span>+212 630 373 745</span>
            </a>
            <a
              href="mailto:contact@moroccoflawlesstravel.com"
              className="hidden sm:flex items-center gap-1.5 hover:text-accent transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-accent" />
              <span>contact@moroccoflawlesstravel.com</span>
            </a>
            <div className="hidden md:flex items-center gap-1.5 text-primary-foreground/80">
              <MapPin className="w-3.5 h-3.5 text-accent" />
              <span>Marrakech, Morocco</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden lg:inline text-accent font-medium text-[11px] tracking-wider uppercase">
              Locally Owned Moroccan Tour Operator
            </span>
            <Link
              to="/custom-trip"
              className="inline-flex items-center gap-1 text-accent hover:underline font-semibold text-xs"
            >
              <Sparkles className="w-3 h-3" />
              <span>Plan My Trip</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Glass Navigation Bar */}
      <div
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? "bg-background shadow-md py-3 border-b border-border/40"
            : "bg-background py-4 border-b border-border/20"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <Logo variant="header" className="group-hover:opacity-95 transition-opacity" />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link
              to="/"
              activeProps={{ className: "text-accent font-semibold" }}
              className="text-sm font-medium text-foreground hover:text-accent transition-colors"
            >
              Home
            </Link>

            <Link
              to="/about"
              activeProps={{ className: "text-accent font-semibold" }}
              className="text-sm font-medium text-foreground hover:text-accent transition-colors"
            >
              About
            </Link>

            <Link
              to="/founder"
              activeProps={{ className: "text-accent font-semibold" }}
              className="text-sm font-medium text-foreground hover:text-accent transition-colors"
            >
              Founder
            </Link>

            <Link
              to="/services"
              activeProps={{ className: "text-accent font-semibold" }}
              className="text-sm font-medium text-foreground hover:text-accent transition-colors"
            >
              Tours
            </Link>

            <Link
              to="/custom-trip"
              activeProps={{ className: "text-accent font-semibold" }}
              className="text-sm font-medium text-foreground hover:text-accent transition-colors flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-accent" />
              <span>Design Your Trip</span>
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="text-sm font-medium text-foreground hover:text-accent transition-colors flex items-center gap-1 outline-none focus-visible:text-accent">
                  <span>More</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-52">
                <DropdownMenuItem asChild>
                  <Link to="/service-areas" className="flex items-center gap-2">
                    <Map className="w-4 h-4 text-accent" />
                    <span>Destinations</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/travel-agents" className="flex items-center gap-2">
                    <Handshake className="w-4 h-4 text-accent" />
                    <span>For Travel Agents</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/faq" className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-accent" />
                    <span>FAQ</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/contact" className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-accent" />
                    <span>Contact</span>
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Button
              asChild
              className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full font-medium px-5 shadow-sm hidden sm:inline-flex"
            >
              <Link to="/custom-trip">
                <Sparkles className="w-4 h-4 mr-2" />
                <span>Plan My Trip</span>
              </Link>
            </Button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-foreground hover:bg-muted transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-border mt-3 bg-background px-6 py-6 shadow-xl space-y-4 animate-in fade-in slide-in-from-top-2">
            <nav className="flex flex-col space-y-3">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium py-2 border-b border-border/50 text-foreground"
              >
                Home
              </Link>
              <Link
                to="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium py-2 border-b border-border/50 text-foreground"
              >
                About Us
              </Link>
              <Link
                to="/founder"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium py-2 border-b border-border/50 text-foreground"
              >
                Meet The Founder
              </Link>
              <Link
                to="/services"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium py-2 border-b border-border/50 text-foreground"
              >
                Tours & Experiences
              </Link>
              <Link
                to="/service-areas"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium py-2 border-b border-border/50 text-foreground"
              >
                Destinations & Service Areas
              </Link>
              <Link
                to="/custom-trip"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium py-2 border-b border-border/50 text-foreground flex items-center justify-between"
              >
                <span>Design Custom Trip</span>
                <Sparkles className="w-4 h-4 text-accent" />
              </Link>
              <Link
                to="/travel-agents"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium py-2 border-b border-border/50 text-foreground"
              >
                For Travel Agents
              </Link>
              <Link
                to="/faq"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium py-2 border-b border-border/50 text-foreground"
              >
                FAQ
              </Link>
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium py-2 text-foreground"
              >
                Contact Us
              </Link>
            </nav>
            <div className="pt-2">
              <Button asChild className="w-full bg-accent text-accent-foreground rounded-xl">
                <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>
                  Inquire Now
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#12100e] text-stone-200 pt-14 pb-10 border-t border-accent/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
        {/* Column 1: Logo, Contact & Payment Methods (col-span-3) */}
        <div className="lg:col-span-3 space-y-5">
          <Link to="/" className="inline-block">
            <Logo variant="footer" />
          </Link>

          <div className="space-y-2.5 text-xs text-stone-300">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
              <span>LOT. SIDI ABBAD N°341, RDC BUREAU N°4, Marrakech, Morocco</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-accent shrink-0" />
              <a href="tel:+212630373745" className="hover:text-accent transition-colors">
                (+212) 630 373 745
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <MessageCircle className="w-4 h-4 text-accent shrink-0" />
              <a
                href="https://wa.me/212630373745"
                target="_blank"
                rel="noreferrer"
                className="hover:text-accent transition-colors"
              >
                (+212) 630 373 745 (WhatsApp)
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-accent shrink-0" />
              <a
                href="mailto:contact@moroccoflawlesstravel.com"
                className="hover:text-accent transition-colors break-all"
              >
                contact@moroccoflawlesstravel.com
              </a>
            </div>
          </div>

          <div className="flex items-center gap-2.5 pt-1">
            <a
              href="https://www.facebook.com/moroccoflawless?mibextid=wwXIfr&rdid=S0VqXwerZj427p7g&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1DfZaxKFN1%2F%3Fmibextid%3DwwXIfr%26ref%3D1#"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors text-stone-200"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors text-stone-200"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://wa.me/212630373745"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors text-stone-200"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
          </div>

          {/* Payment Methods */}
          <div className="pt-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-wider text-white/70 mb-2.5">
              Payment Methods
            </h4>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center justify-center h-6 px-1.5 rounded bg-white text-[#1A1F71] font-black italic tracking-wider text-[10px] shadow-xs select-none">
                VISA
              </span>
              <span
                className="inline-flex items-center justify-center h-6 px-1.5 rounded bg-white shadow-xs select-none"
                aria-label="Mastercard"
              >
                <span className="flex items-center -space-x-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#EB001B]" />
                  <span className="w-3 h-3 rounded-full bg-[#F79E1B]/90" />
                </span>
              </span>
              <span
                className="inline-flex items-center justify-center h-6 px-1.5 rounded bg-[#006FCF] text-white font-extrabold text-[7px] tracking-tight leading-tight uppercase text-center shadow-xs select-none"
                aria-label="American Express"
              >
                AMEX
              </span>
              <span
                className="inline-flex items-center justify-center h-6 px-1.5 rounded bg-white shadow-xs select-none"
                aria-label="Maestro"
              >
                <span className="flex items-center -space-x-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#0066A1]" />
                  <span className="w-3 h-3 rounded-full bg-[#CC0000]" />
                </span>
              </span>
              <span
                className="inline-flex items-center justify-center h-6 px-1.5 rounded bg-white text-stone-900 font-extrabold text-[8px] tracking-wider uppercase shadow-xs select-none"
                aria-label="Discover"
              >
                DISC
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#FF6000] mx-0.5" />
                VER
              </span>
              <span
                className="inline-flex items-center justify-center h-6 px-1.5 rounded border border-white/30 bg-black text-white font-medium text-[9px] tracking-tight shadow-xs select-none"
                aria-label="Apple Pay"
              >
                Pay
              </span>
              <span
                className="inline-flex items-center justify-center h-6 px-1.5 rounded border border-white/30 bg-white text-stone-900 font-medium text-[9px] tracking-tight shadow-xs select-none"
                aria-label="Google Pay"
              >
                <span className="text-[#4285F4] font-bold mr-0.5">G</span> Pay
              </span>
              <span
                className="inline-flex items-center justify-center h-6 px-1.5 rounded bg-white font-black italic text-[9px] tracking-tight shadow-xs select-none"
                aria-label="PayPal"
              >
                <span className="text-[#003087]">Pay</span>
                <span className="text-[#0079C1]">Pal</span>
              </span>
            </div>
          </div>
        </div>

        {/* Column 2: Company Navigation (col-span-3) */}
        <div className="lg:col-span-3 space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Company</h3>
          <ul className="space-y-2 text-xs text-stone-300">
            <li>
              <Link to="/about" className="hover:text-accent transition-colors">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/founder" className="hover:text-accent transition-colors">
                Meet The Founder
              </Link>
            </li>
            <li>
              <Link to="/custom-trip" className="hover:text-accent transition-colors">
                Custom Morocco Tour
              </Link>
            </li>
            <li>
              <Link to="/travel-agents" className="hover:text-accent transition-colors">
                For Travel Agents (B2B)
              </Link>
            </li>
            <li>
              <Link to="/service-areas" className="hover:text-accent transition-colors">
                Destinations & Service Areas
              </Link>
            </li>
            <li>
              <Link to="/faq" className="hover:text-accent transition-colors">
                Frequently Asked Questions
              </Link>
            </li>
            <li>
              <Link to="/legal-notice" className="hover:text-accent transition-colors">
                Legal Notice
              </Link>
            </li>
            <li>
              <Link to="/privacy-policy" className="hover:text-accent transition-colors">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-accent transition-colors">
                Terms & Conditions
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-accent transition-colors">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Browse Private Tours (col-span-3) */}
        <div className="lg:col-span-3 space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Browse Private Tours
          </h3>
          <ul className="space-y-2 text-xs text-stone-300">
            <li>
              <Link
                to="/services/$slug"
                params={{ slug: "8-days-discover-morocco-tour-casablanca-to-marrakech" }}
                className="hover:text-accent transition-colors"
              >
                8-Day Discover Morocco Tour
              </Link>
            </li>
            <li>
              <Link
                to="/services/$slug"
                params={{ slug: "8-days-imperial-cities-of-morocco-tour-from-casablanca" }}
                className="hover:text-accent transition-colors"
              >
                8-Day Imperial Cities Tour
              </Link>
            </li>
            <li>
              <Link
                to="/services/$slug"
                params={{ slug: "9-days-private-morocco-tour-imperial-cities-sahara-mountains" }}
                className="hover:text-accent transition-colors"
              >
                9-Day Imperial Cities & Sahara
              </Link>
            </li>
            <li>
              <Link
                to="/services/$slug"
                params={{ slug: "10-days-classic-private-morocco-tour-from-casablanca" }}
                className="hover:text-accent transition-colors"
              >
                10-Day Classic Private Tour
              </Link>
            </li>
            <li>
              <Link
                to="/services/$slug"
                params={{ slug: "11-days-private-luxury-moroccan-tour-from-casablanca" }}
                className="hover:text-accent transition-colors"
              >
                11-Day Private Luxury Tour
              </Link>
            </li>
            <li>
              <Link
                to="/services/$slug"
                params={{ slug: "12-days-private-morocco-tour-cities-sahara-atlas-mountains" }}
                className="hover:text-accent transition-colors"
              >
                12-Day Sahara & Atlas Journey
              </Link>
            </li>
            <li>
              <Link
                to="/services/$slug"
                params={{ slug: "13-day-private-jewish-heritage-tour-of-morocco" }}
                className="hover:text-accent transition-colors"
              >
                13-Day Jewish Heritage Tour
              </Link>
            </li>
            <li>
              <Link
                to="/services/$slug"
                params={{ slug: "14-day-private-morocco-grand-tour-from-casablanca" }}
                className="hover:text-accent transition-colors"
              >
                14-Day Morocco Grand Tour
              </Link>
            </li>
            <li>
              <Link
                to="/services/$slug"
                params={{ slug: "16-day-grand-morocco-private-tour-from-casablanca" }}
                className="hover:text-accent transition-colors"
              >
                16-Day Complete Grand Tour
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Verified Reviews & Partners (col-span-3) */}
        <div className="lg:col-span-3 space-y-5">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-3">
              Verified Reviews
            </h3>

            {/* TourRadar Review Card */}
            <a
              href="https://www.tourradar.com/o/morocco-flawless-travels?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAcGRvZgJleHRuA2FlbQIxMQBzcnRjBmFwcF9pZA85MzY2MTk3NDMzOTI0NTkAAadBji1EVIeRokOlBvIw9xrSpYubAiHuIFSxmZpi92fXQ3gkzCi_6OXH7lQSRA_aem_a2KwA46tzLosBvJTVMcirw"
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
            >
              <div className="relative overflow-hidden rounded-2xl p-4 border-2 border-amber-500 bg-gradient-to-b from-[#142340] via-[#0d1a30] to-[#091122] text-white shadow-xl transition-transform group-hover:scale-[1.02]">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500" />
                <div className="flex items-center justify-between mb-2">
                  <span className="font-extrabold tracking-wider text-xs uppercase text-amber-400">
                    TOURRADAR
                  </span>
                  <span className="text-[10px] font-extrabold uppercase bg-amber-500 text-slate-950 px-2.5 py-0.5 rounded-md shadow-xs">
                    GOLD PARTNER
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-amber-400 my-1.5">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-base leading-none">
                      ★
                    </span>
                  ))}
                </div>
                <div className="flex items-baseline gap-1.5 my-1.5">
                  <span className="text-3xl font-black text-amber-400 leading-none">5.0</span>
                  <span className="text-sm font-semibold text-stone-300">/ 5</span>
                </div>
                <div className="mt-3 text-[11px] text-stone-300 flex items-center justify-between border-t border-white/10 pt-2.5">
                  <span className="font-medium text-stone-300">Verified Traveler Reviews</span>
                  <span className="text-amber-400 font-bold group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                    View →
                  </span>
                </div>
              </div>
            </a>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-3">
              Also Found On
            </h3>
            <div className="space-y-2">
              {/* TripAdvisor Partner Card */}
              <a
                href="https://www.tripadvisor.com/Attraction_Review-g293734-d26492983-Reviews-Morocco_Flawless_Travels-Marrakech_Marrakech_Safi.html"
                target="_blank"
                rel="noopener noreferrer"
                className="block group"
              >
                <div className="relative overflow-hidden rounded-xl p-3.5 border-2 border-[#00af87] bg-white text-slate-900 shadow-md transition-transform group-hover:scale-[1.02]">
                  <div className="absolute top-0 left-0 right-0 h-1 bg-[#00af87]" />
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-xs text-[#00af87] tracking-tight">
                      TripAdvisor
                    </span>
                    <span className="text-[9px] font-extrabold uppercase bg-[#00af87] text-white px-2 py-0.5 rounded">
                      Travelers' Choice
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-[#00af87] my-0.5">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className="inline-block w-2.5 h-2.5 rounded-full bg-[#00af87]"
                      />
                    ))}
                  </div>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-xl font-extrabold text-[#00af87]">5.0</span>
                    <span className="text-[10px] text-slate-500">/ 5 • Rated Excellent</span>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
        <p>© {new Date().getFullYear()} Morocco Flawless Travel SARL AU. All Rights Reserved.</p>
        <div className="flex flex-wrap gap-5 text-stone-300">
          <Link to="/legal-notice" className="hover:text-accent transition-colors">
            Legal Notice
          </Link>
          <Link to="/privacy-policy" className="hover:text-accent transition-colors">
            Privacy Policy
          </Link>
          <Link to="/terms" className="hover:text-accent transition-colors">
            Terms & Conditions
          </Link>
          <Link to="/faq" className="hover:text-accent transition-colors">
            FAQ
          </Link>
          <Link to="/contact" className="hover:text-accent transition-colors">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
