import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface FooterProps {
  siteName: string;
  text: string;
  links: Array<{ text: string; href: string; isExternal: boolean }>;
  contactInfo: {
    phone: string;
    email: string;
    address: string;
  };
  socialLinks: Array<{ href: string; icon: string }>;
  html: string;
}

const Footer: React.FC<FooterProps> = ({
  siteName,
  text,
  links,
  contactInfo,
  socialLinks,
  html,
}) => {
  return (
    <footer className="bg-brand-1 text-brand-2 py-12 md:py-16 lg:py-20">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 lg:gap-16">
          <div>
            <h4 className="text-2xl md:text-3xl font-bold mb-4">{siteName}</h4>
            <p className="text-brand-2">{text}</p>
          </div>
          <div>
            <h4 className="text-xl md:text-2xl font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {links.map((link, index) => (
                <li key={index}>
                  {link.isExternal ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand-2 hover:text-brand-3 transition-colors"
                    >
                      {link.text}
                    </a>
                  ) : (
                    <Link
                      to={link.href}
                      className="text-brand-2 hover:text-brand-3 transition-colors"
                    >
                      {link.text}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xl md:text-2xl font-bold mb-4">Contact Us</h4>
            <div className="space-y-2">
              <p className="text-brand-2">
                Phone: <a href={`tel:${contactInfo.phone}`}>{contactInfo.phone}</a>
              </p>
              <p className="text-brand-2">
                Email: <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
              </p>
              <p className="text-brand-2">{contactInfo.address}</p>
            </div>
            <div className="mt-4 space-x-4">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-2 hover:text-brand-3 transition-colors"
                >
                  <span className="sr-only">{link.icon}</span>
                  <i className={`fab fa-${link.icon}`} aria-hidden="true"></i>
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-8 md:mt-12 lg:mt-16 text-center text-brand-2 text-sm">
          <div dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </div>
    </footer>
  );
}

export default Footer;