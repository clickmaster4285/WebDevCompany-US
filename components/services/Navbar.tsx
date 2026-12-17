// components/layout/Navbar.tsx

'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { serviceData } from '@/data/services';

export function Navbar() {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Get all services for the dropdown
  const services = Object.values(serviceData);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsServicesOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" prefetch={false} className="text-2xl font-bold text-primary">
            YourBrand
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {/* Services Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className={`flex items-center px-3 py-2 rounded-md transition-colors ${
                  pathname.startsWith('/services') 
                    ? 'text-primary font-semibold' 
                    : 'text-ink-soft hover:text-primary'
                }`}
                aria-expanded={isServicesOpen}
              >
                Services
                <svg 
                  className={`w-4 h-4 ml-1 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isServicesOpen && (
                <div className="absolute top-full left-0 mt-2 w-72 md:w-80 bg-white rounded-lg shadow-xl border border-border py-2 z-50 max-h-[80vh] overflow-y-auto">
                  <Link
                    href="/services"
                    className={`block px-4 py-2.5 hover:bg-surface-2 text-sm transition-colors border-b border-border ${
                      pathname === '/services'
                        ? 'text-primary font-medium bg-primary/5'
                        : 'text-ink-soft hover:text-primary'
                    }`}
                    onClick={() => setIsServicesOpen(false)}
                  >
                    View All Services
                  </Link>
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/${service.slug}`}
                      className={`block px-4 py-2.5 hover:bg-surface-2 text-sm transition-colors ${
                        pathname === `/${service.slug}`
                          ? 'text-primary font-medium bg-primary/5'
                          : 'text-gray-700 hover:text-primary'
                      }`}
                      onClick={() => setIsServicesOpen(false)}
                    >
                      {service.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link 
              href="/about" 
              className={`transition-colors ${
                pathname === '/about' 
                  ? 'text-primary font-semibold' 
                  : 'text-ink-soft hover:text-primary'
              }`}
            >
              About
            </Link>
            <Link 
              href="/contact" 
              className={`transition-colors ${
                pathname === '/contact' 
                  ? 'text-primary font-semibold' 
                  : 'text-ink-soft hover:text-primary'
              }`}
            >
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-md hover:bg-surface-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
          >
            <svg className="w-6 h-6 text-ink-soft" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="space-y-3">
              {/* Services Section */}
              <div className="space-y-2">
                <div className={`font-semibold px-3 ${pathname.startsWith('/services') ? 'text-primary' : 'text-ink'}`}>Services</div>
                <Link
                  href="/services"
                  className={`block px-3 py-2 text-sm rounded-md transition-colors ${
                    pathname === '/services'
                      ? 'text-primary font-medium bg-primary/5'
                      : 'text-ink-soft hover:bg-surface-2'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  View All Services
                </Link>
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/${service.slug}`}
                    className={`block px-3 py-2 text-sm rounded-md transition-colors ${
                      pathname === `/${service.slug}`
                        ? 'text-primary font-medium bg-primary/5'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
              
              <Link 
                href="/about" 
                className={`block px-3 py-2 rounded-md transition-colors ${
                  pathname === '/about' 
                    ? 'text-primary font-semibold bg-primary/5' 
                    : 'text-ink-soft hover:bg-surface-2'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About
              </Link>
              <Link 
                href="/contact" 
                className={`block px-3 py-2 rounded-md transition-colors ${
                  pathname === '/contact' 
                    ? 'text-primary font-semibold bg-primary/5' 
                    : 'text-ink-soft hover:bg-surface-2'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}