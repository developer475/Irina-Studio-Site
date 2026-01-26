import { motion } from "framer-motion";
import { Layout } from "@/components/Layout";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: "easeOut" }
};

export default function Privacy() {
  return (
    <Layout>
      <section className="py-20 sm:py-28 px-4 bg-background min-h-[80vh]">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial="initial"
            animate="animate"
          >
            <motion.h1 
              className="font-serif text-4xl sm:text-5xl text-foreground text-center mb-12"
              variants={fadeInUp}
            >
              Privacy Policy
            </motion.h1>

            <motion.div 
              className="prose prose-lg max-w-none"
              variants={fadeInUp}
            >
              <div className="space-y-8 text-muted-foreground">
                <section>
                  <h2 className="font-serif text-2xl text-foreground mb-4">Introduction</h2>
                  <p className="leading-relaxed">
                    At Irina Studio, we are committed to protecting your privacy and ensuring 
                    the security of your personal information. This Privacy Policy explains how 
                    we collect, use, and safeguard your information when you visit our website 
                    or engage with our services.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-2xl text-foreground mb-4">Information We Collect</h2>
                  <p className="leading-relaxed mb-4">
                    We may collect the following types of information:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Personal information you provide through our contact form (name, email, phone number)</li>
                    <li>Information about your enquiry or service interest</li>
                    <li>Technical data such as IP address, browser type, and device information</li>
                    <li>Usage data about how you interact with our website</li>
                  </ul>
                </section>

                <section>
                  <h2 className="font-serif text-2xl text-foreground mb-4">How We Use Your Information</h2>
                  <p className="leading-relaxed mb-4">
                    We use your information to:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Respond to your enquiries and provide requested services</li>
                    <li>Send you relevant updates about our yoga classes or photography services</li>
                    <li>Improve our website and services</li>
                    <li>Comply with legal obligations</li>
                  </ul>
                </section>

                <section>
                  <h2 className="font-serif text-2xl text-foreground mb-4">Data Protection</h2>
                  <p className="leading-relaxed">
                    We implement appropriate security measures to protect your personal 
                    information against unauthorized access, alteration, disclosure, or 
                    destruction. We do not sell, trade, or rent your personal information 
                    to third parties.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-2xl text-foreground mb-4">Third-Party Services</h2>
                  <p className="leading-relaxed">
                    Our website may contain links to third-party websites or services 
                    (such as WhatsApp or Instagram). We are not responsible for the 
                    privacy practices of these external sites. We encourage you to 
                    review their privacy policies.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-2xl text-foreground mb-4">Cookies</h2>
                  <p className="leading-relaxed">
                    We may use cookies and similar technologies to enhance your browsing 
                    experience. You can control cookie settings through your browser preferences.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-2xl text-foreground mb-4">Your Rights</h2>
                  <p className="leading-relaxed mb-4">
                    You have the right to:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Access the personal information we hold about you</li>
                    <li>Request correction of inaccurate information</li>
                    <li>Request deletion of your personal information</li>
                    <li>Withdraw consent for marketing communications</li>
                  </ul>
                </section>

                <section>
                  <h2 className="font-serif text-2xl text-foreground mb-4">Contact Us</h2>
                  <p className="leading-relaxed">
                    If you have any questions about this Privacy Policy or wish to exercise 
                    your rights, please contact us at:
                  </p>
                  <p className="mt-4">
                    <strong className="text-foreground">Irina Studio</strong><br />
                    Email: hello@irinastudio.co.za<br />
                    WhatsApp: +27 60 700 8521
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-2xl text-foreground mb-4">Updates to This Policy</h2>
                  <p className="leading-relaxed">
                    We may update this Privacy Policy from time to time. Any changes will 
                    be posted on this page with an updated revision date.
                  </p>
                  <p className="mt-4 text-sm">
                    Last updated: January 2026
                  </p>
                </section>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
