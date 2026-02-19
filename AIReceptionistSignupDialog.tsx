import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle, Loader2, ArrowRight, Building2, Settings, MessageSquare, Sparkles, Send, Check, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { PhoneInput, normalizePhoneNumber, isValidPhoneNumber } from "@/components/PhoneInput";
import ryhnoLogo from "@/assets/ryhno-logo.png";

interface AIReceptionistSignupDialogProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPlan?: string;
}

const industries = [
  "Healthcare",
  "Legal",
  "Real Estate",
  "Home Services",
  "Automotive",
  "Beauty & Wellness",
  "Restaurants & Hospitality",
  "Professional Services",
  "Retail",
  "Other"
];

interface FormData {
  phoneNumber: string;
  businessName: string;
  businessWebsite: string;
  industry: string;
  serviceArea: string;
  appointmentBooking: string;
  additionalNotes: string;
  greetingText: string;
}

const TOTAL_STEPS = 5;

export function AIReceptionistSignupDialog({ isOpen, onClose, selectedPlan }: AIReceptionistSignupDialogProps) {
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  
  const [formData, setFormData] = useState<FormData>({
    phoneNumber: '',
    businessName: '',
    businessWebsite: '',
    industry: '',
    serviceArea: '',
    appointmentBooking: '',
    additionalNotes: '',
    greetingText: ''
  });

  const updateField = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (currentStep < TOTAL_STEPS - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleClose = () => {
    setCurrentStep(0);
    setIsComplete(false);
    setFormData({
      phoneNumber: '',
      businessName: '',
      businessWebsite: '',
      industry: '',
      serviceArea: '',
      appointmentBooking: '',
      additionalNotes: '',
      greetingText: ''
    });
    onClose();
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    try {
      // Store in AI Receptionist specific table
      const { error: dbError } = await supabase
        .from('ai_receptionist_signups')
        .insert({
          phone_number: normalizePhoneNumber(formData.phoneNumber),
          business_name: formData.businessName || null,
          business_website: formData.businessWebsite || null,
          industry: formData.industry || null,
          service_area: formData.serviceArea || null,
          appointment_booking: formData.appointmentBooking || null,
          selected_plan: selectedPlan || null,
          additional_notes: formData.additionalNotes || null,
          greeting_text: formData.greetingText || null
        });

      if (dbError) throw dbError;

      // Send email notification
      const { error: emailError } = await supabase.functions.invoke('send-onboarding-email', {
        body: {
          ...formData,
          phoneNumber: normalizePhoneNumber(formData.phoneNumber),
          productType: 'AI Receptionist',
          selectedPlan: selectedPlan
        }
      });

      if (emailError) {
        console.error('Email error:', emailError);
      }

      setIsComplete(true);
    } catch (error: any) {
      console.error('Submission error:', error);
      toast({
        title: "Something went wrong",
        description: "Please try again or contact us directly.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const stepIcons = [
    <Sparkles key="intro" className="w-5 h-5" />,
    <Building2 key="business" className="w-5 h-5" />,
    <Settings key="features" className="w-5 h-5" />,
    <MessageSquare key="details" className="w-5 h-5" />,
    <Send key="greeting" className="w-5 h-5" />
  ];

  const canProceed = () => {
    switch (currentStep) {
      case 0: return isValidPhoneNumber(formData.phoneNumber);
      case 1: return formData.businessName.trim() !== '';
      case 2: return formData.appointmentBooking !== '';
      case 3: return true;
      case 4: return true;
      default: return true;
    }
  };

  const renderProgressBar = () => (
    <div className="w-full max-w-sm mx-auto mb-6">
      <div className="flex items-center justify-between">
        {[...Array(TOTAL_STEPS)].map((_, index) => (
          <div key={index} className="flex items-center">
            <div 
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 text-sm ${
                index < currentStep 
                  ? 'bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] text-white' 
                  : index === currentStep 
                    ? 'bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] text-white ring-2 ring-[hsl(var(--cyan))]/20' 
                    : 'bg-muted text-muted-foreground'
              }`}
            >
              {index < currentStep ? <Check className="w-3 h-3" /> : stepIcons[index]}
            </div>
            {index < TOTAL_STEPS - 1 && (
              <div 
                className={`w-6 sm:w-8 h-0.5 mx-0.5 rounded-full transition-all duration-300 ${
                  index < currentStep ? 'bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))]' : 'bg-muted'
                }`}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );

  // Step 0: Phone Number
  const renderPhoneStep = () => (
    <div className="space-y-6 text-center">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-[hsl(var(--cyan))]/20 to-[hsl(var(--purple))]/20 mb-2">
        <Sparkles className="w-8 h-8 text-[hsl(var(--cyan))]" />
      </div>
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">
          Set up your <span className="gradient-text">AI Receptionist</span>
        </h2>
        <p className="text-muted-foreground text-sm mb-1">
          Takes 60 seconds. Update anything later.
        </p>
        <p className="text-xs text-primary font-medium">
          ✨ 7-day free trial • No obligation • Satisfaction guaranteed
        </p>
      </div>
      
      <div className="max-w-xs mx-auto">
        <Label htmlFor="phoneNumber" className="text-left block mb-2">Your Phone Number</Label>
        <PhoneInput
          value={formData.phoneNumber}
          onChange={(value) => updateField('phoneNumber', value)}
        />
      </div>
    </div>
  );

  // Step 1: Business Information
  const renderBusinessInfo = () => (
    <div className="space-y-4 w-full">
      <div className="text-center mb-4">
        <h2 className="text-xl font-bold text-foreground mb-1">
          <span className="gradient-text">Business</span> Information
        </h2>
        <p className="text-muted-foreground text-xs">
          Helps us configure your AI receptionist faster.
        </p>
      </div>
      
      <div className="space-y-3">
        <div>
          <Label htmlFor="businessName" className="text-sm">Business Name</Label>
          <Input
            id="businessName"
            value={formData.businessName}
            onChange={(e) => updateField('businessName', e.target.value)}
            placeholder="Your business name"
            className="mt-1"
          />
        </div>
        
        <div>
          <Label htmlFor="businessWebsite" className="text-sm">Website (optional)</Label>
          <Input
            id="businessWebsite"
            value={formData.businessWebsite}
            onChange={(e) => updateField('businessWebsite', e.target.value)}
            placeholder="https://yourbusiness.com"
            className="mt-1"
          />
        </div>
        
        <div>
          <Label htmlFor="industry" className="text-sm">Industry</Label>
          <Select value={formData.industry} onValueChange={(value) => updateField('industry', value)}>
            <SelectTrigger className="mt-1">
              <SelectValue placeholder="Select your industry" />
            </SelectTrigger>
            <SelectContent>
              {industries.map((industry) => (
                <SelectItem key={industry} value={industry}>{industry}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div>
          <Label htmlFor="serviceArea" className="text-sm">Service Area</Label>
          <Input
            id="serviceArea"
            value={formData.serviceArea}
            onChange={(e) => updateField('serviceArea', e.target.value)}
            placeholder="e.g., Greater Los Angeles"
            className="mt-1"
          />
        </div>
      </div>
    </div>
  );

  // Step 2: Features
  const renderFeatures = () => (
    <div className="space-y-4 w-full">
      <div className="text-center mb-4">
        <h2 className="text-xl font-bold text-foreground mb-1">
          <span className="gradient-text">Features</span> & Preferences
        </h2>
        <p className="text-muted-foreground text-xs">
          How should your AI receptionist handle calls?
        </p>
      </div>
      
      <div>
        <Label className="text-sm">Include appointment booking?</Label>
        <RadioGroup 
          value={formData.appointmentBooking} 
          onValueChange={(value) => updateField('appointmentBooking', value)}
          className="mt-2 space-y-2"
        >
          {['yes', 'no', 'not-sure'].map((option) => (
            <div key={option} className="flex items-center space-x-3 p-2.5 rounded-lg border border-border hover:border-[hsl(var(--cyan))]/50 transition-colors">
              <RadioGroupItem value={option} id={`apt-${option}`} />
              <Label htmlFor={`apt-${option}`} className="cursor-pointer flex-1 text-sm capitalize">
                {option === 'not-sure' ? 'Not sure' : option}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>
    </div>
  );

  // Step 3: Additional Details
  const renderAdditionalDetails = () => (
    <div className="space-y-4 w-full">
      <div className="text-center mb-4">
        <h2 className="text-xl font-bold text-foreground mb-1">
          <span className="gradient-text">Additional</span> Details
        </h2>
        <p className="text-muted-foreground text-xs">
          Anything specific about your business or how you want calls handled?
        </p>
      </div>
      
      <Textarea
        value={formData.additionalNotes}
        onChange={(e) => updateField('additionalNotes', e.target.value)}
        placeholder="Share any relevant context about your business, typical customer questions, special handling instructions, etc."
        className="min-h-[120px]"
      />
    </div>
  );

  // Step 4: Greeting
  const renderGreeting = () => (
    <div className="space-y-4 w-full">
      <div className="text-center mb-4">
        <h2 className="text-xl font-bold text-foreground mb-1">
          <span className="gradient-text">Greeting</span> Script
        </h2>
        <p className="text-muted-foreground text-xs">
          What should your AI receptionist say when answering? We'll refine this together.
        </p>
      </div>
      
      <Textarea
        value={formData.greetingText}
        onChange={(e) => updateField('greetingText', e.target.value)}
        placeholder={`Good afternoon, thank you for calling ${formData.businessName || '[Business Name]'}. How may I help you today?`}
        className="min-h-[100px]"
      />
    </div>
  );

  // Completion
  const renderCompletion = () => (
    <div className="text-center space-y-4">
      <motion.div 
        className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))]"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", duration: 0.5 }}
      >
        <CheckCircle className="w-8 h-8 text-foreground" />
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h3 className="text-2xl font-bold text-foreground mb-2">
          You're all <span className="gradient-text">set!</span>
        </h3>
        <p className="text-muted-foreground text-sm mb-4">
          Our team will reach out shortly to finalize your AI receptionist setup and start your 7-day free trial.
        </p>
        
        <div className="bg-gradient-to-r from-[hsl(var(--cyan))]/10 to-[hsl(var(--purple))]/10 rounded-xl p-4 border border-primary/20 mb-4 text-left">
          <p className="text-foreground text-sm mb-2 font-medium">What happens next:</p>
          <ul className="text-muted-foreground space-y-1.5 text-xs">
            <li className="flex items-start gap-2">
              <CheckCircle className="w-3.5 h-3.5 text-primary mt-0.5 flex-shrink-0" />
              <span>Complete your setup with our team</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-3.5 h-3.5 text-primary mt-0.5 flex-shrink-0" />
              <span>Customize your AI receptionist voice & script</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-3.5 h-3.5 text-primary mt-0.5 flex-shrink-0" />
              <span>Start your 7-day free trial</span>
            </li>
          </ul>
        </div>
        
        <p className="text-xs text-primary font-medium">
          ✨ No obligation • Cancel anytime
        </p>
      </motion.div>
    </div>
  );

  const renderCurrentStep = () => {
    if (isComplete) return renderCompletion();
    
    switch (currentStep) {
      case 0: return renderPhoneStep();
      case 1: return renderBusinessInfo();
      case 2: return renderFeatures();
      case 3: return renderAdditionalDetails();
      case 4: return renderGreeting();
      default: return renderPhoneStep();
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
              className="w-full max-w-md max-h-[90vh] overflow-y-auto"
            >
              <div className="bg-card rounded-2xl shadow-2xl border-2 border-primary/20 p-6 relative overflow-hidden">
                {/* Accent decorations */}
                <div className="absolute top-0 left-0 w-32 h-32 bg-[hsl(var(--cyan))]/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-[hsl(var(--purple))]/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
                
                {/* Close button - expanded click target */}
                <button
                  onClick={handleClose}
                  className="absolute top-3 right-3 w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors z-20 cursor-pointer"
                  aria-label="Close dialog"
                >
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>

                {/* Logo */}
                <div className="flex justify-center mb-2 relative z-10">
                  <img src={ryhnoLogo} alt="ryhno.ai" className="h-16 sm:h-20 md:h-24 w-auto max-w-[80%] object-contain" />
                </div>

                {/* Progress */}
                {!isComplete && currentStep > 0 && renderProgressBar()}

                {/* Content */}
                <div className="relative z-10 pointer-events-auto">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentStep}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.2 }}
                      className="pointer-events-auto"
                    >
                      {renderCurrentStep()}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Navigation */}
                {!isComplete && (
                  <div className="flex gap-3 mt-6 relative z-10">
                    {currentStep > 0 && (
                      <Button
                        variant="outline"
                        onClick={prevStep}
                        className="flex-1"
                      >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back
                      </Button>
                    )}
                    
                    {currentStep < TOTAL_STEPS - 1 ? (
                      <Button
                        onClick={nextStep}
                        disabled={!canProceed()}
                        className="flex-1 bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] hover:opacity-90 text-foreground font-semibold"
                      >
                        Continue
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    ) : (
                      <Button
                        onClick={handleSubmit}
                        disabled={isSubmitting}
                        className="flex-1 bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] hover:opacity-90 text-foreground font-semibold"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          <>
                            Start Free Trial
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </>
                        )}
                      </Button>
                    )}
                  </div>
                )}

                {isComplete && (
                  <Button
                    onClick={handleClose}
                    className="w-full mt-4 bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] hover:opacity-90 text-foreground font-semibold"
                  >
                    Done
                  </Button>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
