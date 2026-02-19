import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Phone } from "lucide-react";
import ryhnoLogo from "@/assets/ryhno-logo.png";

interface DemoDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

// Typewriter effect for the dialog
function TypewriterEffect({ text, speed = 50 }: { text: string; speed?: number }) {
  const [displayText, setDisplayText] = useState("");
  
  useEffect(() => {
    setDisplayText("");
    let index = 0;
    const timer = setInterval(() => {
      if (index < text.length) {
        setDisplayText(text.slice(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
      }
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed]);
  
  return <span>{displayText}<span className="animate-pulse">|</span></span>;
}

export function DemoDialog({ isOpen, onClose }: DemoDialogProps) {
  const demoPhoneNumber = "236-837-0287";

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-foreground/80 backdrop-blur-sm z-50"
          />

          {/* Dialog */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="w-full max-w-md"
            >
              <div className="bg-card rounded-2xl shadow-2xl border-2 border-primary/20 p-8 relative overflow-hidden">
                {/* Accent decorations */}
                <div className="absolute top-0 left-0 w-32 h-32 bg-[hsl(var(--cyan))]/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-[hsl(var(--purple))]/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
                
                {/* Close button */}
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors z-10"
                >
                  <X className="w-4 h-4 text-muted-foreground" />
                </button>

                {/* Logo */}
                <div className="flex justify-center mb-1 relative z-10">
                  <img src={ryhnoLogo} alt="ryhno.ai" className="h-28 sm:h-36 md:h-48 w-auto max-w-[80%] object-contain -mb-3 sm:-mb-4 md:-mb-6" />
                </div>

                {/* Content */}
                <div className="text-center relative z-10">
                  <h3 className="font-display font-bold text-2xl mb-4 text-foreground">
                    <TypewriterEffect text="Try it now!" speed={60} />
                  </h3>
                  
                  <p className="text-muted-foreground mb-6">
                    Call this number to experience our{" "}
                    <span className="bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] bg-clip-text text-transparent font-semibold">
                      missed call text back
                    </span>{" "}
                    feature in action.
                  </p>

                  {/* Phone number display */}
                  <div className="bg-gradient-to-r from-[hsl(var(--cyan))]/10 to-[hsl(var(--purple))]/10 rounded-xl p-6 border border-primary/20">
                    <div className="flex items-center justify-center gap-3 mb-2">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] flex items-center justify-center">
                        <Phone className="w-6 h-6 text-foreground" />
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">Click the number to call!</p>
                    <a 
                      href="tel:+12368370287"
                      className="font-display font-bold text-3xl bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] bg-clip-text text-transparent"
                    >
                      {demoPhoneNumber}
                    </a>
                  </div>

                  <p className="text-sm text-muted-foreground mt-4">
                    Let it ring and see the magic happen!
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}