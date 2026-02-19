import { useState } from "react";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/SEO";
import { Zap, Settings, Workflow, ArrowRight, CheckCircle, RefreshCw, Database, Mail, FileText, Users } from "lucide-react";
import { ContactFormDialog } from "@/components/ContactFormDialog";
import { TypewriterText } from "@/components/TypewriterText";

const automationTypes = [
  {
    icon: RefreshCw,
    title: "Workflow Automation",
    description: "Automate repetitive processes like data entry, follow-ups, and task assignments.",
  },
  {
    icon: Database,
    title: "Data Sync",
    description: "Keep your tools in sync automatically. No more manual data transfer between systems.",
  },
  {
    icon: Mail,
    title: "Email Automation",
    description: "Send personalized emails based on customer actions and business triggers.",
  },
  {
    icon: FileText,
    title: "Document Processing",
    description: "Automatically generate invoices, contracts, and reports from your data.",
  },
];

const integrationLogos = [
  { name: "Google", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" },
  { name: "Slack", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/slack/slack-original.svg" },
  { name: "Microsoft", icon: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" },
  { name: "Salesforce", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/salesforce/salesforce-original.svg" },
  { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
  { name: "Trello", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/trello/trello-plain.svg" },
];

const integrations = [
  "Google Workspace", "Microsoft 365", "Slack", "QuickBooks",
  "Salesforce", "HubSpot", "Mailchimp", "Calendly",
  "Stripe", "Square", "Shopify", "And 500+ more",
];

const process = [
  {
    step: "01",
    title: "Discovery Call",
    description: "We learn about your business, challenges, and goals to identify automation opportunities.",
  },
  {
    step: "02",
    title: "Solution Design",
    description: "We design a custom automation workflow tailored specifically to your needs.",
  },
  {
    step: "03",
    title: "Build & Test",
    description: "We build your automations and thoroughly test them before going live.",
  },
  {
    step: "04",
    title: "Launch & Support",
    description: "We deploy your automations and provide ongoing support to ensure everything runs smoothly.",
  },
];

const examples = [
  {
    title: "Lead Follow-up",
    description: "When a new lead comes in, automatically send a welcome email, add them to your CRM, and notify your sales team.",
  },
  {
    title: "Invoice Processing",
    description: "When a project is marked complete, automatically generate and send an invoice, then update your accounting software.",
  },
  {
    title: "Customer Onboarding",
    description: "When a new customer signs up, create their account, send welcome materials, and schedule an onboarding call.",
  },
  {
    title: "Review Requests",
    description: "After a service is completed, automatically send a review request and follow up if no response. More reviews boost your SEO rankings and generate organic leads.",
  },
];

export default function CustomAutomations() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <Layout onGetStarted={() => setIsContactOpen(true)}>
      <SEO 
        title="Custom Solutions"
        description="Streamline your unique workflows with tailored AI automation solutions. We analyze your processes and build custom solutions that save you time and money."
        keywords="custom automation, workflow automation, business automation, AI integration, process automation"
        canonicalPath="/solutions/custom-automations"
      />
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        {/* Dynamic background */}
        <div className="absolute inset-0 bg-gradient-to-b from-foreground via-[hsl(250,40%,15%)] to-[hsl(270,50%,25%)]" />
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <p className="section-label mb-4 text-primary">Solution</p>
            <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl mb-6 text-background" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
              Custom{" "}
              <TypewriterText 
                text="solutions" 
                baseSpeed={80}
                variance={25}
                className="gradient-text"
              />{" "}
              built for your business
            </h1>
            <p className="text-xl text-background/80 mb-8">
              Every business is unique. We build tailored automation solutions that eliminate manual work and streamline your specific workflows.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="xl" onClick={() => setIsContactOpen(true)} className="bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] text-foreground hover:opacity-90 hover:-translate-y-0.5 transition-all font-semibold shadow-lg">
                Schedule Consultation <ArrowRight className="w-5 h-5" />
              </Button>
              <Button 
                size="xl"
                className="bg-foreground/80 text-[hsl(var(--cyan))] hover:text-background hover:-translate-y-0.5 transition-all font-semibold"
                style={{
                  background: 'linear-gradient(hsl(250, 40%, 15%), hsl(250, 40%, 15%)) padding-box, linear-gradient(to right, hsl(var(--cyan)), hsl(var(--purple))) border-box',
                  border: '2px solid transparent',
                  borderRadius: '0.5rem'
                }}
                onClick={() => document.getElementById('examples')?.scrollIntoView({ behavior: 'smooth' })}
              >
                See Examples
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Automation Types */}
      <section className="py-24 bg-gradient-to-b from-[hsl(235,60%,20%)] via-[hsl(230,55%,15%)] to-[hsl(225,50%,12%)]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display font-bold text-3xl md:text-4xl text-background" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
              <span className="gradient-text">Automate</span> anything
            </h2>
            <p className="text-background/70 mt-4 max-w-2xl mx-auto">
              From simple tasks to complex multi-step workflows, we can automate it.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {automationTypes.map((type, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-6 rounded-2xl bg-background/5 backdrop-blur-sm border border-background/20 hover:border-[hsl(var(--cyan))] shadow-md hover:shadow-xl hover:shadow-[hsl(var(--cyan))/10] hover:-translate-y-2 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center mb-5 group-hover:bg-gradient-to-r group-hover:from-[hsl(var(--cyan))] group-hover:to-[hsl(var(--purple))] transition-colors duration-300">
                  <type.icon className="w-7 h-7 text-primary group-hover:text-foreground transition-colors duration-300" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2 text-background">{type.title}</h3>
                <p className="text-background/70 text-sm">{type.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-gradient-to-b from-[hsl(270,50%,25%)] via-[hsl(265,45%,22%)] to-[hsl(260,40%,18%)]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="font-display font-bold text-3xl md:text-4xl text-background" style={{ textShadow: '0 2px 15px rgba(0,0,0,0.3)' }}>Our <span className="gradient-text">process</span></h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="font-display font-bold text-5xl mb-4 gradient-text">{step.step}</div>
                <h3 className="font-display font-semibold text-xl mb-3 text-background">{step.title}</h3>
                <p className="text-background/70">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-gradient-to-b from-foreground via-[hsl(250,40%,15%)] to-[hsl(270,50%,25%)]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display font-bold text-4xl md:text-5xl text-background mb-4">
              <span className="bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] bg-clip-text text-transparent">Custom</span> pricing
            </h2>
            <p className="text-background/60 text-lg max-w-xl mx-auto">
              Every automation is tailored to your specific business needs.
            </p>
          </motion.div>

          {/* Pricing Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <div className="rounded-2xl bg-background border border-border p-8 md:p-10 shadow-xl">
              {/* Title & Price */}
              <div className="text-center mb-8">
              </div>

              {/* Divider */}
              <div className="border-t-2 border-dashed border-border mb-8" />

              {/* What drives pricing */}
              <div className="mb-8">
                <h3 className="font-display font-semibold text-lg text-foreground mb-4">Pricing is based on:</h3>
                <ul className="space-y-3">
                  {[
                    "Automation complexity",
                    "Required integrations",
                    "Intelligence tokens consumed",
                    "Solution designed specifically for your business",
                    "Proven high ROI for every additional service"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3 text-muted-foreground">
                      <div className="w-5 h-5 flex-shrink-0">
                        <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
                          <defs>
                            <linearGradient id={`checkGradient-${index}`} x1="0%" y1="0%" x2="100%" y2="0%">
                              <stop offset="0%" stopColor="hsl(var(--cyan))" />
                              <stop offset="100%" stopColor="hsl(var(--purple))" />
                            </linearGradient>
                          </defs>
                          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke={`url(#checkGradient-${index})`} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M22 4L12 14.01l-3-3" stroke={`url(#checkGradient-${index})`} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* How it works */}
              <div className="bg-muted/50 rounded-xl p-6 mb-8">
                <h3 className="font-display font-semibold text-lg text-foreground mb-4">How it works</h3>
                <ol className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] text-foreground text-xs font-bold flex items-center justify-center">1</span>
                    <span className="text-muted-foreground">Book a consultation call</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] text-foreground text-xs font-bold flex items-center justify-center">2</span>
                    <span className="text-muted-foreground">We assess your business workflows and identify AI automation opportunities</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] text-foreground text-xs font-bold flex items-center justify-center">3</span>
                    <div className="text-muted-foreground">
                      <span>You receive a quote for:</span>
                      <ul className="mt-2 ml-4 space-y-1">
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[hsl(var(--cyan))]" />
                          One-time implementation
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[hsl(var(--purple))]" />
                          Ongoing monthly service (tuning, updates, optimization)
                        </li>
                      </ul>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] text-foreground text-xs font-bold flex items-center justify-center">4</span>
                    <span className="text-muted-foreground">We design a custom solution for your needs</span>
                  </li>
                </ol>
              </div>

              {/* CTA Button */}
              <Button 
                onClick={() => setIsContactOpen(true)}
                size="xl"
                className="w-full font-semibold bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] text-foreground hover:opacity-90 transition-opacity"
              >
                Book a Consultation <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Examples */}
      <section id="examples" className="py-24 bg-gradient-to-b from-[hsl(270,50%,25%)] via-[hsl(265,45%,22%)] to-[hsl(260,40%,18%)]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display font-bold text-3xl md:text-4xl text-background" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
              Example <span className="gradient-text">automations</span>
            </h2>
            <p className="text-background/70 mt-4">
              Here are some of the automations our clients love
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {examples.map((example, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-background/5 backdrop-blur-sm border border-background/20 shadow-md"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                    <Zap className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-display font-semibold text-lg text-background">{example.title}</h3>
                </div>
                <p className="text-background/70">{example.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className="py-24 bg-gradient-to-b from-[hsl(235,60%,20%)] via-[hsl(230,55%,15%)] to-[hsl(225,50%,12%)] overflow-hidden">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-4 text-background" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
              <span className="gradient-text">Connects</span> to your favorite tools
            </h2>
            <p className="text-background/70">
              We integrate with over 500 apps and services
            </p>
          </motion.div>

          {/* Scrolling logos */}
          <div className="relative mb-12">
            <motion.div
              animate={{ x: [0, -600] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="flex gap-12 items-center"
            >
              {[...integrationLogos, ...integrationLogos, ...integrationLogos].map((integration, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.2 }}
                  className="flex-shrink-0 w-16 h-16 bg-background/10 backdrop-blur-sm rounded-xl p-3 shadow-md border border-background/20 flex items-center justify-center"
                >
                  <img 
                    src={integration.icon} 
                    alt={integration.name}
                    className="w-full h-full object-contain"
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto"
          >
            {integrations.map((integration, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05, y: -2 }}
                className="px-4 py-2 bg-background/10 backdrop-blur-sm rounded-full text-sm font-medium border border-background/20 shadow-sm hover:shadow-md transition-shadow cursor-default text-background"
              >
                {integration}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Form Dialog */}
      <ContactFormDialog 
        isOpen={isContactOpen} 
        onClose={() => setIsContactOpen(false)}
        source="custom-automations"
      />
    </Layout>
  );
}
