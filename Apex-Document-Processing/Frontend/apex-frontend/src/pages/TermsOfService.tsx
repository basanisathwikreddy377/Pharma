import { Link } from 'react-router-dom'

const TermsOfService = () => {
  return (
    <div className="py-16 bg-apex-off-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-apex-black">Terms of Service</h1>
          <p className="text-apex-gray mt-4">Last updated: January 21, 2025</p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 space-y-8">
          <section>
            <h2 className="text-2xl font-semibold text-apex-black mb-4">1. Acceptance of Terms</h2>
            <p className="text-apex-gray leading-relaxed">
              By accessing or using PharmaDoc's document processing platform ("Service"), you agree to be bound
              by these Terms of Service ("Terms"). If you disagree with any part of these terms, you may not
              access the Service. These Terms apply to all visitors, users, and others who access or use the Service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-apex-black mb-4">2. Description of Service</h2>
            <p className="text-apex-gray leading-relaxed">
              PharmaDoc provides an AI-powered document processing platform that enables users to upload, process,
              extract data from, classify, and manage documents. The Service includes OCR capabilities, machine
              learning-based data extraction, document classification, search functionality, and workflow automation.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-apex-black mb-4">3. User Accounts</h2>
            <p className="text-apex-gray leading-relaxed mb-4">To use our Service, you must:</p>
            <ul className="list-disc list-inside text-apex-gray space-y-2 ml-4">
              <li>Create an account with accurate and complete information</li>
              <li>Be at least 18 years old or have legal parental consent</li>
              <li>Maintain the security of your account credentials</li>
              <li>Notify us immediately of any unauthorized access</li>
              <li>Accept responsibility for all activities under your account</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-apex-black mb-4">4. Acceptable Use</h2>
            <p className="text-apex-gray leading-relaxed mb-4">You agree not to:</p>
            <ul className="list-disc list-inside text-apex-gray space-y-2 ml-4">
              <li>Upload documents containing malware, viruses, or harmful code</li>
              <li>Process documents that violate any applicable laws or regulations</li>
              <li>Attempt to gain unauthorized access to our systems or other users' accounts</li>
              <li>Use the Service for any illegal or unauthorized purpose</li>
              <li>Interfere with or disrupt the Service or servers</li>
              <li>Reverse engineer, decompile, or disassemble any part of the Service</li>
              <li>Resell or redistribute the Service without authorization</li>
              <li>Upload content that infringes on intellectual property rights</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-apex-black mb-4">5. Document Processing and Data</h2>
            <p className="text-apex-gray leading-relaxed">
              You retain ownership of all documents you upload. By using our Service, you grant PharmaDoc a limited
              license to process, analyze, and store your documents solely for the purpose of providing the Service.
              We do not claim ownership of your content and will not use your documents for any purpose other than
              delivering the requested services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-apex-black mb-4">6. Subscription and Payments</h2>
            <div className="text-apex-gray leading-relaxed space-y-4">
              <p>
                <strong>6.1 Billing:</strong> Paid subscriptions are billed in advance on a monthly or annual basis.
                All fees are non-refundable except as required by law.
              </p>
              <p>
                <strong>6.2 Free Trial:</strong> We may offer a free trial period. At the end of the trial,
                your account will be automatically charged unless you cancel.
              </p>
              <p>
                <strong>6.3 Price Changes:</strong> We reserve the right to modify pricing with 30 days' notice.
                Continued use after price changes constitutes acceptance.
              </p>
              <p>
                <strong>6.4 Cancellation:</strong> You may cancel your subscription at any time. Cancellation
                takes effect at the end of the current billing period.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-apex-black mb-4">7. Service Level Agreement</h2>
            <p className="text-apex-gray leading-relaxed">
              For Enterprise customers, we offer a Service Level Agreement (SLA) guaranteeing 99.9% uptime.
              Credits for downtime exceeding the SLA will be applied to future billing periods.
              Standard and Professional plans do not include an SLA but we strive for high availability.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-apex-black mb-4">8. Intellectual Property</h2>
            <p className="text-apex-gray leading-relaxed">
              The Service, including its original content, features, and functionality, is owned by PharmaDoc
              and is protected by international copyright, trademark, patent, and other intellectual property laws.
              Our trademarks may not be used without prior written consent.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-apex-black mb-4">9. Limitation of Liability</h2>
            <p className="text-apex-gray leading-relaxed">
              TO THE MAXIMUM EXTENT PERMITTED BY LAW, APEXDOC SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL,
              SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING LOSS OF PROFITS, DATA, OR GOODWILL,
              ARISING FROM YOUR USE OF THE SERVICE. OUR TOTAL LIABILITY SHALL NOT EXCEED THE AMOUNT PAID
              BY YOU IN THE TWELVE MONTHS PRECEDING THE CLAIM.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-apex-black mb-4">10. Disclaimer of Warranties</h2>
            <p className="text-apex-gray leading-relaxed">
              THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS
              OR IMPLIED. WE DO NOT WARRANT THAT THE SERVICE WILL BE UNINTERRUPTED, ERROR-FREE, OR COMPLETELY SECURE.
              WHILE WE STRIVE FOR HIGH ACCURACY IN DOCUMENT PROCESSING, WE DO NOT GUARANTEE 100% ACCURACY.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-apex-black mb-4">11. Indemnification</h2>
            <p className="text-apex-gray leading-relaxed">
              You agree to indemnify and hold harmless PharmaDoc and its officers, directors, employees, and agents
              from any claims, damages, losses, or expenses arising from your use of the Service, violation of
              these Terms, or infringement of any third-party rights.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-apex-black mb-4">12. Termination</h2>
            <p className="text-apex-gray leading-relaxed">
              We may terminate or suspend your account immediately, without prior notice, for conduct that we
              believe violates these Terms or is harmful to other users, us, or third parties. Upon termination,
              your right to use the Service will cease immediately. You may export your data within 30 days
              of termination unless prohibited by law.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-apex-black mb-4">13. Governing Law</h2>
            <p className="text-apex-gray leading-relaxed">
              These Terms shall be governed by and construed in accordance with the laws of the State of California,
              without regard to its conflict of law provisions. Any disputes shall be resolved in the state or
              federal courts located in San Francisco County, California.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-apex-black mb-4">14. Changes to Terms</h2>
            <p className="text-apex-gray leading-relaxed">
              We reserve the right to modify these Terms at any time. We will provide notice of material changes
              by posting the updated Terms on this page and updating the "Last updated" date. Your continued use
              of the Service after changes constitutes acceptance of the modified Terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-apex-black mb-4">15. Contact Information</h2>
            <p className="text-apex-gray leading-relaxed">
              For questions about these Terms of Service, please contact us:
            </p>
            <div className="mt-4 p-4 bg-apex-off-white rounded-lg">
              <p className="text-apex-gray">
                <strong>PharmaDoc Legal Team</strong><br />
                Email: legal@apexdoc.com<br />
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

export default TermsOfService
