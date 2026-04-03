import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X, FileText } from 'lucide-react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-red rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-apex-black">
              Pharma<span className="text-apex-red">Doc</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-apex-gray hover:text-apex-red transition-colors font-medium">
              Home
            </Link>
            <a href="#features" className="text-apex-gray hover:text-apex-red transition-colors font-medium">
              Features
            </a>
            <a href="#pricing" className="text-apex-gray hover:text-apex-red transition-colors font-medium">
              Pricing
            </a>
            <a href="#contact" className="text-apex-gray hover:text-apex-red transition-colors font-medium">
              Contact
            </a>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Link to="/login" className="text-apex-red font-semibold hover:text-apex-red-dark transition-colors">
              Sign In
            </Link>
            <Link to="/login" className="btn-primary text-sm">
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-apex-gray"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col gap-4">
              <Link to="/" className="text-apex-gray hover:text-apex-red transition-colors font-medium">
                Home
              </Link>
              <a href="#features" className="text-apex-gray hover:text-apex-red transition-colors font-medium">
                Features
              </a>
              <a href="#pricing" className="text-apex-gray hover:text-apex-red transition-colors font-medium">
                Pricing
              </a>
              <a href="#contact" className="text-apex-gray hover:text-apex-red transition-colors font-medium">
                Contact
              </a>
              <hr className="border-gray-200" />
              <Link to="/login" className="text-apex-red font-semibold">
                Sign In
              </Link>
              <Link to="/login" className="btn-primary text-center">
                Get Started
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Header
