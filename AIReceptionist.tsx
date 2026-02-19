import { useState } from "react";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/SEO";
import { Bot, Phone, Calendar, Clock, MessageSquare, CheckCircle, ArrowRight, Headphones, Brain, Shield, Mic, PhoneForwarded, CalendarCheck, MessageCircle, ShieldCheck } from "lucide-react";
import { ContactFormDialog } from "@/components/ContactFormDialog";
import { AIReceptionistSignupDialog } from "@/components/AIReceptionistSignupDialog";

const features = [
  {
    icon: Phone,
    title: "Answer Every Call",
    description: "Your AI receptionist picks up 24/7, ensuring no customer is ever sent to voicemail.",
  },
  {
    icon: Calendar,
    title: "Book Appointments",
    description: "Seamlessly schedule appointments directly into your calendar system.",
  },
  {
    icon: Brain,
    title: "Smart Conversations",
    description: "Natural language processing enables human-like conversations that customers appreciate.",
  },
  {
    icon: Shield,
    title: "Screen & Qualify",
    description: "Filter spam calls and qualify leads before they reach you.",
  },
];

const capabilities = [
  "Answer calls with your business name and custom greeting",
  "Understand and respond to common customer questions",
  "Transfer urgent calls directly to you or your team",
  "Collect caller information and reason for calling",
  "Send appointment confirmations via text",
  "Provide business hours, location, and basic information",
  "Handle multiple calls simultaneously",
  "Learn and improve from every interaction",
];

const useCases = [
  {
    industry: "Healthcare",
    example: "Schedule patient appointments and handle prescription refill requests",
  },
  {
    industry: "Home Services",
    example: "Book service calls and provide quotes for common repairs",
  },
  {
    industry: "Professional Services",
    example: "Screen potential clients and schedule consultations",
  },
  {
    industry: "Restaurants",
    example: "Take reservations and answer menu questions",
  },
];

const pricingPlans = [
  {
    name: "STARTER",
    calls: "30 calls",
    price: "$24.95",
    currency: "CAD",
    additionalRate: "$1.50 CAD per additional call",
    popular: false,
  },
  {
    name: "PREMIUM",
    calls: "90 calls",
    price: "$59.95",
    currency: "CAD",
    additionalRate: "$1 CAD per additional call",
    popular: false,
  },
  {
    name: "PRO",
    calls: "300 calls",
    price: "$159.95",
    currency: "CAD",
    additionalRate: "$.75 CAD per additional call",
    popular: true,
  },
  {
    name: "SCALE",
    calls: "600 calls",
    price: "$299",
    currency: "CAD",
    additionalRate: "$.70 CAD per additional call",
    popular: false,
  },
];

const pricingFeatures = [
  { icon: Clock, label: "24/7 answering" },
  { icon: MessageSquare, label: "Instant call summaries" },
  { icon: Mic, label: "Call recordings & transcription" },
  { icon: PhoneForwarded, label: "Call transfers" },
  { icon: CalendarCheck, label: "Appointment scheduling" },
  { icon: MessageCircle, label: "Send text messages" },
  { icon: ShieldCheck, label: "Spam blocking" },
];

export default function AIReceptionist() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isSignupOpen, setIsSignupOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("");

  const handlePlanSignup = (planName: string) => {
    setSelectedPlan(planName);
    setIsSignupOpen(true);
  };

  return (
    <Layout onGetStarted={() => setIsContactOpen(true)}>
      <SEO 
        title="AI Receptionist"
        description="24/7 virtual receptionist that answers calls, schedules appointments, and handles customer inquiries—just like a human. Never miss an opportunity with AI-powered phone support."
        keywords="AI receptionist, virtual receptionist, 24/7 phone answering, appointment scheduling, customer service automation"
        canonicalPath="/solutions/ai-receptionist"
      />
      {/* Hero */}
      <section className="py-24 bg-gradient-to-b from-foreground via-[hsl(250,40%,15%)] to-[hsl(270,50%,25%)]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            <div>
              <p className="section-label mb-4">Solution</p>
              <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl mb-6 text-background" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
                Your 24/7 <span className="gradient-text">AI receptionist</span>
              </h1>
              <p className="text-xl text-background/70 mb-8">
                A virtual receptionist that answers calls, schedules appointments, and handles inquiries—just like your best employee, but available around the clock.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="xl" 
                  onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })} 
                  className="bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] text-foreground hover:opacity-90 hover:-translate-y-0.5 transition-all font-semibold shadow-lg"
                >
                  Sign Up For Free <ArrowRight className="w-5 h-5" />
                </Button>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="relative"
            >
                <div className="bg-background/5 backdrop-blur-sm rounded-2xl shadow-lg p-8 border border-background/20">
                <div className="flex items-center justify-center mb-6">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center animate-pulse-glow">
                    <Headphones className="w-10 h-10 text-primary" />
                  </div>
                </div>
                <div className="space-y-4 text-sm">
                  <div className="bg-background/10 rounded-lg p-3">
                    <p className="text-background/60">AI Receptionist:</p>
                    <p className="text-background">"Good afternoon, thank you for calling Smith Dental. How may I help you today?"</p>
                  </div>
                  <div className="bg-primary/20 rounded-lg p-3">
                    <p className="text-background/60">Caller:</p>
                    <p className="text-background">"I'd like to schedule a cleaning appointment."</p>
                  </div>
                  <div className="bg-background/10 rounded-lg p-3">
                    <p className="text-background/60">AI Receptionist:</p>
                    <p className="text-background">"I'd be happy to help with that! I have availability this Thursday at 2 PM or Friday at 10 AM. Which works better for you?"</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-gradient-to-b from-[hsl(235,60%,20%)] via-[hsl(230,55%,15%)] to-[hsl(225,50%,12%)]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display font-bold text-3xl md:text-4xl text-background" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
              Everything you need in a receptionist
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
                className="group p-6 rounded-2xl bg-background/5 backdrop-blur-sm border border-background/20 hover:border-primary/30 shadow-md hover:shadow-lg transition-all"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-background transition-colors">
                  <feature.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2 text-background">{feature.title}</h3>
                <p className="text-background/60 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-24 bg-gradient-to-b from-[hsl(270,50%,25%)] via-[hsl(265,45%,22%)] to-[hsl(260,40%,18%)]">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display font-bold text-3xl md:text-4xl mb-8 text-background" style={{ textShadow: '0 2px 15px rgba(0,0,0,0.3)' }}>
                What your AI receptionist can do
              </h2>
              <ul className="space-y-4">
                {capabilities.map((capability, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-background/80">{capability}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {useCases.map((useCase, index) => (
                <div
                  key={index}
                  className="bg-background/5 border border-background/10 rounded-xl p-5 shadow-lg"
                >
                  <h4 className="font-display font-semibold text-primary mb-2">{useCase.industry}</h4>
                  <p className="text-sm text-background/70">{useCase.example}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 bg-gradient-to-b from-foreground via-[hsl(250,40%,15%)] to-[hsl(270,50%,25%)]">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              { value: "24/7", label: "Availability" },
              { value: "< 2 sec", label: "Average Answer Time" },
              { value: "95%", label: "Customer Satisfaction" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="font-display font-bold text-5xl text-primary mb-2">{stat.value}</div>
                <p className="text-background/70">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-gradient-to-b from-[hsl(235,60%,20%)] via-[hsl(230,55%,15%)] to-[hsl(225,50%,12%)]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display font-bold text-4xl md:text-5xl text-background mb-4">
              Simple, transparent{" "}
              <span className="bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] bg-clip-text text-transparent">pricing</span>
            </h2>
            <p className="text-background/60 text-lg max-w-xl mx-auto">
              Choose the plan that fits your call volume. All plans include every feature.
            </p>
          </motion.div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative rounded-2xl p-6 ${
                  plan.popular 
                    ? "bg-gradient-to-b from-[hsl(var(--cyan)/0.15)] to-[hsl(var(--purple)/0.15)] border-2 border-[hsl(var(--cyan)/0.5)]" 
                    : "bg-background border border-border"
                }`}
              >
                {/* Most Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] text-foreground text-xs font-semibold px-3 py-1 rounded-full">
                      MOST POPULAR
                    </span>
                  </div>
                )}

                {/* Plan Name & Calls */}
                <div className="mb-4">
                  <p className={`text-xs font-semibold tracking-wider mb-1 ${plan.popular ? "text-[hsl(var(--cyan))]" : "text-muted-foreground"}`}>
                    {plan.name}
                  </p>
                  <p className={`text-2xl font-bold ${plan.popular ? "text-white" : "text-foreground"}`}>
                    {plan.calls}
                  </p>
                </div>

                {/* Dashed Divider */}
                <div className={`border-t-2 border-dashed mb-4 ${plan.popular ? "border-[hsl(var(--cyan)/0.4)]" : "border-border"}`} />

                {/* Price */}
                <div className="mb-1 flex items-baseline gap-1">
                  <span className={`font-display font-bold text-4xl ${plan.popular ? "text-white" : "text-foreground"}`}>
                    {plan.price}
                  </span>
                  <span className={`text-xs font-medium ${plan.popular ? "text-white/60" : "text-muted-foreground"}`}>{plan.currency}</span>
                  <span className={`text-sm ${plan.popular ? "text-white/80" : "text-muted-foreground"}`}> / Month</span>
                </div>
                <p className={`text-sm mb-6 ${plan.popular ? "text-[hsl(var(--cyan))]" : "text-muted-foreground"}`}>
                  {plan.additionalRate}
                </p>

                {/* CTA Button */}
                <Button 
                  onClick={() => handlePlanSignup(plan.name)}
                  className="w-full mb-8 font-semibold bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] text-foreground hover:opacity-90 transition-opacity"
                >
                  Try for free
                </Button>

                {/* Features List */}
                <ul className="space-y-3">
                  {pricingFeatures.map((feature, fIndex) => (
                    <li key={fIndex} className={`flex items-center gap-2 text-sm ${plan.popular ? "text-white" : "text-muted-foreground"}`}>
                      <feature.icon className={`w-4 h-4 flex-shrink-0 ${plan.popular ? "text-white" : "text-muted-foreground"}`} />
                      <span>{feature.label}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Free Trial Note */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-8 text-background/70 text-sm"
          >
            ✨ All plans include a <span className="text-[hsl(var(--cyan))] font-semibold">7-day free trial</span> with no obligation • Satisfaction guaranteed
          </motion.p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-b from-[hsl(270,50%,25%)] via-[hsl(265,45%,22%)] to-[hsl(260,40%,18%)]">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-6 text-background" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
              Ready to hire your AI receptionist?
            </h2>
            <p className="text-xl text-background/70 mb-8 max-w-xl mx-auto">
              Start your 7-day free trial. Hear the difference AI makes.
            </p>
            <Button 
              size="xl" 
              onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })} 
              className="bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] text-foreground hover:opacity-90 hover:-translate-y-0.5 transition-all font-semibold shadow-lg"
            >
              Start Free Trial <ArrowRight className="w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Contact Form Dialog */}
      <ContactFormDialog 
        isOpen={isContactOpen} 
        onClose={() => setIsContactOpen(false)}
        source="ai-receptionist"
      />

      {/* AI Receptionist Signup Dialog */}
      <AIReceptionistSignupDialog
        isOpen={isSignupOpen}
        onClose={() => setIsSignupOpen(false)}
        selectedPlan={selectedPlan}
      />
    </Layout>
  );
}
