import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type LegalDocument = "terms" | "privacy";

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialDocument?: LegalDocument;
}

export function LegalModal({ isOpen, onClose, initialDocument = "terms" }: LegalModalProps) {
  const [activeDocument, setActiveDocument] = useState<LegalDocument>(initialDocument);

  // Update active document when initialDocument changes
  useEffect(() => {
    if (isOpen) {
      setActiveDocument(initialDocument);
    }
  }, [initialDocument, isOpen]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener("keydown", handleEscape);
    }
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] bg-background"
        >
          {/* Close Button - Always visible, top-right */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-[110] p-2 rounded-lg bg-secondary hover:bg-muted transition-colors group"
            style={{ minWidth: "40px", minHeight: "40px" }}
            aria-label="Close legal documents"
          >
            <X className="w-6 h-6 text-muted-foreground group-hover:text-foreground transition-colors" />
          </button>

          <div className="flex h-full">
            {/* Left Sidebar - Navigation */}
            <div className="w-16 md:w-64 shrink-0 bg-secondary border-r border-border p-2 md:p-6 flex flex-col">
              <h2 className="font-display text-xl font-semibold mb-8 hidden md:block">Legal</h2>
              <nav className="space-y-2">
                <button
                  onClick={() => setActiveDocument("terms")}
                  className={`w-full text-left px-2 md:px-4 py-3 rounded-lg transition-all ${
                    activeDocument === "terms"
                      ? "bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] text-white font-medium"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <span className="hidden md:inline">Terms of Service</span>
                  <span className="md:hidden text-xs">Terms</span>
                </button>
                <button
                  onClick={() => setActiveDocument("privacy")}
                  className={`w-full text-left px-2 md:px-4 py-3 rounded-lg transition-all ${
                    activeDocument === "privacy"
                      ? "bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] text-white font-medium"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <span className="hidden md:inline">Privacy Policy</span>
                  <span className="md:hidden text-xs">Privacy</span>
                </button>
              </nav>
            </div>

            {/* Main Content Area - Scrollable */}
            <div className="flex-1 overflow-y-auto">
              <div className="max-w-3xl mx-auto px-8 py-12">
                {activeDocument === "terms" ? <TermsOfService /> : <PrivacyPolicy />}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function TermsOfService() {
  return (
    <article className="prose prose-lg dark:prose-invert max-w-none">
      <h1 className="font-display text-3xl font-bold mb-2">Terms of Service</h1>
      <p className="text-muted-foreground text-sm mb-8">Last Updated: January 25, 2026</p>

      <section className="mb-8">
        <h2 className="font-display text-xl font-semibold mb-4">1. Acceptance of Terms</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          These Terms of Service ("Terms") govern your access to and use of Ryhno AI (the "Service").
        </p>
        <p className="text-muted-foreground leading-relaxed mb-4">
          Ryhno AI is operated by Jeremy Laverdiere, a sole proprietor based in Alberta, Canada ("we", "us", or "our").
        </p>
        <p className="text-muted-foreground leading-relaxed">
          By accessing or using the Service, including completing payment through Stripe, you agree to be bound by these Terms. If you do not agree, do not use the Service.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="font-display text-xl font-semibold mb-4">2. Description of Service</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          Ryhno AI provides AI-powered automation services, including but not limited to:
        </p>
        <ul className="list-disc pl-6 text-muted-foreground space-y-2">
          <li>Missed-call text-back automation</li>
          <li>Voice and SMS handling</li>
          <li>AI-generated responses</li>
          <li>Appointment booking workflows</li>
          <li>Business communication automation</li>
          <li>Integrations with third-party platforms</li>
        </ul>
        <p className="text-muted-foreground leading-relaxed mt-4">
          The Service relies on third-party providers including Stripe, Twilio, OpenAI, n8n, and Google services.
        </p>
        <p className="text-muted-foreground leading-relaxed mt-4">
          We reserve the right to modify or discontinue the Service at any time.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="font-display text-xl font-semibold mb-4">3. Eligibility</h2>
        <p className="text-muted-foreground leading-relaxed">
          You represent that you are at least 18 years old and authorized to enter into this agreement on behalf of your business.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="font-display text-xl font-semibold mb-4">4. Free Trial and Subscription Billing</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          <strong className="text-foreground">Free Trial:</strong> We may offer a 7-day free trial. At the end of the trial, your selected subscription plan will automatically begin unless cancelled prior to expiration.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-4">
          <strong className="text-foreground">Billing:</strong> By subscribing, you authorize us to charge your payment method on a recurring monthly or annual basis. You agree:
        </p>
        <ul className="list-disc pl-6 text-muted-foreground space-y-2">
          <li>All monthly subscriptions are billed in advance</li>
          <li>Once billed, monthly fees are non-refundable</li>
          <li>Partial months are not prorated</li>
          <li>Annual plans may have separate terms</li>
        </ul>
        <p className="text-muted-foreground leading-relaxed mt-4">
          <strong className="text-foreground">Refund Policy:</strong> Monthly subscriptions are non-refundable once billed. Refunds may be issued at our sole discretion. No refunds are guaranteed.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="font-display text-xl font-semibold mb-4">5. Customer Responsibilities</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          You agree that:
        </p>
        <ul className="list-disc pl-6 text-muted-foreground space-y-2">
          <li>You have obtained lawful consent from your customers for automated communications</li>
          <li>You comply with all applicable privacy and telecommunications laws</li>
          <li>You are responsible for all content transmitted through the Service</li>
          <li>You will not use the Service for illegal, abusive, or deceptive purposes</li>
        </ul>
        <p className="text-muted-foreground leading-relaxed mt-4">
          You acknowledge that AI-generated content may be inaccurate or incomplete and agree that all business decisions remain your responsibility.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="font-display text-xl font-semibold mb-4">6. Third-Party Services</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          The Service integrates third-party platforms including:
        </p>
        <ul className="list-disc pl-6 text-muted-foreground space-y-2">
          <li>Stripe (payments)</li>
          <li>Twilio (communications)</li>
          <li>OpenAI (AI processing)</li>
          <li>n8n (automation workflows)</li>
          <li>Google services</li>
        </ul>
        <p className="text-muted-foreground leading-relaxed mt-4">
          We are not responsible for outages, failures, or policy changes by these providers. Your use of these services is also governed by their respective terms.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="font-display text-xl font-semibold mb-4">7. Service Availability</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          The Service is provided on an "as-is" and "as-available" basis. We do not guarantee:
        </p>
        <ul className="list-disc pl-6 text-muted-foreground space-y-2">
          <li>Continuous uptime</li>
          <li>Error-free operation</li>
          <li>Uninterrupted access</li>
        </ul>
        <p className="text-muted-foreground leading-relaxed mt-4">
          You acknowledge that outages, bugs, delays, and failures may occur.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="font-display text-xl font-semibold mb-4">8. Limitation of Liability</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          To the maximum extent permitted by law, Ryhno AI and Jeremy Laverdiere shall not be liable for:
        </p>
        <ul className="list-disc pl-6 text-muted-foreground space-y-2">
          <li>Lost profits</li>
          <li>Lost revenue</li>
          <li>Lost data</li>
          <li>Business interruption</li>
          <li>Indirect or consequential damages</li>
        </ul>
        <p className="text-muted-foreground leading-relaxed mt-4">
          Our total liability for any claim shall not exceed the amount paid by you in the previous three (3) months.
        </p>
        <p className="text-muted-foreground leading-relaxed mt-4">
          You expressly acknowledge that you assume all risk related to your use of the Service.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="font-display text-xl font-semibold mb-4">9. No Warranties</h2>
        <p className="text-muted-foreground leading-relaxed">
          The Service is provided without warranties of any kind, express or implied. We disclaim all warranties including merchantability, fitness for a particular purpose, and non-infringement.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="font-display text-xl font-semibold mb-4">10. Indemnification</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          You agree to indemnify and hold harmless Ryhno AI and Jeremy Laverdiere from any claims, damages, losses, or expenses arising from:
        </p>
        <ul className="list-disc pl-6 text-muted-foreground space-y-2">
          <li>Your use of the Service</li>
          <li>Your customer communications</li>
          <li>Your violation of laws</li>
          <li>Your content</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="font-display text-xl font-semibold mb-4">11. Assignment / Future Incorporation</h2>
        <p className="text-muted-foreground leading-relaxed">
          You acknowledge and agree that we may assign or transfer these Terms to any successor entity, including a corporation formed by us, without requiring renewed consent. Such assignment does not release you from obligations under these Terms.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="font-display text-xl font-semibold mb-4">12. Termination</h2>
        <p className="text-muted-foreground leading-relaxed">
          We may suspend or terminate your access at any time for any reason. You may cancel your subscription at any time. Termination does not entitle you to refunds.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="font-display text-xl font-semibold mb-4">13. Intellectual Property</h2>
        <p className="text-muted-foreground leading-relaxed">
          All Service software, workflows, branding, and content remain our exclusive property. You receive a limited, non-transferable license to use the Service while subscribed.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="font-display text-xl font-semibold mb-4">14. Arbitration and Governing Law</h2>
        <p className="text-muted-foreground leading-relaxed">
          Any disputes shall be resolved by binding arbitration. These Terms are governed by the laws of Alberta, Canada. You waive any right to participate in class actions.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="font-display text-xl font-semibold mb-4">15. Privacy</h2>
        <p className="text-muted-foreground leading-relaxed">
          Your use of the Service is also governed by our Privacy Policy.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="font-display text-xl font-semibold mb-4">16. Changes to Terms</h2>
        <p className="text-muted-foreground leading-relaxed">
          We may modify these Terms at any time. Continued use constitutes acceptance.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="font-display text-xl font-semibold mb-4">17. Contact</h2>
        <p className="text-muted-foreground leading-relaxed">
          Ryhno AI<br />
          Operated by Jeremy Laverdiere<br />
          Alberta, Canada<br />
          Email:{" "}
          <span className="bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] bg-clip-text text-transparent font-medium">
            jeremy@ryhno.ca
          </span>
        </p>
      </section>
    </article>
  );
}

function PrivacyPolicy() {
  return (
    <article className="prose prose-lg dark:prose-invert max-w-none">
      <h1 className="font-display text-3xl font-bold mb-2">Privacy Policy</h1>
      <p className="text-muted-foreground text-sm mb-8">Last Updated: January 25, 2026</p>

      <section className="mb-8">
        <h2 className="font-display text-xl font-semibold mb-4">1. Introduction</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          Ryhno AI ("we", "us", or "our") is operated by Jeremy Laverdiere as a sole proprietorship based in Alberta, Canada.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-4">
          This Privacy Policy explains how we collect, use, disclose, and safeguard personal information when you use our services, website, or software (the "Service").
        </p>
        <p className="text-muted-foreground leading-relaxed mb-4">
          By accessing or using the Service, you consent to the practices described in this Privacy Policy.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          We comply with Canada's Personal Information Protection and Electronic Documents Act (PIPEDA).
        </p>
      </section>

      <section className="mb-8">
        <h2 className="font-display text-xl font-semibold mb-4">2. Information We Collect</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          We may collect the following categories of information:
        </p>
        
        <h3 className="font-display text-lg font-medium mt-6 mb-3 text-foreground">A. Business and Account Information</h3>
        <ul className="list-disc pl-6 text-muted-foreground space-y-2">
          <li>Business name</li>
          <li>Contact name</li>
          <li>Email address</li>
          <li>Phone number</li>
          <li>Billing address</li>
          <li>Payment information (processed by Stripe — we do NOT store card numbers)</li>
        </ul>

        <h3 className="font-display text-lg font-medium mt-6 mb-3 text-foreground">B. Customer Interaction Data (Provided by You)</h3>
        <p className="text-muted-foreground leading-relaxed mb-4">
          As part of providing AI automation services, we may process:
        </p>
        <ul className="list-disc pl-6 text-muted-foreground space-y-2">
          <li>Incoming and outgoing phone calls</li>
          <li>SMS or messaging content</li>
          <li>Voicemail recordings</li>
          <li>Booking information</li>
          <li>Customer names and phone numbers</li>
          <li>Appointment details</li>
          <li>Communication logs</li>
        </ul>
        <p className="text-muted-foreground leading-relaxed mt-4">
          This data is provided by you or generated through your use of the Service. You are responsible for ensuring you have lawful permission to provide this data to us.
        </p>

        <h3 className="font-display text-lg font-medium mt-6 mb-3 text-foreground">C. Technical Information</h3>
        <p className="text-muted-foreground leading-relaxed mb-4">
          We automatically collect:
        </p>
        <ul className="list-disc pl-6 text-muted-foreground space-y-2">
          <li>IP address</li>
          <li>Browser type</li>
          <li>Device information</li>
          <li>Usage activity</li>
          <li>Log data</li>
        </ul>
        <p className="text-muted-foreground leading-relaxed mt-4">
          Used strictly for security, diagnostics, and service improvement.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="font-display text-xl font-semibold mb-4">3. How We Use Information</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          We use collected information to:
        </p>
        <ul className="list-disc pl-6 text-muted-foreground space-y-2">
          <li>Provide and operate the Service</li>
          <li>Process payments</li>
          <li>Deliver AI-based responses and automations</li>
          <li>Provide customer support</li>
          <li>Improve system performance</li>
          <li>Detect fraud or abuse</li>
          <li>Comply with legal obligations</li>
        </ul>
        <p className="text-muted-foreground leading-relaxed mt-4 font-medium">
          We do NOT sell personal data.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="font-display text-xl font-semibold mb-4">4. Third-Party Service Providers</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          We use trusted third-party platforms to operate our Service. These providers may process data on our behalf:
        </p>
        <ul className="list-disc pl-6 text-muted-foreground space-y-2">
          <li><strong className="text-foreground">Payment Processing:</strong> Stripe</li>
          <li><strong className="text-foreground">Communications:</strong> Twilio (voice and SMS services)</li>
          <li><strong className="text-foreground">Automation & Workflow:</strong> n8n</li>
          <li><strong className="text-foreground">AI Processing:</strong> OpenAI (chat and language models)</li>
          <li><strong className="text-foreground">Infrastructure / Integrations:</strong> Google Cloud and related Google services</li>
        </ul>
        <p className="text-muted-foreground leading-relaxed mt-4">
          These providers only receive information necessary to perform their functions and are contractually obligated to safeguard it.
        </p>
        <p className="text-muted-foreground leading-relaxed mt-4">
          OpenAI does not use API data to train its models by default.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="font-display text-xl font-semibold mb-4">5. AI Data Processing</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          Your communications and business data may be processed by AI systems to generate automated responses and workflows.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-4">
          We do not guarantee AI accuracy.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          You acknowledge that AI-generated output may be imperfect and agree that final responsibility for business decisions remains with you.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="font-display text-xl font-semibold mb-4">6. Data Retention</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          We retain data only as long as necessary to:
        </p>
        <ul className="list-disc pl-6 text-muted-foreground space-y-2">
          <li>Provide the Service</li>
          <li>Meet legal obligations</li>
          <li>Resolve disputes</li>
          <li>Enforce agreements</li>
        </ul>
        <p className="text-muted-foreground leading-relaxed mt-4">
          You may request deletion of your data at any time, subject to legal requirements.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="font-display text-xl font-semibold mb-4">7. Security</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          We implement reasonable administrative, technical, and organizational safeguards.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          However, no system is 100% secure. You acknowledge and accept this risk.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="font-display text-xl font-semibold mb-4">8. Your Responsibilities</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          You agree that:
        </p>
        <ul className="list-disc pl-6 text-muted-foreground space-y-2">
          <li>You have consent from your customers to use automated messaging and call handling</li>
          <li>You comply with applicable telecommunication and privacy laws</li>
          <li>You are responsible for content sent through the Service</li>
        </ul>
        <p className="text-muted-foreground leading-relaxed mt-4">
          We are not responsible for your compliance failures.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="font-display text-xl font-semibold mb-4">9. International Transfers</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          Your data may be processed or stored outside Canada, including in the United States, where privacy laws may differ.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          By using the Service, you consent to these transfers.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="font-display text-xl font-semibold mb-4">10. Your Rights</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          Under PIPEDA, you may:
        </p>
        <ul className="list-disc pl-6 text-muted-foreground space-y-2">
          <li>Request access to your personal information</li>
          <li>Request corrections</li>
          <li>Request deletion</li>
        </ul>
        <p className="text-muted-foreground leading-relaxed mt-4">
          Contact: Email:{" "}
          <span className="bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] bg-clip-text text-transparent font-medium">
            jeremy@ryhno.ca
          </span>
        </p>
      </section>

      <section className="mb-8">
        <h2 className="font-display text-xl font-semibold mb-4">11. Children</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          The Service is not intended for individuals under 18.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          We do not knowingly collect data from minors.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="font-display text-xl font-semibold mb-4">12. Changes to This Policy</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          We may update this Privacy Policy at any time.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          Continued use of the Service constitutes acceptance of changes.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="font-display text-xl font-semibold mb-4">13. Contact</h2>
        <p className="text-muted-foreground leading-relaxed">
          Ryhno AI<br />
          Operated by Jeremy Laverdiere<br />
          Alberta, Canada<br />
          Email:{" "}
          <span className="bg-gradient-to-r from-[hsl(var(--cyan))] to-[hsl(var(--purple))] bg-clip-text text-transparent font-medium">
            jeremy@ryhno.ca
          </span>
        </p>
      </section>
    </article>
  );
}
