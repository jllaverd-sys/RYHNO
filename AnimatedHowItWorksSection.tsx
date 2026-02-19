import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, MessageSquare, Calendar, UserCheck, UserX } from "lucide-react";

interface Step {
  step: string;
  title: string;
  description: string;
}

interface AnimatedHowItWorksSectionProps {
  steps: Step[];
  title?: string;
  highlightWord?: string;
}

const AnimatedHowItWorksSection = ({ 
  steps, 
  title = "The process",
  highlightWord = "process"
}: AnimatedHowItWorksSectionProps) => {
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
      steps.forEach((_, index) => {
        const delay = index * 500;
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
        setCompletedCards(prev => [...prev, steps.length - 1]);
      }, steps.length * 500 + 400);
    }
  }, [isInView, hasAnimated, steps.length]);

  // Split title to highlight specific word
  const renderTitle = () => {
    if (!highlightWord || !title.includes(highlightWord)) {
      return <span>{title}</span>;
    }
    const parts = title.split(highlightWord);
    return (
      <>
        {parts[0]}
        <span className="gradient-text">{highlightWord}</span>
        {parts[1]}
      </>
    );
  };

  return (
    <section
      ref={sectionRef}
      className="py-24 relative overflow-hidden bg-gradient-to-b from-foreground via-[hsl(250,40%,15%)] to-[hsl(270,50%,25%)]"
    >
      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{
            opacity: completedCards.length >= steps.length ? 0.7 : 1,
            transition: "opacity 0.5s ease-out",
          }}
          className="mb-16"
        >
          <h2
            className="font-display font-bold text-3xl md:text-4xl text-background"
            style={{ textShadow: "0 2px 10px rgba(0,0,0,0.2)" }}
          >
            {renderTitle()}
          </h2>
        </motion.div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <StepCard
              key={index}
              step={step}
              index={index}
              isActive={activeIndex >= index}
              isCompleted={completedCards.includes(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

interface StepCardProps {
  step: Step;
  index: number;
  isActive: boolean;
  isCompleted: boolean;
}

const StepCard = ({ step, index, isActive, isCompleted }: StepCardProps) => {
  // Get icon based on step number
  const getStepIcon = () => {
    switch (step.step) {
      case "01":
        return <PhoneRingAnimation isActive={isActive} />;
      case "02":
        return <TextSentAnimation isActive={isActive} />;
      case "03":
        return <ConversationAnimation isActive={isActive} />;
      case "04":
        return <FollowUpAnimation isActive={isActive} />;
      case "05":
        return <ExcludeContactsAnimation isActive={isActive} />;
      default:
        return null;
    }
  };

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
        filter: isCompleted ? "brightness(0.92)" : undefined,
      }}
      className="relative overflow-hidden rounded-2xl p-6 lg:p-8 transition-[filter] duration-300"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(145deg, hsl(230 30% 16%) 0%, hsl(240 35% 12%) 100%)",
        }}
      />
      {/* Subtle gradient accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[hsl(var(--cyan))] to-transparent opacity-[0.08] blur-2xl" />

      {/* Icon animation area */}
      <div className="relative h-20 flex items-center justify-start mb-4">
        {getStepIcon()}
      </div>

      {/* Step number */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isActive ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="relative font-display font-bold text-4xl mb-3 bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] bg-clip-text text-transparent"
      >
        {step.step}
      </motion.div>

      {/* Title */}
      <h3 className="relative font-display font-semibold text-xl mb-2 text-background">
        {step.title}
      </h3>

      {/* Description */}
      <p className="relative text-background/60 text-sm">{step.description}</p>
    </motion.div>
  );
};

// Step 1: Phone ringing animation
const PhoneRingAnimation = ({ isActive }: { isActive: boolean }) => (
  <div className="relative">
    <motion.div
      initial={{ opacity: 0 }}
      animate={isActive ? { opacity: 1 } : {}}
      transition={{ duration: 0.3 }}
      className="w-12 h-12 rounded-xl bg-background/10 flex items-center justify-center"
    >
      <Phone className="w-6 h-6 text-background/60" />
    </motion.div>
    {/* Ringing waves */}
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={
        isActive
          ? { scale: [0.8, 1.4], opacity: [0.6, 0] }
          : { scale: 0.8, opacity: 0 }
      }
      transition={{
        duration: 0.8,
        delay: 0.2,
        ease: "easeOut",
      }}
      className="absolute inset-0 w-12 h-12 rounded-xl border-2 border-[hsl(var(--cyan))]"
    />
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={
        isActive
          ? { scale: [0.8, 1.6], opacity: [0.4, 0] }
          : { scale: 0.8, opacity: 0 }
      }
      transition={{
        duration: 0.8,
        delay: 0.35,
        ease: "easeOut",
      }}
      className="absolute inset-0 w-12 h-12 rounded-xl border-2 border-[hsl(var(--purple))]"
    />
  </div>
);

// Step 2: Text sent animation
const TextSentAnimation = ({ isActive }: { isActive: boolean }) => (
  <div className="relative flex items-center gap-3">
    <motion.div
      initial={{ opacity: 0 }}
      animate={isActive ? { opacity: 1 } : {}}
      transition={{ duration: 0.3 }}
      className="w-10 h-16 rounded-xl border border-background/20 bg-background/5 flex items-center justify-center"
    >
      <div className="w-6 h-8 rounded bg-background/10" />
    </motion.div>
    {/* Message flying out */}
    <motion.div
      initial={{ opacity: 0, x: -10, scale: 0.8 }}
      animate={isActive ? { opacity: 1, x: 0, scale: 1 } : {}}
      transition={{ duration: 0.35, delay: 0.2, ease: "easeOut" }}
      className="px-3 py-2 rounded-xl rounded-bl-none bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))]"
    >
      <MessageSquare className="w-4 h-4 text-foreground" />
    </motion.div>
  </div>
);

// Step 3: Conversation animation
const ConversationAnimation = ({ isActive }: { isActive: boolean }) => (
  <div className="relative flex flex-col gap-2">
    {/* Incoming message */}
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={isActive ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.3, delay: 0.1 }}
      className="self-start px-3 py-1.5 rounded-xl rounded-bl-none bg-background/10 text-background/60 text-xs"
    >
      When are you available?
    </motion.div>
    {/* Reply message */}
    <motion.div
      initial={{ opacity: 0, x: 10 }}
      animate={isActive ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.3, delay: 0.25 }}
      className="self-end px-3 py-1.5 rounded-xl rounded-br-none bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] text-foreground text-xs"
    >
      I can meet tomorrow at 2pm!
    </motion.div>
    {/* Calendar icon appears */}
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isActive ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.25, delay: 0.4 }}
      className="absolute -bottom-1 right-0 w-6 h-6 rounded-full bg-[hsl(var(--cyan))] flex items-center justify-center"
    >
      <Calendar className="w-3 h-3 text-foreground" />
    </motion.div>
  </div>
);

// Step 4: Follow up animation
const FollowUpAnimation = ({ isActive }: { isActive: boolean }) => (
  <div className="relative flex items-center gap-3">
    {/* User avatar */}
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isActive ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.3, delay: 0.1 }}
      className="w-10 h-10 rounded-full bg-gradient-to-br from-[hsl(var(--cyan))]/30 to-[hsl(var(--purple))]/30 flex items-center justify-center"
    >
      <UserCheck className="w-5 h-5 text-background/70" />
    </motion.div>
    {/* Checkmark */}
    <motion.div
      initial={{ opacity: 0, x: -5 }}
      animate={isActive ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.3, delay: 0.25 }}
      className="flex items-center gap-1.5"
    >
      <div className="w-2 h-2 rounded-full bg-[hsl(var(--cyan))]" />
      <span className="text-xs text-background/50">Seamless handoff</span>
    </motion.div>
  </div>
);

// Step 5: Exclude contacts animation
const ExcludeContactsAnimation = ({ isActive }: { isActive: boolean }) => (
  <div className="relative flex items-center gap-3">
    {/* Contact list visual */}
    <motion.div
      initial={{ opacity: 0 }}
      animate={isActive ? { opacity: 1 } : {}}
      transition={{ duration: 0.3 }}
      className="flex flex-col gap-1"
    >
      {/* Normal contact */}
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={isActive ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.25, delay: 0.1 }}
        className="flex items-center gap-2 px-2 py-1 rounded bg-background/10"
      >
        <div className="w-4 h-4 rounded-full bg-[hsl(var(--cyan))]/30" />
        <div className="w-12 h-1.5 rounded bg-background/20" />
      </motion.div>
      {/* Excluded contact */}
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={isActive ? { opacity: 0.4, x: 0 } : {}}
        transition={{ duration: 0.25, delay: 0.2 }}
        className="flex items-center gap-2 px-2 py-1 rounded bg-background/5 relative"
      >
        <div className="w-4 h-4 rounded-full bg-background/10" />
        <div className="w-10 h-1.5 rounded bg-background/10" />
        <motion.div
          initial={{ scale: 0 }}
          animate={isActive ? { scale: 1 } : {}}
          transition={{ duration: 0.2, delay: 0.35 }}
          className="absolute right-1"
        >
          <UserX className="w-3 h-3 text-background/40" />
        </motion.div>
      </motion.div>
      {/* Normal contact */}
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={isActive ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.25, delay: 0.15 }}
        className="flex items-center gap-2 px-2 py-1 rounded bg-background/10"
      >
        <div className="w-4 h-4 rounded-full bg-[hsl(var(--purple))]/30" />
        <div className="w-8 h-1.5 rounded bg-background/20" />
      </motion.div>
    </motion.div>
  </div>
);

export default AnimatedHowItWorksSection;
