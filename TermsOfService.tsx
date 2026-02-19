import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";

export default function TermsOfService() {
  return (
    <Layout>
      <SEO 
        title="Terms of Service"
        description="Terms of Service for Ryhno.ai AI automation services. Read our terms governing the use of our AI solutions for small businesses."
        canonicalPath="/terms-of-service"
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
                Your use of the Service is also governed by our{" "}
                <Link to="/privacy-policy" className="text-primary hover:underline">
                  Privacy Policy
                </Link>.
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
        </div>
      </div>
    </Layout>
  );
}