import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface Section1Props {
  heading: string;
  content: string;
  images: Array<{ src: string; alt: string }>;
  links: Array<{ text: string; href: string }>;
  id: string;
  businessType: string;
  targetAudience: string;
}

const Section1: React.FC<Section1Props> = ({
  heading,
  content,
  images,
  links,
  id,
  businessType,
  targetAudience,
}) => {
  return (
    <section id={id} className="py-16 bg-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="flex flex-col justify-center">
            <h2 className="text-3xl font-bold text-brand-1 mb-4">{heading}</h2>
            <p className="text-brand-2 mb-8">{content}</p>
            <div className="flex space-x-4">
              {links.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  {link.text}
                </a>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {images.map((image, index) => (
              <div
                key={index}
                className="bg-white shadow-md rounded-lg overflow-hidden"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-48 object-cover"
                />
              </div>
            ))}
          </div>
        </div>
        <div className="mt-8 text-brand-2">
          <p>
            <strong>Business Type:</strong> {businessType}
          </p>
          <p>
            <strong>Target Audience:</strong> {targetAudience}
          </p>
        </div>
      </div>
    </section>
  );
}

export default Section1;