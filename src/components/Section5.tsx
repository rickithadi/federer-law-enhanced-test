import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface Section5Props {
  heading: string;
  content: string;
  images: Array<{
    src: string;
    alt: string;
  }>;
  links: Array<{
    text: string;
    href: string;
  }>;
  id: string;
  businessType: string;
  targetAudience: string;
}

const Section5: React.FC<Section5Props> = ({
  heading,
  content,
  images,
  links,
  id,
  businessType,
  targetAudience,
}) => {
  return (
    <section id={id} className="bg-brand-1 py-16 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24">
      <div className="container mx-auto">
        <div className="hero">
          <div className="hero-content flex flex-col lg:flex-row items-start lg:items-center justify-between">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-brand-2 mb-4">
                {heading}
              </h2>
              <p className="text-brand-3 text-base sm:text-lg md:text-xl leading-relaxed">
                {content}
              </p>
            </div>
            <div className="flex flex-col items-end mt-8 lg:mt-0">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {images.map((image, index) => (
                  <div
                    key={index}
                    className="card bg-brand-2 shadow-sm hover:shadow-md transition-shadow duration-300"
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-32 object-cover"
                    />
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-col sm:flex-row sm:items-center">
                {links.map((link, index) => (
                  <NavLink
                    key={index}
                    to={link.href}
                    className={({ isActive }) =>
                      `btn btn-primary btn-sm mr-0 sm:mr-4 mb-4 sm:mb-0 ${
                        isActive
                          ? 'bg-brand-2 text-brand-1 hover:bg-brand-3 hover:text-brand-1'
                          : 'bg-brand-1 text-brand-2 hover:bg-brand-2 hover:text-brand-1'
                      }`
                    }
                  >
                    {link.text}
                  </NavLink>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="text-center mt-8">
          <p className="text-brand-3 text-sm">
            Business Type: {businessType} | Target Audience: {targetAudience}
          </p>
        </div>
      </div>
    </section>
  );
}

export default Section5;