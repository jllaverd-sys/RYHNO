import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/SEO";
import { Clock, TrendingUp, CheckCircle, ArrowRight, Zap, Users, Send } from "lucide-react";
import { ContactFormDialog } from "@/components/ContactFormDialog";
import { DemoDialog } from "@/components/DemoDialog";
import { MissedCallAnimation } from "@/components/MissedCallAnimation";
import { PhoneInput, normalizePhoneNumber, isValidPhoneNumber } from "@/components/PhoneInput";
import AnimatedHowItWorksSection from "@/components/AnimatedHowItWorksSection";

// Typewriter with multiple phrases
function MultiPhraseTypewriter({ 
  phrases, 
  baseSpeed = 100, 
  variance = 30,
  deleteSpeed = 40, 
  pauseTime = 2500 
}: { 
  phrases: string[]; 
  baseSpeed?: number;
  variance?: number;
  deleteSpeed?: number; 
  pauseTime?: number;
}) {
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = phrases[currentPhraseIndex];
    
    if (!isDeleting) {
      if (displayText.length < currentPhrase.length) {
        const currentChar = currentPhrase[displayText.length];
        const prevChar = displayText.length > 0 ? displayText[displayText.length - 1] : "";
        
        // Calculate delay with variance for realistic typing
        let delay = baseSpeed + (Math.random() * variance * 2 - variance);
        
        // Natural pauses after punctuation
        if (['.', '!', '?', ':'].includes(prevChar)) {
          delay += 300 + Math.random() * 200;
        } else if ([',', ';'].includes(prevChar)) {
          delay += 150 + Math.random() * 100;
        }
        
        // Slight pause at end of words
        if (prevChar === ' ') {
          delay += 50 + Math.random() * 100;
        }
        
        const timer = setTimeout(() => {
          setDisplayText(currentPhrase.slice(0, displayText.length + 1));
        }, delay);
        return () => clearTimeout(timer);
      } else {
        const timer = setTimeout(() => {
          setIsDeleting(true);
        }, pauseTime);
        return () => clearTimeout(timer);
      }
    } else {
      if (displayText.length > 0) {
        const timer = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1));
        }, deleteSpeed + Math.random() * 20);
        return () => clearTimeout(timer);
      } else {
        setIsDeleting(false);
        setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
      }
    }
  }, [displayText, isDeleting, currentPhraseIndex, phrases, baseSpeed, variance, deleteSpeed, pauseTime]);

  return (
    <span className="gradient-text">
      {displayText}
      <span 
        className="inline-block w-[3px] h-[0.9em] bg-primary ml-1 align-middle rounded-sm animate-caret-blink"
        aria-hidden="true"
      />
    </span>
  );
}

const features = [{
  icon: Clock,
  title: "Instant Response",
  description: "Within seconds of a missed call, your customer receives a personalized text message."
}, {
  icon: Zap,
  title: "Fully Automated",
  description: "No manual work required. The system works 24/7, even when you're asleep."
}, {
  icon: Users,
  title: "Personalized Messages",
  description: "Customize your response messages to match your brand voice and include relevant information."
}, {
  icon: TrendingUp,
  title: "Lead Capture",
  description: "Turn missed calls into conversations and conversations into customers."
}];

const benefits = ["Recover up to 47% of missed call leads", "Average response time under 30 seconds", "Integrates with your existing business number", "No app downloads required for customers", "Seamless handoff when you're available", "Detailed analytics on every interaction"];

const howItWorks = [{
  step: "01",
  title: "Customer calls, you miss it",
  description: "Whether you're with another customer, after hours, or just busy—life happens."
}, {
  step: "02",
  title: "Instant text sent",
  description: "Within seconds, the caller receives a friendly, personalized text message from your business."
}, {
  step: "03",
  title: "Conversation begins",
  description: "The customer can reply, ask questions, or schedule an appointment directly to your calendar—all via text."
}, {
  step: "04",
  title: "Track everything in your CRM",
  description: "Every customer gets a dedicated CRM software where you can track leads, store customer information, view conversation history, and manage your pipeline—all in one place."
}, {
  step: "05",
  title: "You follow up",
  description: "When you're free, you have full context of the conversation and can take over seamlessly."
}, {
  step: "06",
  title: "Exclude personal contacts",
  description: "Add family, friends, or any contacts to your exclusion list—the service won't activate for non-business calls."
}];

const pricingPlans = [{
  name: "Missed Call Text Back",
  price: "$99",
  currency: "CAD",
  period: "/month",
  description: "Instant text responses for every missed call",
  features: ["1 new forwarding business number", "Unlimited missed call texts", "Custom message templates", "Agent customization for your business", "CRM software included", "Call back notifications/booking", "Priority support"],
  popular: true
}, {
  name: "Missed Call AI",
  price: "$200",
  currency: "CAD",
  period: "/month",
  description: "AI-powered responses & appointment booking",
  features: ["1 new forwarding business number", "Existing business number compatible", "AI-powered smart responses", "AI model trained with your business info & FAQs", "CRM software included", "Appointment booking included", "Unlimited missed call texts", "Agent customization for your business", "Priority support"]
}];

export default function MissedCallTextBack() {
  const navigate = useNavigate();
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("Missed Call Text Back");
  const [heroPhone, setHeroPhone] = useState("");
  const [pricingPhone, setPricingPhone] = useState("");

  const handleHeroSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidPhoneNumber(heroPhone)) return;
    const normalizedPhone = normalizePhoneNumber(heroPhone);
    navigate('/solutions/missed-call-text-back/onboarding', { state: { phone: normalizedPhone } });
  };

  const handlePricingSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidPhoneNumber(pricingPhone)) return;
    const normalizedPhone = normalizePhoneNumber(pricingPhone);
    navigate('/solutions/missed-call-text-back/onboarding', { state: { phone: normalizedPhone, plan: selectedPlan } });
  };

  const typewriterPhrases = [
    "missed call",
    "lost opportunity",
    "unanswered ring"
  ];

  return (
    <Layout onGetStarted={() => setIsContactOpen(true)}>
      <SEO 
        title="Missed Call Text Back"
        description="Never lose a lead to a missed call. Automatically send personalized text messages and book appointments when customers can't reach you. Recover up to 47% of missed call leads."
        keywords="missed call text back, lead recovery, SMS automation, appointment booking, small business automation"
        canonicalPath="/solutions/missed-call-text-back"
      />
      {/* Hero Section - New Layout */}
      <section className="relative min-h-[80vh] flex items-center overflow-hidden">
        {/* Dark gradient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-foreground via-[hsl(250,40%,15%)] to-[hsl(270,50%,25%)]" />

        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />

        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div 
            key={i} 
            className="absolute w-1 h-1 rounded-full bg-primary/40" 
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`
            }} 
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.6, 0.2]
            }} 
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut"
            }} 
          />
        ))}

        <div className="container mx-auto px-6 py-20 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center"
          >
            {/* Left Side - Text Content */}
            <div>
              <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl mb-6 text-background" style={{
                textShadow: '0 4px 20px rgba(0,0,0,0.4)'
              }}>
                Never lose a lead to a{" "}
                <MultiPhraseTypewriter phrases={typewriterPhrases} />{" "}
                again
              </h1>
              
              <p className="text-xl text-background/70 mb-8 max-w-lg">
                Automatically send personalized messages to callers when you can't answer—keeping communication open and securing potential business opportunities, even when you're unavailable.
              </p>

              {/* Phone Input + Sign Up Button */}
              <form onSubmit={handleHeroSignup} className="flex flex-col sm:flex-row gap-3 mb-6">
                <PhoneInput
                  value={heroPhone}
                  onChange={setHeroPhone}
                />
                <Button 
                  type="submit"
                  size="xl" 
                  className="bg-background text-foreground hover:bg-background/90 hover:-translate-y-0.5 transition-all font-semibold shadow-lg rounded-full h-14 px-8"
                  disabled={!isValidPhoneNumber(heroPhone)}
                >
                  Sign up
                </Button>
              </form>

              {/* See Demo Link */}
              <button 
                onClick={() => setIsDemoOpen(true)}
                className="text-primary hover:text-primary/80 transition-colors font-medium flex items-center gap-2"
              >
                Try it now <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Right Side - Phone Animation */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }} 
              transition={{ delay: 0.3 }} 
              className="relative flex justify-center items-center"
            >
              <MissedCallAnimation />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-b from-[hsl(235,60%,20%)] via-[hsl(230,55%,15%)] to-[hsl(225,50%,12%)]">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-background" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.2)' }}>
              How it <span className="gradient-text">works</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, y: 20 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }} 
                transition={{ delay: index * 0.1 }} 
                className="text-center"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2 text-background">{feature.title}</h3>
                <p className="text-background/60 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative py-24 bg-gradient-to-b from-[hsl(270,50%,25%)] via-[hsl(265,45%,22%)] to-[hsl(260,40%,18%)] overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="font-display font-bold text-4xl md:text-5xl text-background mb-4">
              At a{" "}
              <span className="bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] bg-clip-text text-transparent">fair</span>{" "}
              price.
            </h2>
            <p className="text-background/60 text-lg max-w-xl mx-auto">
              One simple price covers everything: instant text responses, custom templates, analytics, and more.
            </p>
          </motion.div>

          {/* Plan Toggle */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex justify-center mb-12">
            <div className="inline-flex backdrop-blur-sm rounded-full p-1.5 gap-2">
              {pricingPlans.map(plan => (
                <button 
                  key={plan.name} 
                  onClick={() => setSelectedPlan(plan.name)} 
                  className={`px-8 py-3 rounded-full font-semibold text-sm transition-all duration-300 ${
                    selectedPlan === plan.name 
                      ? "bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] text-foreground shadow-lg" 
                      : "bg-foreground/80 text-[hsl(var(--cyan))] border-2 border-transparent hover:text-background"
                  }`}
                  style={selectedPlan !== plan.name ? {
                    background: 'linear-gradient(hsl(265, 45%, 22%), hsl(265, 45%, 22%)) padding-box, linear-gradient(to right, hsl(var(--cyan)), hsl(var(--purple))) border-box',
                    border: '2px solid transparent'
                  } : undefined}
                >
                  {plan.name}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Price Display */}
          {pricingPlans.map(plan => plan.name === selectedPlan && (
            <motion.div 
              key={plan.name} 
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }} 
              transition={{ duration: 0.3 }} 
              className="flex flex-col items-center justify-center"
            >
              <div className="text-center">
                <div className="flex items-baseline justify-center gap-2">
                  <div className="font-display font-bold text-8xl md:text-9xl bg-clip-text text-transparent" style={{
                    backgroundImage: 'linear-gradient(180deg, hsl(var(--background) / 0.9) 0%, hsl(var(--background) / 0.4) 100%)',
                    WebkitBackgroundClip: 'text'
                  }}>
                    {plan.price}
                  </div>
                  <span className="text-background/50 text-lg font-medium">{plan.currency}</span>
                </div>
                <p className="text-background/50 text-lg mb-8">{plan.period}</p>

                {/* Sign Up Form */}
                <form onSubmit={handlePricingSignup} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                  <PhoneInput
                    value={pricingPhone}
                    onChange={setPricingPhone}
                  />
                  <Button 
                    type="submit"
                    size="xl" 
                    className="bg-background text-foreground hover:bg-background/90 hover:-translate-y-0.5 transition-all font-semibold shadow-lg rounded-full h-14 px-8"
                    disabled={!isValidPhoneNumber(pricingPhone)}
                  >
                    Sign up
                  </Button>
                </form>
              </div>
            </motion.div>
          ))}

          {/* Features List */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-12 max-w-md mx-auto">
            <ul className="space-y-3">
              {pricingPlans.find(p => p.name === selectedPlan)?.features.map((feature, index) => (
                <motion.li 
                  key={index} 
                  initial={{ opacity: 0, x: -10 }} 
                  animate={{ opacity: 1, x: 0 }} 
                  transition={{ delay: index * 0.1 }} 
                  className="flex items-center gap-3 text-background/80"
                >
                  <div className="w-5 h-5 flex-shrink-0">
                    <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
                      <defs>
                        <linearGradient id="checkGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="hsl(var(--cyan))" />
                          <stop offset="100%" stopColor="hsl(var(--purple))" />
                        </linearGradient>
                      </defs>
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke="url(#checkGradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M22 4L12 14.01l-3-3" stroke="url(#checkGradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <span>{feature}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* How it works steps - Animated */}
      <AnimatedHowItWorksSection 
        steps={howItWorks} 
        title="The process" 
        highlightWord="process" 
      />

      {/* Benefits */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-b from-[hsl(235,60%,20%)] via-[hsl(230,55%,15%)] to-[hsl(225,50%,12%)]">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="font-display font-bold text-3xl md:text-4xl mb-8 text-background" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.2)' }}>
                Why businesses <span className="gradient-text">love</span> missed call text back
              </h2>
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center gap-3 text-background/80">
                    <div className="w-5 h-5 flex-shrink-0">
                      <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
                        <defs>
                          <linearGradient id="benefitCheckGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="hsl(var(--cyan))" />
                            <stop offset="100%" stopColor="hsl(var(--purple))" />
                          </linearGradient>
                        </defs>
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke="url(#benefitCheckGradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M22 4L12 14.01l-3-3" stroke="url(#benefitCheckGradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-background/10 backdrop-blur-sm border border-background/20 rounded-2xl p-10 text-center">
              <div className="font-display font-bold text-6xl bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] bg-clip-text text-transparent mb-2">47%</div>
              <p className="text-background/70 text-lg">
                Average lead recovery rate from missed calls
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-b from-[hsl(270,50%,25%)] via-[hsl(265,45%,22%)] to-[hsl(260,40%,18%)]">
        {/* Animated spotlight effects */}
        <motion.div className="absolute top-0 left-1/4 w-[600px] h-[400px] rounded-full opacity-30 blur-[120px]" style={{
          background: 'radial-gradient(ellipse, hsl(var(--purple)) 0%, transparent 70%)'
        }} animate={{
          scale: [1, 1.1, 1],
          x: [0, 20, 0]
        }} transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }} />
        <motion.div className="absolute top-1/3 right-1/4 w-[500px] h-[350px] rounded-full opacity-25 blur-[100px]" style={{
          background: 'radial-gradient(ellipse, hsl(var(--primary)) 0%, transparent 70%)'
        }} animate={{
          scale: [1, 1.15, 1],
          x: [0, -30, 0]
        }} transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }} />
        <motion.div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] rounded-full opacity-20 blur-[100px]" style={{
          background: 'radial-gradient(ellipse, hsl(var(--cyan)) 0%, transparent 70%)'
        }} animate={{
          scale: [1, 1.2, 1]
        }} transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }} />

        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />

        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-6 text-background" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.2)' }}>
              Start <span className="gradient-text">recovering</span> missed leads today
            </h2>
            <p className="text-xl text-background/70 mb-8 max-w-xl mx-auto">
              7-day free trial. Setup in under 5 minutes.
            </p>
            <Button 
              size="xl" 
              onClick={() => navigate('/solutions/missed-call-text-back/onboarding')} 
              className="bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] text-foreground hover:opacity-90 hover:-translate-y-0.5 transition-all font-semibold shadow-lg"
            >
              Sign Up Now <ArrowRight className="w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Dialogs */}
      <ContactFormDialog isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} source="missed-call-text-back" />
      <DemoDialog isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
    </Layout>
  );
}