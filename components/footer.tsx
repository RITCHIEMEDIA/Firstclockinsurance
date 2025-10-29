import Link from "next/link"
import { Phone, Mail, MapPin, Shield, Award } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">FirstClock Insurance</h3>
            <p className="text-primary-foreground/80 mb-4 text-sm leading-relaxed">
              Professional insurance brokerage services for businesses and individuals.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Shield size={16} className="text-accent" />
                <span>FCA Regulated</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Award size={16} className="text-accent" />
                <span>BIBA Member</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="hover:text-accent transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-accent transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-accent transition-colors text-sm">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-accent transition-colors text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-lg mb-4">Services</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/services" className="hover:text-accent transition-colors text-sm">
                  Commercial Insurance
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-accent transition-colors text-sm">
                  Fleet Insurance
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-accent transition-colors text-sm">
                  Private Clients
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Phone size={16} className="text-accent flex-shrink-0" />
                <span className="text-sm">+1 (321) 300-6256</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} className="text-accent flex-shrink-0" />
                <span className="text-sm">info@firstclock.co.uk</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={16} className="text-accent flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p>1351 West North Street</p>
                  <p>Suite 101, Dover, DE 19904</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <p className="text-sm text-primary-foreground/60">
              &copy; 2025 FirstClock Insurance Brokers. All rights reserved.
            </p>
            <div className="flex gap-4 md:justify-end">
              <Link href="#" className="text-sm text-primary-foreground/60 hover:text-accent transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-sm text-primary-foreground/60 hover:text-accent transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
