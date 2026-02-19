import { useState } from "react";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/SEO";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowRight } from "lucide-react";
import { ContactFormDialog } from "@/components/ContactFormDialog";

const G = ({ children }: { children: React.ReactNode }) => (
  <span className="gradient-text">{children}</span>
);

const faqs = [
  {
    category: "General",
    questions: [
      {
        q: "What exactly does ryhno.ai do?",
        a: <>We help small businesses leverage <G>artificial intelligence</G> to automate tasks, improve customer communication, and grow their revenue. Our main solutions include missed call text back, <G>AI receptionists</G>, and custom automation workflows.</>,
      },
      {
        q: "Do I need any technical knowledge to use your solutions?",
        a: <>Absolutely not! We designed our solutions specifically for <G>business owners</G> without technical backgrounds. We handle all the setup, integration, and maintenance. You just use the tools and see the <G>results</G>.</>,
      },
      {
        q: "How long does it take to get started?",
        a: <>Most of our solutions can be set up within <G>24-48 hours</G>. We'll walk you through everything and make sure you're comfortable before going live.</>,
      },
      {
        q: "What kind of businesses do you work with?",
        a: <>We work with <G>small businesses</G> across all industries—from contractors and healthcare providers to restaurants and professional services. If you deal with customers and want to improve your <G>response time</G> and efficiency, we can help.</>,
      },
    ],
  },
  {
    category: "Pricing & Plans",
    questions: [
      {
        q: "How much do your services cost?",
        a: <>Please view the <G>Pricing</G> tab in the navigation above to see our current plans and pricing options.</>,
      },
      {
        q: "Are there any long-term contracts?",
        a: <>No long-term contracts required. We offer <G>month-to-month</G> plans because we believe in earning your business every month.</>,
      },
      {
        q: "Is there a free trial?",
        a: <>Yes! We offer a <G>7-day free trial</G> for most of our solutions so you can see the results before committing. No credit card required to start.</>,
      },
    ],
  },
  {
    category: "Technical",
    questions: [
      {
        q: "Will this work with my existing phone system?",
        a: <>Yes, our solutions <G>integrate</G> with virtually all phone systems and business tools. We support integration with popular platforms like Google, Microsoft, and most <G>CRM systems</G>.</>,
      },
      {
        q: "What happens if the AI can't handle a customer request?",
        a: <>Our AI is designed to recognize when it needs human help. In those cases, it <G>seamlessly escalates</G> to you or your team, providing full context so you can take over smoothly.</>,
      },
      {
        q: "Is my data secure?",
        a: <>Absolutely. We use <G>enterprise-grade security</G> and encryption. Your data is never sold or shared with third parties. We comply with all major <G>data protection</G> regulations.</>,
      },
    ],
  },
  {
    category: "Support",
    questions: [
      {
        q: "Can you customize solutions for my specific needs?",
        a: <>Yes! Our <G>custom automation</G> service is designed exactly for this. We'll work with you to understand your <G>unique workflows</G> and build tailored solutions.</>,
      },
    ],
  },
];

export default function FAQs() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [contactVariant, setContactVariant] = useState<"consultation" | "question">("consultation");

  return (
    <Layout onGetStarted={() => setIsContactOpen(true)}>
      <SEO 
        title="FAQs"
        description="Find answers to common questions about Ryhno.ai's AI solutions for small businesses. Learn about pricing, setup, technical requirements, and support."
        canonicalPath="/faqs"
      />
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center overflow-hidden">
        {/* Dark gradient background with spotlight effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-foreground via-[hsl(250,40%,15%)] to-[hsl(270,50%,25%)]" />
        

        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />

        {/* Floating particles */}
        {[...Array(15)].map((_, i) => (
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
            className="max-w-3xl"
          >
            <p className="text-primary font-medium tracking-wide uppercase text-sm mb-4">FAQs</p>
            <h1 className="font-display font-bold text-4xl md:text-6xl mb-6 text-background" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.4)' }}>
              Got <span className="gradient-text">questions?</span>
            </h1>
            <p className="text-xl text-background/70">
              Find answers to common questions about our AI solutions. Can't find what you're looking for? We're happy to help.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Sections */}
      <section className="py-24 bg-gradient-to-b from-[hsl(235,60%,20%)] via-[hsl(230,55%,15%)] to-[hsl(225,50%,12%)]">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto space-y-12">
            {faqs.map((section, sectionIndex) => (
              <motion.div
                key={section.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: sectionIndex * 0.1 }}
              >
                <h2 className="font-display font-semibold text-2xl mb-6 pb-2 border-b border-background/20 text-background">
                  {section.category}
                </h2>
                <Accordion type="single" collapsible className="space-y-4">
                  {section.questions.map((faq, index) => (
                    <AccordionItem
                      key={index}
                      value={`${section.category}-${index}`}
                      className="border border-background/20 rounded-xl px-6 data-[state=open]:bg-background/5 shadow-sm bg-background/5 backdrop-blur-sm"
                    >
                      <AccordionTrigger className="text-left font-semibold hover:no-underline py-5 text-background">
                        {faq.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-background/70 pb-5">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Still have questions */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-b from-[hsl(270,50%,25%)] via-[hsl(265,45%,22%)] to-[hsl(260,40%,18%)]">

        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-4 text-background" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.2)' }}>
              Still have <span className="gradient-text">questions?</span>
            </h2>
            <p className="text-xl text-background/70 mb-8 max-w-xl mx-auto">
              We're here to help. Schedule a free consultation and let's talk about your business.
            </p>
            <Button 
              size="xl" 
              onClick={() => { setContactVariant("question"); setIsContactOpen(true); }} 
              className="bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] hover:opacity-90 text-foreground font-semibold rounded-xl shadow-lg hover:-translate-y-0.5 transition-all"
            >
              Contact Us <ArrowRight className="w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Contact Form Dialog */}
      <ContactFormDialog 
        isOpen={isContactOpen} 
        onClose={() => setIsContactOpen(false)}
        variant={contactVariant}
        source="faqs"
      />
    </Layout>
  );
}
