import { useState } from "react";
import { motion, useInView } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/SEO";
import { ArrowRight, Sparkles, Clock, TrendingUp, Zap, CheckCircle, Bot, PhoneOff, Repeat, Wrench } from "lucide-react";
import { ContactFormDialog } from "@/components/ContactFormDialog";
import { useRef } from "react";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

// Outcome benefit card
interface OutcomeCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}

const OutcomeCard = ({ icon, title, description, index }: OutcomeCardProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15, ease: "easeOut" }}
      className="group relative rounded-3xl p-8 lg:p-10 overflow-hidden"
      style={{
        background: "linear-gradient(145deg, hsl(230 30% 16%) 0%, hsl(240 35% 12%) 100%)",
      }}
    >
      <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-[hsl(var(--cyan))] to-transparent opacity-[0.06] blur-3xl transition-opacity duration-500 group-hover:opacity-[0.12]" />
      
      <motion.div
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ duration: 0.4, delay: index * 0.15 + 0.2, type: "spring", stiffness: 200 }}
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
        style={{ background: "linear-gradient(135deg, hsl(var(--cyan) / 0.2), hsl(var(--purple) / 0.2))" }}
      >
        {icon}
      </motion.div>
      
      <h3 className="font-display font-bold text-2xl lg:text-3xl text-background mb-3">
        {title}
      </h3>
      <p className="text-background/60 text-base leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
};

// Problem indicator
interface ProblemItemProps {
  icon: React.ReactNode;
  text: string;
  delay: number;
}

const ProblemItem = ({ icon, text, delay }: ProblemItemProps) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.4 }}
    className="flex items-center gap-4 py-3"
  >
    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "linear-gradient(135deg, hsl(var(--cyan) / 0.15), hsl(var(--purple) / 0.15))" }}>
      {icon}
    </div>
    <p className="text-background/70 text-lg">{text}</p>
  </motion.div>
);

export default function About() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <Layout onGetStarted={() => setIsContactOpen(true)}>
      <SEO 
        title="About Us"
        description="Learn about Ryhno.ai - Started by a young engineer who saw small businesses struggling with inefficiency. We install practical AI systems that save time and grow revenue."
        canonicalPath="/about"
      />

      {/* ─── Hero Section ─── */}
      <section className="relative min-h-[65vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-foreground via-[hsl(250,40%,15%)] to-[hsl(235,60%,20%)]" />
        
        {/* Grid pattern */}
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
            initial="initial"
            animate="animate"
            variants={{ animate: { transition: { staggerChildren: 0.1 } } }}
            className="max-w-4xl"
          >
            <motion.div variants={fadeInUp} className="flex items-center gap-3 mb-6">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-[hsl(var(--cyan))]/30" style={{ background: 'linear-gradient(135deg, hsl(var(--cyan) / 0.15), hsl(var(--purple) / 0.15))' }}>
                <Sparkles className="w-4 h-4" style={{ color: 'hsl(var(--cyan))' }} />
                <p className="font-medium tracking-wide uppercase text-sm text-background/90">Our Story</p>
              </div>
            </motion.div>
            <motion.h1 variants={fadeInUp} className="font-display font-bold text-4xl md:text-6xl lg:text-7xl mb-6 text-background" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.4)' }}>
              Built by an engineer.<br />
              <span className="gradient-text">Built for small-business owners.</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-background/70 max-w-2xl leading-relaxed">
              We integrate AI and automation into small businesses to save time, increase efficiency, and grow revenue.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ─── Founder Story Section ─── */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-b from-[hsl(235,60%,20%)] via-[hsl(230,55%,15%)] to-[hsl(225,50%,12%)]">
        {/* Gradient orbs */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[hsl(var(--purple))]/10 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left: Story */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-8"
              >
                <div>
                  <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-xs font-medium uppercase tracking-[0.2em] gradient-text mb-4"
                  >
                    How it started
                  </motion.p>
                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 }}
                    className="font-display font-bold text-3xl md:text-4xl text-background mb-6"
                    style={{ textShadow: '0 2px 10px rgba(0,0,0,0.2)' }}
                  >
                    A young engineer with a simple observation
                  </motion.h2>
                </div>

                <div className="relative">
                  <div className="absolute -left-4 top-0 bottom-0 w-1 rounded-full" style={{ background: 'linear-gradient(to bottom, hsl(var(--cyan)), hsl(var(--purple)))' }} />
                  <div className="pl-8 space-y-5">
                    <motion.p
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 }}
                      className="text-lg text-background/70 leading-relaxed"
                    >
                      It started with watching small business owners grind through 80-hour weeks—<span className="text-background font-medium">missing calls while with customers, losing leads because they couldn't respond fast enough, drowning in repetitive tasks</span> that ate into time they didn't have.
                    </motion.p>
                    
                    <motion.p
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 }}
                      className="text-lg text-background/70 leading-relaxed"
                    >
                      Meanwhile, big corporations used AI to handle these exact problems effortlessly. The technology existed—it just wasn't built for the businesses that needed it most.
                    </motion.p>
                    
                    <motion.p
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 }}
                      className="text-lg text-background font-semibold leading-relaxed"
                    >
                      That didn't sit right. So we built Ryhno to change it.
                    </motion.p>
                  </div>
                </div>
              </motion.div>

              {/* Right: Problems we noticed */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="backdrop-blur-sm rounded-3xl p-8 border border-[hsl(var(--cyan))]/20"
                style={{ background: 'linear-gradient(145deg, hsl(220 25% 14% / 0.95), hsl(230 30% 10% / 0.9))' }}
              >
                <h3 className="font-display font-semibold text-xl text-background mb-6 flex items-center gap-2">
                  <Zap className="w-5 h-5" style={{ color: 'hsl(var(--cyan))' }} />
                  The problems we kept seeing
                </h3>
                
                <div className="space-y-1">
                  <ProblemItem
                    icon={<PhoneOff className="w-5 h-5" style={{ color: 'hsl(var(--cyan))' }} />}
                    text="Missed calls turning into missed revenue"
                    delay={0.15}
                  />
                  <ProblemItem
                    icon={<Repeat className="w-5 h-5" style={{ color: 'hsl(var(--cyan))' }} />}
                    text="Hours wasted on repetitive manual tasks"
                    delay={0.25}
                  />
                  <ProblemItem
                    icon={<Wrench className="w-5 h-5" style={{ color: 'hsl(var(--cyan))' }} />}
                    text="Clunky systems that slowed everything down"
                    delay={0.35}
                  />
                  <ProblemItem
                    icon={<Bot className="w-5 h-5" style={{ color: 'hsl(var(--cyan))' }} />}
                    text="AI hype with no clear path to actually use it"
                    delay={0.45}
                  />
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.55 }}
                  className="mt-8 pt-6 border-t border-background/10"
                >
                  <p className="text-background/50 text-sm italic">
                    "We don't sell hype. We install systems that make you money."
                  </p>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── What We Do (Plain Language) ─── */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-b from-[hsl(225,50%,12%)] via-[hsl(230,45%,14%)] to-[hsl(240,40%,16%)]">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-6"
            >
              <p className="text-xs font-medium uppercase tracking-[0.2em] gradient-text mb-4">
                What we do
              </p>
              <h2 className="font-display font-bold text-3xl md:text-5xl text-background mb-6" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.2)' }}>
                Practical AI that <span className="gradient-text">works for you</span>
              </h2>
              <p className="text-xl text-background/60 max-w-2xl mx-auto leading-relaxed">
                No jargon, no complexity. We plug smart automation into your existing business so you can focus on your customers while the systems handle the rest.
              </p>
            </motion.div>

            {/* Service highlights as a clean list */}
            <div className="mt-16 grid md:grid-cols-2 gap-6">
              {[
                { title: "Answer every call", desc: "AI handles missed calls instantly—capturing leads 24/7 so you never lose business." },
                { title: "Automate the busywork", desc: "From follow-ups to scheduling, we eliminate the repetitive tasks eating your time." },
                { title: "Custom-fit solutions", desc: "Every business is different. We build automations around your specific workflow." },
                { title: "Measurable results", desc: "We track ROI from day one so you always know exactly what you're getting back." },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className="flex items-start gap-4 p-6 rounded-2xl border border-background/5 hover:border-[hsl(var(--cyan))]/20 transition-colors duration-300"
                  style={{ background: 'linear-gradient(145deg, hsl(230 30% 16% / 0.5), transparent)' }}
                >
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5" style={{ color: 'hsl(var(--cyan))' }} />
                  <div>
                    <h3 className="font-display font-semibold text-lg text-background mb-1">{item.title}</h3>
                    <p className="text-background/55 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Outcomes: Work Less, Get More Done, Grow Revenue ─── */}
      <section className="py-28 relative overflow-hidden bg-gradient-to-b from-[hsl(240,40%,16%)] via-[hsl(250,40%,14%)] to-[hsl(250,40%,15%)]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] opacity-[0.04] blur-[120px] rounded-full" />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-xs font-medium uppercase tracking-[0.2em] gradient-text mb-4">
              The Results
            </p>
            <h2 className="font-display font-bold text-3xl md:text-5xl text-background" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.2)' }}>
              What it means for <span className="gradient-text">your business</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
            <OutcomeCard
              icon={<Clock className="w-7 h-7" style={{ color: 'hsl(var(--cyan))' }} />}
              title="Work Less"
              description="Reclaim hours every week. Let AI handle the tasks that keep you at the office late—so you can actually enjoy running your business."
              index={0}
            />
            <OutcomeCard
              icon={<Zap className="w-7 h-7" style={{ color: 'hsl(var(--cyan))' }} />}
              title="Get More Done"
              description="Streamlined operations mean fewer bottlenecks and faster response times. Your business runs smoother without adding headcount."
              index={1}
            />
            <OutcomeCard
              icon={<TrendingUp className="w-7 h-7" style={{ color: 'hsl(var(--cyan))' }} />}
              title="Grow Revenue"
              description="Capture every lead, follow up instantly, and convert more customers. More efficiency means more profit in your pocket."
              index={2}
            />
          </div>
        </div>
      </section>

      {/* ─── CTA Section ─── */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-b from-[hsl(250,40%,15%)] via-foreground to-foreground">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />

        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
              className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8"
              style={{ background: 'linear-gradient(135deg, hsl(var(--cyan) / 0.2), hsl(var(--purple) / 0.2))' }}
            >
              <Sparkles className="w-10 h-10" style={{ color: 'hsl(var(--cyan))' }} />
            </motion.div>
            <h2 className="font-display font-bold text-3xl md:text-5xl mb-6 text-background" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.2)' }}>
              See how we can <span className="gradient-text">automate your business</span>
            </h2>
            <p className="text-xl text-background/70 mb-10 max-w-2xl mx-auto">
              No pressure, no jargon—just an honest conversation about what AI can do for your business today.
            </p>
            <Button size="xl" onClick={() => setIsContactOpen(true)} className="bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] text-foreground hover:opacity-90 hover:-translate-y-0.5 transition-all font-semibold shadow-lg">
              Schedule a Free Consultation <ArrowRight className="w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      <ContactFormDialog 
        isOpen={isContactOpen} 
        onClose={() => setIsContactOpen(false)}
        source="about"
      />
    </Layout>
  );
}
