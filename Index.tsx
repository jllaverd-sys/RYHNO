import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { Phone, Clock, TrendingUp, Users, CheckCircle, ArrowRight, ChevronDown, BookOpen, PlayCircle, DollarSign, PhoneOff, Headphones, Settings, Zap, MessageSquare, Bot } from "lucide-react";
import { TypewriterTextWithLogo } from "@/components/TypewriterTextWithLogo";
import { TypewriterText } from "@/components/TypewriterText";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { ContactFormDialog } from "@/components/ContactFormDialog";
import { DemoDialog } from "@/components/DemoDialog";
import AnimatedBenefitsSection from "@/components/AnimatedBenefitsSection";
import heroBackground from "@/assets/hero-background.jpg";
const stats = [{
  value: "90%",
  label: "of leads never convert if not contacted quickly after first inquiry"
}, {
  value: "78%",
  label: "of customers buy from the first company that responds to their inquiry"
}, {
  value: "21×",
  label: "more likely to convert when contacted within 5 minutes vs. 30 minutes"
}];
const benefits = [{
  icon: Clock,
  title: "Save Time",
  description: "Automate repetitive tasks and focus on what matters most—growing your business."
}, {
  icon: TrendingUp,
  title: "Increase Revenue",
  description: "Never miss a lead again. Convert more inquiries into paying customers."
}, {
  icon: Users,
  title: "Better Customer Experience",
  description: "Provide instant, 24/7 responses that delight your customers."
}, {
  icon: Zap,
  title: "Easy Setup",
  description: "No tech expertise required. We handle everything for you."
}];
const solutions = [{
  icon: MessageSquare,
  title: "Missed Call Text Back",
  description: "Never lose a lead to a missed call. We build custom agents for your business that automatically send personalized text messages and book appointments for customers who couldn't reach you.",
  href: "/solutions/missed-call-text-back",
  color: "bg-teal/10 text-teal"
}, {
  icon: Zap,
  title: "Custom Solutions",
  description: "Streamline your unique workflows with tailored automation solutions designed specifically for your business.",
  href: "/solutions/custom-automations",
  color: "bg-primary/10 text-primary"
}];
const fadeInUp = {
  initial: {
    opacity: 0,
    y: 30
  },
  animate: {
    opacity: 1,
    y: 0
  },
  transition: {
    duration: 0.6
  }
};
const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};
export default function Index() {
  const navigate = useNavigate();
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  const scrollToTopAndNavigate = (path: string) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToPricing = (path: string) => {
    // First scroll to top, then navigate
    window.scrollTo({ top: 0, behavior: 'instant' });
    navigate(path);
    
    // Wait for page transition animation (300ms) + render time
    setTimeout(() => {
      const pricingSection = document.getElementById('pricing');
      if (pricingSection) {
        const headerOffset = 100; // Account for fixed header
        const elementPosition = pricingSection.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    }, 400);
  };
  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight - 80,
      behavior: 'smooth'
    });
  };
  return <Layout onGetStarted={() => setIsContactOpen(true)}>
      <SEO canonicalPath="/" />
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Dark to blue-cyan-purple gradient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-foreground via-[hsl(250,40%,15%)] to-[hsl(270,50%,25%)]" />
        

        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
        backgroundSize: '60px 60px'
      }} />

        {/* Floating particles */}
        {[...Array(20)].map((_, i) => <motion.div key={i} className="absolute w-1 h-1 rounded-full bg-primary/40" style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`
      }} animate={{
        y: [0, -30, 0],
        opacity: [0.2, 0.6, 0.2]
      }} transition={{
        duration: 4 + Math.random() * 4,
        repeat: Infinity,
        delay: Math.random() * 2,
        ease: "easeInOut"
      }} />)}

        <div className="container mx-auto px-6 py-20 relative z-10">
          <motion.div initial="initial" animate="animate" variants={staggerContainer} className="max-w-4xl">
            <motion.div variants={fadeInUp} className="flex items-center gap-2 mb-4">
              <span role="img" aria-label="Canadian flag" className="text-base">🇨🇦</span>
              <p className="section-label">
                AI Solutions for Canadian Small Business
              </p>
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="font-display font-bold text-5xl md:text-7xl lg:text-8xl leading-[0.95] mb-6 text-background">
              <TypewriterText 
                text="Every missed call is a customer calling your competitor next."
                baseSpeed={90}
                variance={25}
                highlightWord="missed call"
                highlightClass="bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] bg-clip-text text-transparent"
              />
            </motion.h1>

            <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-background/60 max-w-2xl mb-10">
              <span>If you don't answer, someone else will. We make sure you respond instantly, every time with </span>
              <TypewriterTextWithLogo 
                text="Ryhno" 
                baseSpeed={100} 
                variance={30}
                logoPlaceholder="Ryhno"
              />
            </motion.p>

            {/* Solution Navigation Buttons */}
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-3 mt-2">
              {/* Bold TRY IT NOW button */}
              <button
                onClick={() => scrollToTopAndNavigate("/solutions/missed-call-text-back")}
                className="group relative flex items-center gap-3 px-8 py-4 rounded-full overflow-hidden transition-all duration-300"
              >
                {/* Solid gradient fill */}
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))]" />
                
                {/* Glow effect */}
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] blur-xl opacity-40 group-hover:opacity-60 transition-opacity duration-300 -z-10" />
                
                <span className="relative font-bold text-base tracking-wide whitespace-nowrap text-foreground">
                  TRY IT NOW
                </span>
                <ArrowRight className="relative w-5 h-5 text-foreground group-hover:translate-x-1 transition-transform duration-300" />
              </button>

              {/* Additional Tools outline button */}
              <button
                onClick={() => scrollToTopAndNavigate("/solutions/custom-automations")}
                className="group relative flex items-center gap-3 px-6 py-3 rounded-full overflow-hidden transition-all duration-300"
              >
                <span className="absolute inset-0 rounded-full p-[2px] bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))]">
                  <span className="absolute inset-[2px] rounded-full bg-[hsl(250,40%,18%)] group-hover:opacity-0 transition-opacity duration-300" />
                </span>
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-300 -z-10" />
                <span className="relative font-semibold text-sm whitespace-nowrap bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] bg-clip-text text-transparent group-hover:text-foreground group-hover:bg-none transition-all duration-300">
                  Additional Tools
                </span>
                <ArrowRight className="relative w-4 h-4 text-primary opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-foreground transition-all duration-300" />
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.button onClick={scrollToContent} initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} transition={{
        delay: 1
      }} className="absolute bottom-8 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] flex items-center justify-center cursor-pointer hover:scale-110 transition-transform z-10">
          <ChevronDown className="w-6 h-6 text-foreground animate-bounce" />
        </motion.button>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-6">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6
        }} className="text-center mb-12">
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-4" style={{
            textShadow: '0 2px 10px rgba(0,0,0,0.1)'
          }}>
              Speed wins in{" "}
              <span className="gradient-text">lead conversion</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {stats.map((stat, index) => <motion.div key={index} initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6,
            delay: index * 0.1
          }} className="text-center">
                <div className="font-display font-bold text-5xl md:text-6xl bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <p className="text-muted-foreground">{stat.label}</p>
              </motion.div>)}
          </div>
        </div>
      </section>

      {/* Banner Section */}
      <section className="py-16 bg-gradient-to-b from-[hsl(250,40%,15%)] to-[hsl(260,45%,18%)]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="font-display font-bold text-3xl md:text-5xl text-background leading-tight">
              Forget AI hype buzzwords.{" "}
              <span className="bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] bg-clip-text text-transparent">
                We install practical systems
              </span>{" "}
              that make you more money.
            </h2>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section - Apple-inspired premium grid with scroll animations */}
      <AnimatedBenefitsSection />

      {/* Solutions Section - Hidden for now, can be restored later
      <section id="solutions" className="py-24 bg-gradient-to-b from-[hsl(270,50%,25%)] via-[hsl(265,45%,22%)] to-[hsl(260,40%,18%)]">
        ...
      </section>
      */}

      {/* CTA Section - Darker blue variation */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-b from-[hsl(230,55%,15%)] to-[hsl(235,50%,12%)]">

        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
        backgroundSize: '60px 60px'
      }} />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div initial={{
          opacity: 0,
          scale: 0.95
        }} whileInView={{
          opacity: 1,
          scale: 1
        }} viewport={{
          once: true
        }} className="text-center">
            <h2 className="font-display font-bold text-3xl md:text-5xl text-background mb-6" style={{
            textShadow: '0 2px 10px rgba(0,0,0,0.2)'
          }}>
              Ready to <span className="gradient-text">transform</span> your business?
            </h2>
            <p className="text-xl text-background/70 max-w-2xl mx-auto mb-10">
              Join hundreds of small businesses already leveraging AI to grow faster and serve customers better.
            </p>
            <Button size="xl" onClick={() => setIsContactOpen(true)} className="bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] text-foreground hover:opacity-90 hover:-translate-y-0.5 transition-all font-semibold shadow-lg">
              Schedule a Free Consultation <ArrowRight className="w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Dialogs */}
      <ContactFormDialog isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} source="homepage" />
      <DemoDialog isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
    </Layout>;
}