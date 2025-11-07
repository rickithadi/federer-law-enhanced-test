import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface Section2Props {
  heading: string;
  content: string;
  images: Array<{ src: string; alt: string }>;
  links: Array<{ text: string; href: string }>;
  id: string;
  businessType: string;
  targetAudience: string;
}

const Section2: React.FC<Section2Props> = ({
  heading,
  content,
  images,
  links,
  id,
  businessType,
  targetAudience,
}) => {
  return (
    <section id={id} className="py-16 bg-white">
      <div className="container mx-auto">
        <div className="flex flex-col items-center">
          <h2 className="text-3xl font-bold text-brand-1 mb-4">{heading}</h2>
          <p className="text-brand-2 text-lg mb-8">{content}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((image, index) => (
              <div key={index} className="card bg-base-100 shadow-md">
                <figure>
                  <img src={image.src} alt={image.alt} className="w-full h-48 object-cover" />
                </figure>
                <div className="card-body">
                  <h3 className="card-title text-brand-1">{`${businessType} - ${targetAudience}`}</h3>
                  <div className="card-actions justify-end">
                    {links.map((link, linkIndex) => (
                      <a
                        key={linkIndex}
                        href={link.href}
                        target={link.href.startsWith('http') ? '_blank' : undefined}
                        rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="btn btn-primary btn-sm"
                      >
                        {link.text}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Section2;