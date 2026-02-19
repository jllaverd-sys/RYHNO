import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import ryhnoLogo from "@/assets/ryhno-logo.png";

interface SignupDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SignupDialog({ isOpen, onClose }: SignupDialogProps) {
  const handleClose = () => {
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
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
                  onClick={handleClose}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors z-10"
                >
                  <X className="w-4 h-4 text-muted-foreground" />
                </button>

                {/* Logo */}
                <div className="flex justify-center mb-1 relative z-10">
                  <img src={ryhnoLogo} alt="ryhno.ai" className="h-28 sm:h-36 md:h-48 w-auto max-w-[80%] object-contain -mb-3 sm:-mb-4 md:-mb-6" />
                </div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="relative z-10 text-center"
                >
                  {/* Success Icon */}
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] flex items-center justify-center">
                      <CheckCircle className="w-8 h-8 text-foreground" />
                    </div>
                  </div>

                  <h3 className="font-display font-bold text-2xl mb-4 text-foreground">
                    You're all set!
                  </h3>
                  
                  <div className="bg-gradient-to-r from-[hsl(var(--cyan))]/10 to-[hsl(var(--purple))]/10 rounded-xl p-6 border border-primary/20 mb-4">
                    <p className="text-foreground mb-3">
                      A team member will reach out shortly to:
                    </p>
                    <ul className="text-left text-muted-foreground space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>Complete your signup</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>Go over payment details</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>Customize your text agent</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>Collect your business information</span>
                      </li>
                    </ul>
                  </div>

                  <p className="text-sm text-muted-foreground">
                    We're excited to help you{" "}
                    <span className="bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] bg-clip-text text-transparent font-semibold">
                      never miss a lead
                    </span>{" "}
                    again!
                  </p>

                  <Button
                    onClick={handleClose}
                    size="lg"
                    className="w-full mt-6 bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] hover:opacity-90 text-foreground font-semibold rounded-xl shadow-lg transition-all duration-300"
                  >
                    Done
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
