// components/layout/Footer.tsx

import Link from 'next/link';
import { serviceData } from '@/data/services';

export function Footer() {
  const services = Object.values(serviceData);

  return (
    <footer className="bg-night on-dark text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-ink mb-4">Clickmasters</h3>
            <p className="text-ink-mute text-sm">
              Clickmasters Web Development Company. Serving the United States, United Kingdom, and Pakistan.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-ink mb-4">Services</h4>
            <ul className="space-y-2">
              {services.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link 
                    href={`/${service.slug}`}
                    className="text-ink-mute hover:text-ink text-sm transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-ink mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-ink-mute hover:text-ink text-sm transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-ink-mute hover:text-ink text-sm transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="text-ink-mute hover:text-ink text-sm transition-colors">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-ink mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-ink-mute">
              <li>sales@clickmasterswebdevelopmentcompany.com</li>
              <li><a href="tel:+13252024074">+1 325 202 4074</a></li>
              <li>United States, United Kingdom, and Pakistan</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-ink-mute">
          © {new Date().getFullYear()} YourBrand. All rights reserved.
        </div>
      </div>
    </footer>
  );
}