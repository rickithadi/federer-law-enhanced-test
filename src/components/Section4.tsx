import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface Section4Props {
  heading: string;
  content: string;
  images: string[];
  links: { text: string; href: string }[];
  id: string;
  businessType: string;
  targetAudience: string;
}

const Section4: React.FC<Section4Props> = ({
  heading,
  content,
  images,
  links,
  id,
  businessType,
  targetAudience,
}) => {
  return (
    <section id={id} className="hero py-16 bg-white">
      <div className="hero-content flex-col lg:flex-row">
        <div className="lg:w-1/2">
          <h2 className="text-3xl font-bold text-brand-1">{heading}</h2>
          <p className="py-6 text-brand-2">{content}</p>
          <div className="card-actions">
            {links.map((link, index) => (
              <Link
                key={index}
                to={link.href}
                className="btn btn-primary text-white hover:bg-brand-2 focus:bg-brand-2 active:bg-brand-3"
              >
                {link.text}
              </Link>
            ))}
          </div>
        </div>
        <div className="lg:w-1/2 lg:pl-12">
          <div className="grid grid-cols-2 gap-4">
            {images.map((image, index) => (
              <div key={index} className="card bg-base-100 shadow-md">
                <figure>
                  <img src={image} alt={`Image ${index}`} />
                </figure>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Section4;