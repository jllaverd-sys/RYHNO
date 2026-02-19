import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import { Phone, TrendingUp, MessageSquare, CheckCircle, Zap } from "lucide-react";

const AnimatedBenefitsSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [completedCards, setCompletedCards] = useState<number[]>([]);
  const [hasAnimated, setHasAnimated] = useState(false);

  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  // Sequential animation timing
  useEffect(() => {
    if (isInView && !hasAnimated) {
      setHasAnimated(true);
      // Animate cards sequentially
      const delays = [0, 600, 1200, 1800];
      delays.forEach((delay, index) => {
        setTimeout(() => {
          setActiveIndex(index);
          // Mark previous card as completed after current starts
          if (index > 0) {
            setCompletedCards(prev => [...prev, index - 1]);
          }
        }, delay);
      });
      // Mark last card as completed
      setTimeout(() => {
        setCompletedCards(prev => [...prev, 3]);
      }, 2400);
    }
  }, [isInView, hasAnimated]);

  return (
    <section
      ref={sectionRef}
      className="py-32 bg-gradient-to-b from-[hsl(235,60%,12%)] via-[hsl(230,55%,10%)] to-[hsl(225,50%,8%)]"
    >
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{
            opacity: completedCards.length >= 4 ? 0.7 : 1,
            transition: "opacity 0.5s ease-out",
          }}
          className="text-center mb-20"
        >
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary/80 mb-4">
            Why Rhyno AI
          </p>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-background">
            The benefits of AI, <span className="gradient-text">simplified</span>
          </h2>
        </motion.div>

        {/* 2×2 Premium Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {/* Tile 1: Save Time */}
          <SaveTimeCard
            isActive={activeIndex >= 0}
            isCompleted={completedCards.includes(0)}
            index={0}
          />

          {/* Tile 2: Increase Revenue */}
          <IncreaseRevenueCard
            isActive={activeIndex >= 1}
            isCompleted={completedCards.includes(1)}
            index={1}
          />

          {/* Tile 3: Never Miss a Lead */}
          <NeverMissLeadCard
            isActive={activeIndex >= 2}
            isCompleted={completedCards.includes(2)}
            index={2}
          />

          {/* Tile 4: Scale Without Hiring */}
          <ScaleWithoutHiringCard
            isActive={activeIndex >= 3}
            isCompleted={completedCards.includes(3)}
            index={3}
          />
        </div>
      </div>
    </section>
  );
};

interface CardProps {
  isActive: boolean;
  isCompleted: boolean;
  index: number;
}

// Save Time Card with timeline animation
const SaveTimeCard = ({ isActive, isCompleted }: CardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
      animate={
        isActive
          ? { opacity: 1, y: 0, filter: "blur(0px)" }
          : { opacity: 0, y: 20, filter: "blur(4px)" }
      }
      transition={{ duration: 0.45, ease: "easeOut" }}
      style={{
        filter: isCompleted && !isActive ? "brightness(0.92)" : undefined,
      }}
      className="group relative overflow-hidden rounded-3xl p-8 lg:p-10 min-h-[320px] flex flex-col justify-between transition-[filter] duration-300"
      data-background="linear-gradient(145deg, hsl(230 30% 16%) 0%, hsl(240 35% 12%) 100%)"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(145deg, hsl(230 30% 16%) 0%, hsl(240 35% 12%) 100%)",
        }}
      />
      {/* Subtle gradient accent */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-[hsl(var(--cyan))] to-transparent opacity-[0.08] blur-3xl" />

      {/* Abstract visual - flowing timeline with animation */}
      <div className="relative flex-1 flex items-center justify-center mb-8">
        <div className="relative w-full max-w-[200px]">
          {/* Timeline bars - animate sequentially */}
          <div className="space-y-3">
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={isActive ? { scaleX: 1, opacity: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
              style={{ transformOrigin: "left" }}
              className="h-2 rounded-full bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--cyan))]/30 w-full"
            />
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={isActive ? { scaleX: 1, opacity: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" }}
              style={{ transformOrigin: "left" }}
              className="h-2 rounded-full bg-gradient-to-r from-[hsl(var(--cyan))]/60 to-[hsl(var(--cyan))]/20 w-3/4"
            />
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={isActive ? { scaleX: 1, opacity: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.3, ease: "easeOut" }}
              style={{ transformOrigin: "left" }}
              className="h-2 rounded-full bg-gradient-to-r from-[hsl(var(--cyan))]/40 to-transparent w-1/2"
            />
          </div>
          {/* Checkmark indicator - appears last */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={isActive ? { scale: 1, opacity: 1 } : {}}
            transition={{ duration: 0.3, delay: 0.45, ease: "easeOut" }}
            className="absolute -right-2 top-0 w-6 h-6 rounded-full bg-[hsl(var(--cyan))] flex items-center justify-center"
          >
            <CheckCircle className="w-4 h-4 text-foreground" />
          </motion.div>
        </div>
      </div>

      {/* Text */}
      <div className="relative">
        <h3 className="font-display font-bold text-2xl lg:text-3xl text-background mb-2">
          Save Time
        </h3>
        <p className="text-background/50 text-sm lg:text-base">
          Automate follow-ups and routine workflows.
        </p>
      </div>
    </motion.div>
  );
};

// Increase Revenue Card with bar chart animation
const IncreaseRevenueCard = ({ isActive, isCompleted }: CardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
      animate={
        isActive
          ? { opacity: 1, y: 0, filter: "blur(0px)" }
          : { opacity: 0, y: 20, filter: "blur(4px)" }
      }
      transition={{ duration: 0.45, ease: "easeOut" }}
      style={{
        filter: isCompleted && !isActive ? "brightness(0.92)" : undefined,
      }}
      className="group relative overflow-hidden rounded-3xl p-8 lg:p-10 min-h-[320px] flex flex-col justify-between transition-[filter] duration-300"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(145deg, hsl(260 35% 18%) 0%, hsl(250 30% 12%) 100%)",
        }}
      />
      {/* Subtle gradient accent */}
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-[hsl(var(--purple))] to-transparent opacity-[0.1] blur-3xl" />

      {/* Abstract visual - upward trend with growing bars */}
      <div className="relative flex-1 flex items-center justify-center mb-8">
        <div className="relative w-full max-w-[180px] h-24">
          {/* Rising bars chart - animate sequentially upward */}
          <div className="absolute bottom-0 left-0 flex items-end gap-3 w-full">
            {[
              { height: 8, delay: 0.1 },
              { height: 12, delay: 0.15 },
              { height: 16, delay: 0.2 },
              { height: 20, delay: 0.25 },
              { height: 24, delay: 0.3 },
            ].map((bar, i) => (
              <motion.div
                key={i}
                initial={{ height: 0, opacity: 0 }}
                animate={
                  isActive
                    ? { height: `${bar.height * 4}px`, opacity: 1 }
                    : { height: 0, opacity: 0 }
                }
                transition={{ duration: 0.35, delay: bar.delay, ease: "easeOut" }}
                className={`w-8 rounded-t-lg ${
                  i === 4
                    ? "bg-gradient-to-t from-[hsl(var(--purple))] to-[hsl(var(--cyan))]"
                    : `bg-gradient-to-t from-[hsl(var(--purple))]/${40 + i * 10} to-[hsl(var(--purple))]/${20 + i * 10}`
                }`}
              />
            ))}
          </div>
          {/* Trend arrow - fades in after bars */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isActive ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.3, delay: 0.4, ease: "easeOut" }}
            className="absolute -top-2 -right-2"
          >
            <TrendingUp className="w-6 h-6 text-[hsl(var(--cyan))]" />
          </motion.div>
        </div>
      </div>

      {/* Text */}
      <div className="relative">
        <h3 className="font-display font-bold text-2xl lg:text-3xl text-background mb-2">
          Increase Revenue
        </h3>
        <p className="text-background/50 text-sm lg:text-base">
          Capture and convert leads you'd normally miss.
        </p>
      </div>
    </motion.div>
  );
};

// Never Miss a Lead Card with phone + message animation
const NeverMissLeadCard = ({ isActive, isCompleted }: CardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
      animate={
        isActive
          ? { opacity: 1, y: 0, filter: "blur(0px)" }
          : { opacity: 0, y: 20, filter: "blur(4px)" }
      }
      transition={{ duration: 0.45, ease: "easeOut" }}
      style={{
        filter: isCompleted && !isActive ? "brightness(0.92)" : undefined,
      }}
      className="group relative overflow-hidden rounded-3xl p-8 lg:p-10 min-h-[320px] flex flex-col justify-between transition-[filter] duration-300"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(145deg, hsl(220 35% 15%) 0%, hsl(230 30% 11%) 100%)",
        }}
      />
      {/* Subtle gradient accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] opacity-[0.06] blur-3xl" />

      {/* Abstract visual - phone + message UI with slide animation */}
      <div className="relative flex-1 flex items-center justify-center mb-8">
        <div className="relative">
          {/* Phone outline */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isActive ? { opacity: 1 } : {}}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="w-16 h-28 rounded-2xl border-2 border-background/20 bg-background/5 flex items-center justify-center"
          >
            <Phone className="w-6 h-6 text-background/30" />
          </motion.div>
          {/* Message bubble - slides in from right */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isActive ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.35, delay: 0.25, ease: "easeOut" }}
            className="absolute -right-16 top-4 px-4 py-2.5 rounded-2xl rounded-bl-none bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] shadow-lg"
          >
            <MessageSquare className="w-4 h-4 text-foreground" />
          </motion.div>
          {/* Notification dot - appears last */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={isActive ? { scale: 1, opacity: 1 } : {}}
            transition={{ duration: 0.25, delay: 0.4, ease: "easeOut" }}
            className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[hsl(var(--cyan))]"
          />
        </div>
      </div>

      {/* Text */}
      <div className="relative">
        <h3 className="font-display font-bold text-2xl lg:text-3xl text-background mb-2">
          Never Miss a Lead
        </h3>
        <p className="text-background/50 text-sm lg:text-base">
          Instant text-back for missed calls.
        </p>
      </div>
    </motion.div>
  );
};

// Scale Without Hiring Card with stacked layers animation
const ScaleWithoutHiringCard = ({ isActive, isCompleted }: CardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
      animate={
        isActive
          ? { opacity: 1, y: 0, filter: "blur(0px)" }
          : { opacity: 0, y: 20, filter: "blur(4px)" }
      }
      transition={{ duration: 0.45, ease: "easeOut" }}
      style={{
        filter: isCompleted && !isActive ? "brightness(0.92)" : undefined,
      }}
      className="group relative overflow-hidden rounded-3xl p-8 lg:p-10 min-h-[320px] flex flex-col justify-between transition-[filter] duration-300"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(145deg, hsl(245 30% 16%) 0%, hsl(235 35% 11%) 100%)",
        }}
      />
      {/* Subtle gradient accent */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-[hsl(var(--purple))] to-transparent opacity-[0.08] blur-3xl" />

      {/* Abstract visual - stacked layers with forward stacking animation */}
      <div className="relative flex-1 flex items-center justify-center mb-8">
        <div className="relative w-32 h-24">
          {/* Stacked cards/layers - animate with slight forward motion */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={isActive ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.3, delay: 0.1, ease: "easeOut" }}
            className="absolute bottom-0 left-0 w-24 h-16 rounded-xl border border-background/10 bg-background/5"
          />
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={isActive ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.3, delay: 0.18, ease: "easeOut" }}
            className="absolute bottom-3 left-3 w-24 h-16 rounded-xl border border-background/15 bg-gradient-to-br from-background/10 to-transparent"
          />
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.95 }}
            animate={isActive ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.35, delay: 0.26, ease: "easeOut" }}
            className="absolute bottom-6 left-6 w-24 h-16 rounded-xl border border-background/20 bg-gradient-to-br from-[hsl(var(--purple))]/20 to-[hsl(var(--cyan))]/10 flex items-center justify-center"
          >
            {/* Lightning icon - fades in last */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isActive ? { opacity: 1 } : {}}
              transition={{ duration: 0.25, delay: 0.4 }}
            >
              <Zap className="w-5 h-5 text-[hsl(var(--cyan))]" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Text */}
      <div className="relative">
        <h3 className="font-display font-bold text-2xl lg:text-3xl text-background mb-2">
          Scale Without Hiring
        </h3>
        <p className="text-background/50 text-sm lg:text-base">
          Systems that grow with your business.
        </p>
      </div>
    </motion.div>
  );
};

export default AnimatedBenefitsSection;
