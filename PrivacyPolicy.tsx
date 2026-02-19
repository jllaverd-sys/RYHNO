import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";

export default function PrivacyPolicy() {
  return (
    <Layout>
      <SEO 
        title="Privacy Policy"
        description="Privacy Policy for Ryhno.ai. Learn how we collect, use, and protect your personal information when using our AI automation services."
        canonicalPath="/privacy-policy"
      />
      <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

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

              <h3 className="font-display text-lg font-medium mt-6 mb-3 text-foreground">Payment Processing</h3>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Stripe</li>
              </ul>

              <h3 className="font-display text-lg font-medium mt-6 mb-3 text-foreground">Communications</h3>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Twilio (voice and SMS services)</li>
              </ul>

              <h3 className="font-display text-lg font-medium mt-6 mb-3 text-foreground">Automation & Workflow</h3>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>n8n</li>
              </ul>

              <h3 className="font-display text-lg font-medium mt-6 mb-3 text-foreground">AI Processing</h3>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>OpenAI (chat and language models)</li>
              </ul>

              <h3 className="font-display text-lg font-medium mt-6 mb-3 text-foreground">Infrastructure / Integrations</h3>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Google Cloud and related Google services</li>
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
                Contact:{" "}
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
        </div>
      </div>
    </Layout>
  );
}