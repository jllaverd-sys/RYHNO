import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ryhnoLogo from "@/assets/ryhno-logo.png";

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
};

const solutions = [{
  name: "Missed Call Text Back",
  href: "/solutions/missed-call-text-back"
}, {
  name: "Custom Solutions",
  href: "/solutions/custom-automations"
}, {
  name: "Website Design",
  href: "/solutions/website-design"
}];

const links = [{
  name: "Home",
  href: "/"
}, {
  name: "About",
  href: "/about"
}, {
  name: "FAQs",
  href: "/faqs"
}];

export function Footer() {
  return (
    <footer className="bg-secondary text-foreground">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <img src={ryhnoLogo} alt="ryhno.ai" className="h-24 md:h-32 w-auto object-contain" />
            </div>
            <p className="text-muted-foreground mb-6">
              Simplifying <span className="bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] bg-clip-text text-transparent">AI</span> for small businesses. No tech expertise required.
            </p>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Solutions</h4>
            <ul className="space-y-3">
              {solutions.map(solution => (
                <li key={solution.name}>
                  <Link to={solution.href} onClick={scrollToTop} className="flex items-center gap-2 group">
                    <span className="text-muted-foreground group-hover:bg-gradient-to-r group-hover:from-[hsl(var(--cyan))] group-hover:to-[hsl(var(--purple))] group-hover:bg-clip-text group-hover:text-transparent transition-colors">
                      {solution.name}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[hsl(var(--purple))] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Company</h4>
            <ul className="space-y-3">
              {links.map(link => (
                <li key={link.name}>
                  <Link to={link.href} onClick={scrollToTop} className="text-muted-foreground hover:bg-gradient-to-r hover:from-[hsl(var(--cyan))] hover:to-[hsl(var(--purple))] hover:bg-clip-text hover:text-transparent transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-muted-foreground">
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
                  <defs>
                    <linearGradient id="mailGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="hsl(var(--cyan))" />
                      <stop offset="100%" stopColor="hsl(var(--purple))" />
                    </linearGradient>
                  </defs>
                  <rect x="2" y="4" width="20" height="16" rx="2" stroke="url(#mailGradient)" strokeWidth="2" />
                  <path d="M22 7L13.03 12.7a1.94 1.94 0 01-2.06 0L2 7" stroke="url(#mailGradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                jeremy@ryhno.ca
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
                  <defs>
                    <linearGradient id="phoneGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="hsl(var(--cyan))" />
                      <stop offset="100%" stopColor="hsl(var(--purple))" />
                    </linearGradient>
                  </defs>
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" stroke="url(#phoneGradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                (236) 457-2701
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
            <p className="text-muted-foreground text-sm">© 2025 Ryhno.ai All Rights Reserved.</p>
            <span className="hidden sm:inline text-muted-foreground/40">•</span>
            <p className="text-muted-foreground text-sm flex items-center gap-1.5">
              <span role="img" aria-label="Canadian flag" className="text-sm">🇨🇦</span>
              Proudly serving Canadian businesses
            </p>
          </div>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link 
              to="/privacy-policy" 
              onClick={scrollToTop}
              className="hover:bg-gradient-to-r hover:from-[hsl(var(--cyan))] hover:to-[hsl(var(--purple))] hover:bg-clip-text hover:text-transparent transition-colors"
            >
              Privacy Policy
            </Link>
            <Link 
              to="/terms-of-service" 
              onClick={scrollToTop}
              className="hover:bg-gradient-to-r hover:from-[hsl(var(--cyan))] hover:to-[hsl(var(--purple))] hover:bg-clip-text hover:text-transparent transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}