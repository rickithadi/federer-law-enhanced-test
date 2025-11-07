import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface Section3Props {
  heading: string;
  content: string;
  images: string[];
  links: Array<{ text: string; href: string }>;
  id: string;
  businessType: string;
  targetAudience: string;
}

const Section3: React.FC<Section3Props> = ({
  heading,
  content,
  images,
  links,
  id,
  businessType,
  targetAudience
}) => {
  return (
    <div id={id} className="hero bg-base-100 py-20 md:py-32">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="w-full lg:w-1/2 space-y-6">
          <h2 className="text-4xl font-bold text-brand-1">{heading}</h2>
          <p className="text-brand-2">{content}</p>
          <div className="card-actions">
            {links.map((link, index) => (
              <Link
                key={index}
                to={link.href}
                className="btn btn-primary bg-brand-1 hover:bg-brand-2 border-0"
              >
                {link.text}
              </Link>
            ))}
          </div>
        </div>
        <div className="w-full lg:w-1/2 grid grid-cols-2 gap-4">
          {images.map((image, index) => (
            <div key={index} className="card bg-base-100 shadow-md">
              <figure>
                <img src={image} alt={`Image ${index + 1}`} />
              </figure>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Section3;