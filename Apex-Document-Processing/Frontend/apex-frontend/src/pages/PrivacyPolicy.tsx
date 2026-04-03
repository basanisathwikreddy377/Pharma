import { Link } from 'react-router-dom'

const PrivacyPolicy = () => {
  return (
    <div className="py-16 bg-apex-off-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-apex-black">Privacy Policy</h1>
          <p className="text-apex-gray mt-4">Last updated: January 21, 2025</p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 space-y-8">
          <section>
            <h2 className="text-2xl font-semibold text-apex-black mb-4">1. Introduction</h2>
            <p className="text-apex-gray leading-relaxed">
              Welcome to PharmaDoc ("we," "our," or "us"). We are committed to protecting your personal information
              and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard
              your information when you use our document processing platform and services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-apex-black mb-4">2. Information We Collect</h2>
            <p className="text-apex-gray leading-relaxed mb-4">We collect information that you provide directly to us, including:</p>
            <ul className="list-disc list-inside text-apex-gray space-y-2 ml-4">
              <li><strong>Account Information:</strong> Name, email address, password, and company details when you register</li>
              <li><strong>Document Data:</strong> Documents you upload for processing, including their contents and metadata</li>
              <li><strong>Usage Information:</strong> How you interact with our services, features used, and processing history</li>
              <li><strong>Payment Information:</strong> Billing details and transaction history for paid subscriptions</li>
              <li><strong>Communications:</strong> Information from support requests, feedback, and correspondence with us</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-apex-black mb-4">3. How We Use Your Information</h2>
            <p className="text-apex-gray leading-relaxed mb-4">We use the collected information for:</p>
            <ul className="list-disc list-inside text-apex-gray space-y-2 ml-4">
              <li>Providing and maintaining our document processing services</li>
              <li>Processing and analyzing your documents as requested</li>
              <li>Improving and personalizing your experience</li>
              <li>Communicating with you about updates, security alerts, and support</li>
              <li>Ensuring compliance with legal obligations</li>
              <li>Detecting and preventing fraud or unauthorized access</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-apex-black mb-4">4. Data Security</h2>
            <p className="text-apex-gray leading-relaxed">
              We implement industry-standard security measures to protect your data, including:
            </p>
            <ul className="list-disc list-inside text-apex-gray space-y-2 ml-4 mt-4">
              <li>AES-256 encryption for data at rest and in transit</li>
              <li>Regular security audits and penetration testing</li>
              <li>SOC 2 Type II compliance</li>
              <li>Role-based access controls</li>
              <li>Secure data centers with physical security measures</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-apex-black mb-4">5. Data Retention</h2>
            <p className="text-apex-gray leading-relaxed">
              We retain your personal information for as long as necessary to provide our services and fulfill
              the purposes outlined in this policy. Document data is retained according to your account settings,
              with a default retention period of 7 years for compliance purposes. You may request deletion of
              your data at any time, subject to legal retention requirements.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-apex-black mb-4">6. Third-Party Sharing</h2>
            <p className="text-apex-gray leading-relaxed mb-4">We may share your information with:</p>
            <ul className="list-disc list-inside text-apex-gray space-y-2 ml-4">
              <li><strong>Service Providers:</strong> Cloud hosting, payment processing, and analytics partners</li>
              <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
              <li><strong>Business Transfers:</strong> In connection with mergers, acquisitions, or asset sales</li>
            </ul>
            <p className="text-apex-gray leading-relaxed mt-4">
              We do not sell your personal information to third parties.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-apex-black mb-4">7. Your Rights</h2>
            <p className="text-apex-gray leading-relaxed mb-4">Depending on your location, you may have the right to:</p>
            <ul className="list-disc list-inside text-apex-gray space-y-2 ml-4">
              <li>Access the personal information we hold about you</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Object to or restrict processing of your data</li>
              <li>Data portability</li>
              <li>Withdraw consent at any time</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-apex-black mb-4">8. Cookies and Tracking</h2>
            <p className="text-apex-gray leading-relaxed">
              We use cookies and similar technologies to enhance your experience, analyze usage patterns,
              and deliver personalized content. You can control cookie preferences through your browser settings.
              Essential cookies are required for the platform to function properly.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-apex-black mb-4">9. International Transfers</h2>
            <p className="text-apex-gray leading-relaxed">
              Your information may be transferred to and processed in countries other than your own.
              We ensure appropriate safeguards are in place, including Standard Contractual Clauses
              approved by the European Commission for transfers outside the EEA.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-apex-black mb-4">10. Children's Privacy</h2>
            <p className="text-apex-gray leading-relaxed">
              Our services are not intended for individuals under 18 years of age. We do not knowingly
              collect personal information from children. If you believe we have collected information
              from a child, please contact us immediately.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-apex-black mb-4">11. Changes to This Policy</h2>
            <p className="text-apex-gray leading-relaxed">
              We may update this Privacy Policy from time to time. We will notify you of any material changes
              by posting the new policy on this page and updating the "Last updated" date. We encourage you
              to review this policy periodically.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-apex-black mb-4">12. Contact Us</h2>
            <p className="text-apex-gray leading-relaxed">
              If you have questions about this Privacy Policy or our data practices, please contact us:
            </p>
            <div className="mt-4 p-4 bg-apex-off-white rounded-lg">
              <p className="text-apex-gray">
                <strong>PharmaDoc Privacy Team</strong><br />
                Email: privacy@apexdoc.com<br />
                Address: 123 Innovation Way, San Francisco, CA 94105<br />
                Phone: 1-800-APEX-DOC
              </p>
            </div>
          </section>
        </div>

        {/* Back Link */}
        <div className="text-center mt-8">
          <Link to="/" className="text-apex-red hover:text-apex-red-dark font-medium">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}

export default PrivacyPolicy
