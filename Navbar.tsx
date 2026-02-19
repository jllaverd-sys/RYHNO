import { useState, useRef, useEffect, useCallback } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Phone, MessageSquare, Cog, ArrowRight, DollarSign, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import ryhnoLogo from "@/assets/ryhno-logo.png";

const HEADER_HEIGHT = 80; // Approximate header height in pixels

const solutions = [
  { 
    name: "Missed Call Text Back", 
    description: "Automatically follow up on missed calls",
    href: "/solutions/missed-call-text-back",
    icon: MessageSquare
  },
  { 
    name: "Custom Solutions", 
    description: "Connect calls, texts, CRM, and workflows",
    href: "/solutions/custom-automations",
    icon: Cog
  },
  { 
    name: "Website Design", 
    description: "Custom websites designed, built & hosted",
    href: "/solutions/website-design",
    icon: Globe
  },
];

const pricingLinks = [
  { 
    name: "Missed Call Text Back", 
    description: "View pricing plans",
    href: "/solutions/missed-call-text-back#pricing",
    icon: MessageSquare
  },
  { 
    name: "Custom Solutions", 
    description: "View pricing plans",
    href: "/solutions/custom-automations#pricing",
    icon: Cog
  },
];

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
];

interface NavbarProps {
  onGetStarted?: () => void;
}

export function Navbar({ onGetStarted }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [pricingOpen, setPricingOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const [mobilePricingOpen, setMobilePricingOpen] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState<'below' | 'above'>('below');
  const [horizontalOffset, setHorizontalOffset] = useState(0);
  const [pricingHorizontalOffset, setPricingHorizontalOffset] = useState(0);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const pricingTriggerRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const DROPDOWN_WIDTH = 380;
  const PRICING_DROPDOWN_WIDTH = 400;
  const EDGE_PADDING = 24; // Increased padding from screen edges

  const calculatePosition = useCallback(() => {
    if (!triggerRef.current) return;
    
    const triggerRect = triggerRef.current.getBoundingClientRect();
    const dropdownHeight = 320;
    const viewportHeight = window.innerHeight;
    const viewportWidth = window.innerWidth;
    const spaceBelow = viewportHeight - triggerRect.bottom - 20;
    const spaceAbove = triggerRect.top - HEADER_HEIGHT - 20;
    
    // Vertical positioning
    if (spaceBelow >= dropdownHeight) {
      setDropdownPosition('below');
    } else if (spaceAbove >= dropdownHeight) {
      setDropdownPosition('above');
    } else {
      setDropdownPosition('below');
    }

    // Calculate the actual dropdown width (constrained by viewport)
    const actualDropdownWidth = Math.min(DROPDOWN_WIDTH, viewportWidth - EDGE_PADDING * 2);
    
    // Center the dropdown in the viewport
    const viewportCenter = viewportWidth / 2;
    const dropdownLeft = viewportCenter - actualDropdownWidth / 2;
    
    // Calculate offset from the trigger's position
    // The dropdown is absolutely positioned, so we need to calculate
    // how far left/right from the trigger it should be
    const triggerLeft = triggerRect.left;
    const offset = dropdownLeft - triggerLeft;
    
    setHorizontalOffset(offset);
  }, []);

  const calculatePricingPosition = useCallback(() => {
    if (!pricingTriggerRef.current) return;
    
    const triggerRect = pricingTriggerRef.current.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    
    const actualDropdownWidth = Math.min(PRICING_DROPDOWN_WIDTH, viewportWidth - EDGE_PADDING * 2);
    const viewportCenter = viewportWidth / 2;
    const dropdownLeft = viewportCenter - actualDropdownWidth / 2;
    const triggerLeft = triggerRect.left;
    const offset = dropdownLeft - triggerLeft;
    
    setPricingHorizontalOffset(offset);
  }, []);

  useEffect(() => {
    if (solutionsOpen) {
      calculatePosition();
      window.addEventListener('resize', calculatePosition);
      window.addEventListener('scroll', calculatePosition);
      return () => {
        window.removeEventListener('resize', calculatePosition);
        window.removeEventListener('scroll', calculatePosition);
      };
    }
  }, [solutionsOpen, calculatePosition]);

  useEffect(() => {
    if (pricingOpen) {
      calculatePricingPosition();
      window.addEventListener('resize', calculatePricingPosition);
      window.addEventListener('scroll', calculatePricingPosition);
      return () => {
        window.removeEventListener('resize', calculatePricingPosition);
        window.removeEventListener('scroll', calculatePricingPosition);
      };
    }
  }, [pricingOpen, calculatePricingPosition]);

  const handlePricingClick = (href: string) => {
    setPricingOpen(false);
    setMobilePricingOpen(false);
    setIsOpen(false);
    const [path, hash] = href.split('#');
    
    // First scroll to top, then navigate
    window.scrollTo({ top: 0, behavior: 'instant' });
    navigate(path);
    
    // Wait for page transition animation (300ms) + render time
    setTimeout(() => {
      const element = document.getElementById(hash);
      if (element) {
        const headerOffset = HEADER_HEIGHT + 20;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    }, 400);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <nav className="container mx-auto px-6 py-2">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center gap-2"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <img 
              src={ryhnoLogo} 
              alt="ryhno.ai" 
              className="h-24 md:h-32 w-auto -my-6 md:-my-8"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className={`font-medium transition-colors hover:text-primary ${
                  location.pathname === link.href ? "nav-link-active" : "text-foreground"
                }`}
              >
                {link.name}
              </Link>
            ))}

            {/* Solutions Dropdown */}
            <div className="relative">
              <button
                ref={triggerRef}
                onMouseEnter={() => setSolutionsOpen(true)}
                onMouseLeave={() => setSolutionsOpen(false)}
                className={`flex items-center gap-1 font-medium transition-colors hover:text-primary ${
                  location.pathname.includes("/solutions") ? "nav-link-active" : "text-foreground"
                }`}
              >
                Solutions
                <ChevronDown className={`w-4 h-4 transition-transform ${solutionsOpen ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {solutionsOpen && (
                  <motion.div
                    ref={dropdownRef}
                    initial={{ opacity: 0, y: dropdownPosition === 'below' ? 10 : -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: dropdownPosition === 'below' ? 10 : -10, scale: 0.95 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    onMouseEnter={() => setSolutionsOpen(true)}
                    onMouseLeave={() => setSolutionsOpen(false)}
                    className={`absolute bg-card/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-border/50 overflow-hidden ${
                      dropdownPosition === 'below' 
                        ? 'top-full mt-3' 
                        : 'bottom-full mb-3'
                    }`}
                    style={{
                      width: `min(${DROPDOWN_WIDTH}px, calc(100vw - ${EDGE_PADDING * 2}px))`,
                      maxWidth: `calc(100vw - ${EDGE_PADDING * 2}px)`,
                      left: `${horizontalOffset}px`,
                      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 40px -12px hsl(var(--cyan) / 0.1)',
                      maxHeight: `calc(100vh - ${HEADER_HEIGHT + 40}px)`,
                    }}
                  >
                    {/* Gradient accent line at top/bottom based on position */}
                    {dropdownPosition === 'below' && (
                      <div className="h-1 w-full bg-gradient-to-r from-[hsl(var(--cyan))] via-[hsl(var(--primary))] to-[hsl(var(--purple))]" />
                    )}
                    
                    <div className="p-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3 px-3">
                        Our Solutions
                      </p>
                      <div className="space-y-1">
                        {solutions.map((solution) => {
                          const Icon = solution.icon;
                          return (
                            <Link
                              key={solution.name}
                              to={solution.href}
                              onClick={() => { setSolutionsOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                              className="group flex items-start gap-4 px-3 py-3 rounded-xl hover:bg-gradient-to-r hover:from-[hsl(var(--cyan)/0.1)] hover:to-[hsl(var(--purple)/0.1)] transition-all duration-300"
                            >
                              {/* Icon with gradient background */}
                              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-[hsl(var(--cyan)/0.2)] to-[hsl(var(--purple)/0.2)] flex items-center justify-center group-hover:from-[hsl(var(--cyan)/0.3)] group-hover:to-[hsl(var(--purple)/0.3)] transition-all duration-300">
                                <Icon className="w-5 h-5 text-[hsl(var(--cyan))] group-hover:text-[hsl(var(--purple))] transition-colors duration-300" />
                              </div>
                              
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="font-semibold text-foreground group-hover:bg-gradient-to-r group-hover:from-[hsl(var(--cyan))] group-hover:to-[hsl(var(--purple))] group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                                    {solution.name}
                                  </span>
                                  <ArrowRight className="w-4 h-4 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                                </div>
                                <p className="text-sm text-muted-foreground mt-0.5">
                                  {solution.description}
                                </p>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                    
                    {dropdownPosition === 'above' && (
                      <div className="h-1 w-full bg-gradient-to-r from-[hsl(var(--cyan))] via-[hsl(var(--primary))] to-[hsl(var(--purple))]" />
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Pricing Dropdown */}
            <div className="relative">
              <button
                ref={pricingTriggerRef}
                onMouseEnter={() => setPricingOpen(true)}
                onMouseLeave={() => setPricingOpen(false)}
                className="flex items-center gap-1 font-medium transition-colors hover:text-primary text-foreground"
              >
                Pricing
                <ChevronDown className={`w-4 h-4 transition-transform ${pricingOpen ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {pricingOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    onMouseEnter={() => setPricingOpen(true)}
                    onMouseLeave={() => setPricingOpen(false)}
                    className="absolute top-full mt-3 bg-card/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-border/50 overflow-hidden"
                    style={{
                      width: `min(${PRICING_DROPDOWN_WIDTH}px, calc(100vw - ${EDGE_PADDING * 2}px))`,
                      maxWidth: `calc(100vw - ${EDGE_PADDING * 2}px)`,
                      left: `${pricingHorizontalOffset}px`,
                      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 40px -12px hsl(var(--cyan) / 0.1)',
                    }}
                  >
                    <div className="h-1 w-full bg-gradient-to-r from-[hsl(var(--cyan))] via-[hsl(var(--primary))] to-[hsl(var(--purple))]" />
                    
                    <div className="p-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3 px-3">
                        Pricing by Solution
                      </p>
                      <div className="space-y-1">
                        {pricingLinks.map((item) => {
                          const Icon = item.icon;
                          return (
                            <button
                              key={item.name}
                              onClick={() => handlePricingClick(item.href)}
                              className="group flex items-start gap-4 px-3 py-3 rounded-xl hover:bg-gradient-to-r hover:from-[hsl(var(--cyan)/0.1)] hover:to-[hsl(var(--purple)/0.1)] transition-all duration-300 w-full text-left"
                            >
                              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-[hsl(var(--cyan)/0.2)] to-[hsl(var(--purple)/0.2)] flex items-center justify-center group-hover:from-[hsl(var(--cyan)/0.3)] group-hover:to-[hsl(var(--purple)/0.3)] transition-all duration-300">
                                <Icon className="w-5 h-5 text-[hsl(var(--cyan))] group-hover:text-[hsl(var(--purple))] transition-colors duration-300" />
                              </div>
                              
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="font-semibold text-foreground group-hover:bg-gradient-to-r group-hover:from-[hsl(var(--cyan))] group-hover:to-[hsl(var(--purple))] group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                                    {item.name}
                                  </span>
                                  <ArrowRight className="w-4 h-4 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                                </div>
                                <p className="text-sm text-muted-foreground mt-0.5">
                                  {item.description}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* FAQs Link */}
            <Link
              to="/faqs"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className={`font-medium transition-colors hover:text-primary ${
                location.pathname === "/faqs" ? "nav-link-active" : "text-foreground"
              }`}
            >
              FAQs
            </Link>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button 
              size="lg" 
              onClick={onGetStarted}
              className="relative overflow-hidden text-primary-foreground font-semibold hover:-translate-y-0.5 transition-all"
              style={{
                background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--purple)))'
              }}
            >
              Book a Strategy Call
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden mt-4 pb-4"
            >
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => { setIsOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="font-medium py-2"
                  >
                    {link.name}
                  </Link>
                ))}
                {/* Solutions Dropdown */}
                <div className="border-t border-border pt-4">
                  <button
                    onClick={() => setMobileSolutionsOpen(!mobileSolutionsOpen)}
                    className="flex items-center justify-between w-full font-medium py-2"
                  >
                    Solutions
                    <ChevronDown className={`w-4 h-4 transition-transform ${mobileSolutionsOpen ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {mobileSolutionsOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        {solutions.map((solution) => {
                          const Icon = solution.icon;
                          return (
                            <Link
                              key={solution.name}
                              to={solution.href}
                              onClick={() => { setIsOpen(false); setMobileSolutionsOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                              className="flex items-center gap-3 py-3 pl-2"
                            >
                              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[hsl(var(--cyan)/0.2)] to-[hsl(var(--purple)/0.2)] flex items-center justify-center">
                                <Icon className="w-4 h-4 text-[hsl(var(--cyan))]" />
                              </div>
                              <div>
                                <span className="font-medium block">{solution.name}</span>
                                <span className="text-xs text-muted-foreground">{solution.description}</span>
                              </div>
                            </Link>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Pricing Dropdown */}
                <div className="border-t border-border pt-4">
                  <button
                    onClick={() => setMobilePricingOpen(!mobilePricingOpen)}
                    className="flex items-center justify-between w-full font-medium py-2"
                  >
                    Pricing
                    <ChevronDown className={`w-4 h-4 transition-transform ${mobilePricingOpen ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {mobilePricingOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        {pricingLinks.map((item) => {
                          const Icon = item.icon;
                          return (
                            <button
                              key={item.name}
                              onClick={() => { setIsOpen(false); setMobilePricingOpen(false); handlePricingClick(item.href); }}
                              className="flex items-center gap-3 py-3 pl-2 w-full text-left"
                            >
                              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[hsl(var(--cyan)/0.2)] to-[hsl(var(--purple)/0.2)] flex items-center justify-center">
                                <Icon className="w-4 h-4 text-[hsl(var(--cyan))]" />
                              </div>
                              <div>
                                <span className="font-medium block">{item.name}</span>
                                <span className="text-xs text-muted-foreground">{item.description}</span>
                              </div>
                            </button>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* FAQs Link */}
                <div className="border-t border-border pt-4">
                  <Link
                    to="/faqs"
                    onClick={() => { setIsOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="font-medium py-2 block"
                  >
                    FAQs
                  </Link>
                </div>
                <Button 
                  size="lg" 
                  className="mt-4 text-primary-foreground font-semibold"
                  style={{
                    background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--purple)))'
                  }}
                  onClick={() => { setIsOpen(false); onGetStarted?.(); }}
                >
                  Book a Strategy Call
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}