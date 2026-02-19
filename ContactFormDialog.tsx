import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { PhoneInput, normalizePhoneNumber, isValidPhoneNumber } from "@/components/PhoneInput";
import ryhnoLogo from "@/assets/ryhno-logo.png";

// Typing animation component for the dialog
function DialogTypewriter({ text, speed = 30 }: { text: string; speed?: number }) {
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

interface ContactFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  variant?: "consultation" | "question";
  source?: string; // To track which page/solution the form was opened from
}

const industries = [
  "Healthcare",
  "Home Services",
  "Professional Services",
  "Restaurant/Food",
  "Retail",
  "Real Estate",
  "Automotive",
  "Beauty/Wellness",
  "Legal",
  "Other",
];

export function ContactFormDialog({ isOpen, onClose, variant = "consultation", source = "website" }: ContactFormDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    industry: "",
    question: "",
  });
  const { toast } = useToast();

  const isQuestionVariant = variant === "question";

  // Check if phone is valid before allowing submission
  const isPhoneValid = isValidPhoneNumber(formData.phone);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate phone number
    if (!isPhoneValid) {
      toast({
        title: "Invalid phone number",
        description: "Please enter a valid 10-digit phone number.",
        variant: "destructive",
      });
      return;
    }
    
    setIsSubmitting(true);

    try {
      const normalizedPhone = normalizePhoneNumber(formData.phone);
      
      // Store in appropriate table based on variant and source
      if (isQuestionVariant) {
        // Questions go to get_started_requests
        const { error: dbError } = await supabase
          .from('get_started_requests')
          .insert({
            name: formData.name,
            email: formData.email,
            phone: normalizedPhone,
            industry: formData.industry || null,
            question: formData.question,
            source: source
          });
        if (dbError) throw dbError;
      } else if (source === 'custom-automations') {
        // Custom automations consultations
        const { error: dbError } = await supabase
          .from('custom_automations_inquiries')
          .insert({
            name: formData.name,
            email: formData.email,
            phone: normalizedPhone,
            industry: formData.industry || null,
            question: null,
            source: source
          });
        if (dbError) throw dbError;
      } else {
        // Schedule Free Consultation
        const { error: dbError } = await supabase
          .from('schedule_free_consultation')
          .insert({
            name: formData.name,
            email: formData.email,
            phone: normalizedPhone,
            industry: formData.industry || null,
            source: source
          });
        if (dbError) throw dbError;
      }

      // Also send email notification
      await supabase.functions.invoke('send-contact-email', {
        body: {
          ...formData,
          phone: normalizedPhone,
          formType: isQuestionVariant ? "Question" : "Schedule Free Consultation",
          source: source
        },
      });

      toast({
        title: isQuestionVariant ? "Question sent!" : "Request sent!",
        description: "We'll be in touch within 24 hours.",
      });
      setFormData({ name: "", email: "", phone: "", industry: "", question: "" });
      onClose();
    } catch (error: any) {
      console.error("Error sending form:", error);
      toast({
        title: "Error sending request",
        description: "Please try again or email us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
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
            onClick={onClose}
            className="fixed inset-0 bg-foreground/80 backdrop-blur-sm z-50"
          />

          {/* Dialog - Centered with buffer */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 py-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="w-full max-w-lg max-h-[calc(100vh-6rem)] overflow-y-auto"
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
                  <img src={ryhnoLogo} alt="ryhno.ai" className="h-32 sm:h-48 md:h-64 w-auto max-w-[80%] object-contain -mb-4 sm:-mb-6 md:-mb-8" />
                </div>

                {/* Header with typing animation */}
                <div className="mb-6 relative z-10 text-center">
                  <h3 className="font-display font-bold text-2xl mb-2 text-foreground">
                    {isQuestionVariant ? (
                      <>Let us know your <span className="bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] bg-clip-text text-transparent">questions</span><span className="animate-pulse">|</span></>
                    ) : (
                      <>Schedule Your Free <span className="bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] bg-clip-text text-transparent">Consultation</span><span className="animate-pulse">|</span></>
                    )}
                  </h3>
                  <p className="text-muted-foreground">
                    {isQuestionVariant 
                      ? "Ask us anything and we'll get back to you shortly."
                      : <>Tell us about your business and we'll reach out within <span className="bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(185,80%,55%)] bg-clip-text text-transparent font-semibold">24 hours</span>.</>
                    }
                  </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
                  <div>
                    <Label htmlFor="name" className="text-foreground">Full Name</Label>
                    <Input
                      id="name"
                      placeholder="John Smith"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="mt-1 border-border focus:border-primary focus:ring-primary"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-foreground">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@business.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="mt-1 border-border focus:border-primary focus:ring-primary"
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone" className="text-foreground">Phone Number</Label>
                    <div className="mt-1">
                      <PhoneInput
                        value={formData.phone}
                        onChange={(value) => setFormData({ ...formData, phone: value })}
                      />
                    </div>
                    {formData.phone && !isPhoneValid && (
                      <p className="text-xs text-destructive mt-1">Please enter a valid 10-digit phone number</p>
                    )}
                  </div>

                  {!isQuestionVariant && (
                    <div>
                      <Label htmlFor="industry" className="text-foreground">Business Industry</Label>
                      <Select
                        value={formData.industry}
                        onValueChange={(value) => setFormData({ ...formData, industry: value })}
                        required
                      >
                        <SelectTrigger className="mt-1 border-border focus:border-primary focus:ring-primary">
                          <SelectValue placeholder="Select your industry" />
                        </SelectTrigger>
                        <SelectContent>
                          {industries.map((industry) => (
                            <SelectItem key={industry} value={industry}>
                              {industry}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  {isQuestionVariant && (
                    <div>
                      <Label htmlFor="question" className="text-foreground">Your Question</Label>
                      <Textarea
                        id="question"
                        placeholder="What would you like to know?"
                        value={formData.question}
                        onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                        required
                        className="mt-1 border-border focus:border-primary focus:ring-primary min-h-[100px]"
                      />
                    </div>
                  )}

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full mt-6 bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] hover:opacity-90 text-foreground font-semibold rounded-xl shadow-lg transition-all duration-300"
                    disabled={isSubmitting || !isPhoneValid}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Request
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
