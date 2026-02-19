import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Check, Loader2, Building2, Settings, MessageSquare, Sparkles, Send, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { normalizePhoneNumber } from '@/components/PhoneInput';
import ryhnoLogo from '@/assets/ryhno-logo.png';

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
  selectedPlan: string;
  businessName: string;
  businessWebsite: string;
  industry: string;
  serviceArea: string;
  appointmentBooking: string;
  textFollowup: string;
  additionalNotes: string;
  greetingText: string;
}

const TOTAL_STEPS = 5;

const MissedCallOnboarding: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const phoneFromState = location.state?.phone || '';
  
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  
  const [formData, setFormData] = useState<FormData>({
    phoneNumber: phoneFromState,
    selectedPlan: '',
    businessName: '',
    businessWebsite: '',
    industry: '',
    serviceArea: '',
    appointmentBooking: '',
    textFollowup: '',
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

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    try {
      // Store in Missed Call Text Back specific table
      const normalizedPhone = normalizePhoneNumber(formData.phoneNumber);
      const { error: dbError } = await supabase
        .from('missed_call_text_back_signups')
        .insert({
          phone_number: normalizedPhone,
          business_name: formData.businessName || null,
          business_website: formData.businessWebsite || null,
          industry: formData.industry || null,
          service_area: formData.serviceArea || null,
          appointment_booking: formData.appointmentBooking || null,
          text_followup: formData.textFollowup || null,
          additional_notes: formData.additionalNotes ? `[Plan: ${formData.selectedPlan}] ${formData.additionalNotes}` : `[Plan: ${formData.selectedPlan}]`,
          greeting_text: formData.greetingText || null
        });

      if (dbError) throw dbError;

      // Send email notification
      const { error: emailError } = await supabase.functions.invoke('send-onboarding-email', {
        body: {
          ...formData,
          phoneNumber: normalizedPhone,
          productType: 'Missed Call Text Back',
          selectedPlan: formData.selectedPlan
        }
      });

      if (emailError) {
        console.error('Email error:', emailError);
        // Don't fail the whole flow if email fails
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

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0
    })
  };

  const renderProgressBar = () => (
    <div className="w-full max-w-md mx-auto mb-8">
      <div className="flex items-center justify-between mb-2">
        {[...Array(TOTAL_STEPS)].map((_, index) => (
          <div key={index} className="flex items-center">
            <div 
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                index < currentStep 
                  ? 'bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] text-white' 
                  : index === currentStep 
                    ? 'bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] text-white ring-4 ring-[hsl(var(--cyan))]/20' 
                    : 'bg-muted text-muted-foreground'
              }`}
            >
              {index < currentStep ? <Check className="w-4 h-4" /> : stepIcons[index]}
            </div>
            {index < TOTAL_STEPS - 1 && (
              <div 
                className={`w-8 sm:w-12 h-1 mx-1 rounded-full transition-all duration-300 ${
                  index < currentStep ? 'bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))]' : 'bg-muted'
                }`}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );

  // Step 0: Introduction + Plan Selection
  const renderIntro = () => (
    <div className="text-center space-y-6 w-full max-w-md">
      <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-[hsl(var(--cyan))]/20 to-[hsl(var(--purple))]/20 mb-4">
        <Sparkles className="w-10 h-10 gradient-text" style={{ WebkitTextFillColor: 'unset', color: 'hsl(var(--cyan))' }} />
      </div>
      <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
        Let's set up your <span className="gradient-text">missed-call agent</span>
      </h1>
      <p className="text-muted-foreground text-lg max-w-md mx-auto">
        This takes 60 seconds. Choose your plan to get started.
      </p>

      {/* Plan Selection */}
      <div className="space-y-3 text-left">
        <Label className="text-base text-center block">Which plan is right for you?</Label>
        {[
          {
            value: 'missed-call-text-back',
            title: 'Missed Call Text Back',
            price: '$99',
            description: 'Automatic text replies when you miss a call. Includes callback notifications, 1 forwarding number, and CRM.'
          },
          {
            value: 'missed-call-ai',
            title: 'Missed Call AI',
            price: '$200',
            description: 'AI-powered smart responses trained on your business FAQs. Includes everything in the base plan plus intelligent conversations.'
          }
        ].map((plan) => (
          <button
            key={plan.value}
            type="button"
            onClick={() => updateField('selectedPlan', plan.value)}
            className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-200 cursor-pointer ${
              formData.selectedPlan === plan.value
                ? 'border-[hsl(var(--cyan))] bg-[hsl(var(--cyan))]/5 shadow-lg shadow-[hsl(var(--cyan))]/10'
                : 'border-border hover:border-[hsl(var(--cyan))]/40'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold text-foreground">{plan.title}</span>
              <span className="text-sm font-bold gradient-text">{plan.price}<span className="text-muted-foreground font-normal text-xs">/mo CAD</span></span>
            </div>
            <p className="text-sm text-muted-foreground">{plan.description}</p>
          </button>
        ))}
      </div>

      <Button 
        onClick={nextStep}
        disabled={!formData.selectedPlan}
        size="lg"
        className="bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] hover:from-[hsl(var(--cyan-dark))] hover:to-[hsl(var(--purple))] text-white mt-4"
      >
        Start Setup
        <ArrowRight className="ml-2 w-5 h-5" />
      </Button>
    </div>
  );

  // Step 1: Business Information
  const renderBusinessInfo = () => (
    <div className="space-y-6 w-full max-w-md">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">
          <span className="gradient-text">Business</span> Information
        </h2>
        <p className="text-muted-foreground text-sm">
          Don't worry if this isn't final — this information just helps us configure your agent faster.
        </p>
      </div>
      
      <div className="space-y-4">
        <div>
          <Label htmlFor="businessName">Business Name</Label>
          <Input
            id="businessName"
            value={formData.businessName}
            onChange={(e) => updateField('businessName', e.target.value)}
            placeholder="Your business name"
            className="mt-1"
          />
        </div>
        
        <div>
          <Label htmlFor="businessWebsite">Business Website (optional)</Label>
          <Input
            id="businessWebsite"
            value={formData.businessWebsite}
            onChange={(e) => updateField('businessWebsite', e.target.value)}
            placeholder="https://yourbusiness.com"
            className="mt-1"
          />
        </div>
        
        <div>
          <Label htmlFor="industry">Industry</Label>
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
          <Label htmlFor="serviceArea">Service Area</Label>
          <Input
            id="serviceArea"
            value={formData.serviceArea}
            onChange={(e) => updateField('serviceArea', e.target.value)}
            placeholder="e.g., Greater Los Angeles, Nationwide, etc."
            className="mt-1"
          />
        </div>
      </div>
    </div>
  );

  // Step 2: Features & Call Handling (removed text follow-up question)
  const renderFeatures = () => (
    <div className="space-y-6 w-full max-w-md">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">
          <span className="gradient-text">Features</span> & Call Handling
        </h2>
        <p className="text-muted-foreground text-sm">
          Help us understand how you'd like your agent to work.
        </p>
      </div>
      
      <div className="space-y-6">
        <div>
          <Label className="text-base">Do you want appointment booking included?</Label>
          <RadioGroup 
            value={formData.appointmentBooking} 
            onValueChange={(value) => updateField('appointmentBooking', value)}
            className="mt-3 space-y-2"
          >
            <div className="flex items-center space-x-3 p-3 rounded-lg border border-border hover:border-[hsl(var(--cyan))]/50 transition-colors">
              <RadioGroupItem value="yes" id="apt-yes" />
              <Label htmlFor="apt-yes" className="cursor-pointer flex-1">Yes</Label>
            </div>
            <div className="flex items-center space-x-3 p-3 rounded-lg border border-border hover:border-[hsl(var(--cyan))]/50 transition-colors">
              <RadioGroupItem value="no" id="apt-no" />
              <Label htmlFor="apt-no" className="cursor-pointer flex-1">No</Label>
            </div>
            <div className="flex items-center space-x-3 p-3 rounded-lg border border-border hover:border-[hsl(var(--cyan))]/50 transition-colors">
              <RadioGroupItem value="not-sure" id="apt-not-sure" />
              <Label htmlFor="apt-not-sure" className="cursor-pointer flex-1">Not sure</Label>
            </div>
          </RadioGroup>
        </div>
      </div>
    </div>
  );

  // Step 3: Additional Details
  const renderAdditionalDetails = () => (
    <div className="space-y-6 w-full max-w-md">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">
          <span className="gradient-text">Additional</span> Details
        </h2>
        <p className="text-muted-foreground text-sm">
          Is there anything specific we should know about your business, customers, or how you want calls handled?
        </p>
      </div>
      
      <div>
        <Textarea
          value={formData.additionalNotes}
          onChange={(e) => updateField('additionalNotes', e.target.value)}
          placeholder="Share any relevant context about your business, typical customer questions, special handling instructions, etc."
          className="min-h-[150px]"
        />
      </div>
    </div>
  );

  // Step 4: First Greeting
  const renderGreeting = () => (
    <div className="space-y-6 w-full max-w-md">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">
          <span className="gradient-text">First</span> Greeting
        </h2>
        <p className="text-muted-foreground text-sm">
          What should your agent say when a call is missed? If you're unsure, we'll refine this together before launch.
        </p>
      </div>
      
      <div>
        <Textarea
          value={formData.greetingText}
          onChange={(e) => updateField('greetingText', e.target.value)}
          placeholder={`Hi! Thanks for calling ${formData.businessName || '[Business Name]'}. We just missed your call but will get back to you shortly…`}
          className="min-h-[120px]"
        />
      </div>
    </div>
  );

  // Animated checkmark component
  const AnimatedCheckmark = () => (
    <motion.div 
      className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-r from-[hsl(var(--cyan))]/20 to-[hsl(var(--purple))]/20 mb-6"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <motion.div
        className="w-16 h-16 rounded-full bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] flex items-center justify-center"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, duration: 0.4, ease: "easeOut" }}
      >
        <motion.svg
          viewBox="0 0 24 24"
          className="w-8 h-8 text-white"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5, ease: "easeOut" }}
        >
          <motion.path
            d="M5 13l4 4L19 7"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.5, duration: 0.5, ease: "easeOut" }}
          />
        </motion.svg>
      </motion.div>
    </motion.div>
  );

  // Final confirmation
  const renderConfirmation = () => (
    <div className="text-center space-y-6">
      <AnimatedCheckmark />
      <motion.h1 
        className="text-3xl sm:text-4xl font-bold text-foreground"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.4 }}
      >
        You're all <span className="gradient-text">set</span>
      </motion.h1>
      <motion.p 
        className="text-muted-foreground text-lg max-w-md mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.4 }}
      >
        Our team is reviewing your setup details and will reach out shortly to confirm any remaining items and payment to get your agent live.
      </motion.p>
      <motion.p 
        className="text-muted-foreground/70 text-sm max-w-md mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.4 }}
      >
        You don't need to do anything else right now.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3, duration: 0.4 }}
      >
        <Button 
          onClick={() => navigate('/')}
          variant="outline"
          size="lg"
          className="mt-4 gradient-border-btn hover:text-white"
        >
          Return Home
        </Button>
      </motion.div>
    </div>
  );

  const renderCurrentStep = () => {
    if (isComplete) return renderConfirmation();
    
    switch (currentStep) {
      case 0: return renderIntro();
      case 1: return renderBusinessInfo();
      case 2: return renderFeatures();
      case 3: return renderAdditionalDetails();
      case 4: return renderGreeting();
      default: return renderIntro();
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0: return formData.selectedPlan !== '';
      case 1: return formData.businessName.trim() !== '';
      case 2: return formData.appointmentBooking !== '';
      case 3: return true; // Optional
      case 4: return true; // Optional
      default: return true;
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-lg border-b border-border/40">
        <div className="container mx-auto px-4 py-0 flex items-center justify-between">
          <img 
            src={ryhnoLogo} 
            alt="ryhno.ai" 
            className="h-32 sm:h-40 md:h-48 w-auto cursor-pointer -my-8 sm:-my-10 md:-my-12" 
            onClick={() => navigate('/')}
          />
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground hidden sm:inline">
              <span className="gradient-text font-medium">Missed Call Agent</span> Setup
            </span>
            <button
              onClick={() => navigate('/solutions/missed-call-text-back')}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-muted transition-colors"
              aria-label="Close signup"
            >
              <X className="w-5 h-5 text-muted-foreground hover:text-foreground" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        {!isComplete && currentStep > 0 && renderProgressBar()}
        
        <AnimatePresence mode="wait" custom={1}>
          <motion.div
            key={currentStep}
            custom={1}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="w-full flex flex-col items-center"
          >
            {renderCurrentStep()}
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        {!isComplete && currentStep > 0 && (
          <div className="flex items-center gap-4 mt-8 w-full max-w-md justify-between">
            <Button
              variant="ghost"
              onClick={prevStep}
              className="text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back
            </Button>
            
            {currentStep < 4 ? (
              <Button
                onClick={nextStep}
                disabled={!canProceed()}
                className="bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] hover:from-[hsl(var(--cyan-dark))] hover:to-[hsl(var(--purple))] text-white"
              >
                Next
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] hover:from-[hsl(var(--cyan-dark))] hover:to-[hsl(var(--purple))] text-white"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Submit Setup
                    <Send className="ml-2 w-4 h-4" />
                  </>
                )}
              </Button>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default MissedCallOnboarding;