import { Link } from 'react-router-dom'
import {
  FileText,
  Zap,
  Shield,
  BarChart3,
  Upload,
  Search,
  Bot,
  Check,
  ArrowRight,
  Star
} from 'lucide-react'

const LandingPage = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-red text-white py-20 lg:py-32 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-2 mb-6">
              <Star className="w-4 h-4 text-yellow-300 fill-yellow-300" />
              <span className="text-sm font-medium">Trusted by 10,000+ businesses worldwide</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Transform Your Documents with{' '}
              <span className="text-yellow-300">AI-Powered</span> Intelligence
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
              Extract data, classify documents, and automate workflows in seconds.
              Experience the future of document processing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/login" className="btn-outline text-lg px-8 py-4">
                Start Free Trial
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a href="#features" className="bg-white text-apex-red px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 inline-flex items-center justify-center gap-2">
                See How It Works
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '99.5%', label: 'Accuracy Rate' },
              { value: '10M+', label: 'Documents Processed' },
              { value: '500+', label: 'Enterprise Clients' },
              { value: '<2s', label: 'Average Processing Time' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-apex-red">{stat.value}</div>
                <div className="text-apex-gray mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-apex-off-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Powerful Features for Modern Teams</h2>
            <p className="section-subtitle max-w-2xl mx-auto">
              Everything you need to process, analyze, and manage documents at scale.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Upload,
                title: 'Smart Upload',
                description: 'Drag and drop any document format. Our AI automatically detects and processes it.',
              },
              {
                icon: Zap,
                title: 'Instant Extraction',
                description: 'Extract text, tables, and key data points from documents in milliseconds.',
              },
              {
                icon: Bot,
                title: 'AI Classification',
                description: 'Automatically categorize documents using advanced machine learning models.',
              },
              {
                icon: Search,
                title: 'Semantic Search',
                description: 'Find any document instantly with natural language search powered by AI.',
              },
              {
                icon: Shield,
                title: 'Enterprise Security',
                description: 'Bank-grade encryption and compliance with GDPR, HIPAA, and SOC 2.',
              },
              {
                icon: BarChart3,
                title: 'Analytics Dashboard',
                description: 'Get insights into your document workflows with real-time analytics.',
              },
            ].map((feature, index) => (
              <div key={index} className="card group">
                <div className="w-12 h-12 bg-apex-red/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-apex-red transition-colors">
                  <feature.icon className="w-6 h-6 text-apex-red group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-semibold text-apex-black mb-2">{feature.title}</h3>
                <p className="text-apex-gray">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">How It Works</h2>
            <p className="section-subtitle max-w-2xl mx-auto">
              Get started in minutes with our simple three-step process.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Upload Documents',
                description: 'Simply drag and drop your documents or connect to your cloud storage.',
              },
              {
                step: '02',
                title: 'AI Processing',
                description: 'Our AI automatically extracts, classifies, and validates your documents.',
              },
              {
                step: '03',
                title: 'Export & Integrate',
                description: 'Download processed data or integrate directly with your existing tools.',
              },
            ].map((step, index) => (
              <div key={index} className="relative">
                <div className="text-8xl font-bold text-apex-red/10 absolute -top-4 -left-4">{step.step}</div>
                <div className="relative z-10 pt-8">
                  <h3 className="text-xl font-semibold text-apex-black mb-2">{step.title}</h3>
                  <p className="text-apex-gray">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-apex-off-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Simple, Transparent Pricing</h2>
            <p className="section-subtitle max-w-2xl mx-auto">
              Choose the plan that fits your needs. No hidden fees.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: 'Starter',
                price: '$29',
                period: '/month',
                description: 'Perfect for small teams getting started',
                features: ['100 documents/month', 'Basic OCR extraction', 'Email support', '5GB storage'],
                cta: 'Start Free Trial',
                popular: false,
              },
              {
                name: 'Professional',
                price: '$99',
                period: '/month',
                description: 'For growing businesses with more needs',
                features: ['1,000 documents/month', 'Advanced AI extraction', 'Priority support', '50GB storage', 'API access', 'Custom workflows'],
                cta: 'Start Free Trial',
                popular: true,
              },
              {
                name: 'Enterprise',
                price: 'Custom',
                period: '',
                description: 'For large organizations with custom needs',
                features: ['Unlimited documents', 'Custom AI models', 'Dedicated support', 'Unlimited storage', 'On-premise option', 'SLA guarantee'],
                cta: 'Contact Sales',
                popular: false,
              },
            ].map((plan, index) => (
              <div
                key={index}
                className={`card relative ${plan.popular ? 'border-2 border-apex-red ring-4 ring-apex-red/10' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-apex-red text-white text-sm font-semibold px-4 py-1 rounded-full">
                    Most Popular
                  </div>
                )}
                <h3 className="text-xl font-semibold text-apex-black">{plan.name}</h3>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-apex-black">{plan.price}</span>
                  <span className="text-apex-gray">{plan.period}</span>
                </div>
                <p className="text-apex-gray mt-2">{plan.description}</p>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-apex-gray">
                      <Check className="w-5 h-5 text-apex-red" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/login"
                  className={`mt-8 w-full ${plan.popular ? 'btn-primary' : 'btn-secondary'}`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 bg-gradient-red text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Document Workflow?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of companies already using PharmaDoc to save time and reduce errors.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/login" className="btn-outline text-lg px-8 py-4">
              Start Your Free Trial
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a href="mailto:sales@apexdoc.com" className="bg-white text-apex-red px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 inline-flex items-center justify-center gap-2">
              Talk to Sales
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default LandingPage
