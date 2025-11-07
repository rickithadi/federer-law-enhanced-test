import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface HeroProps {
  heading: string;
  subheading: string;
  fullText: string;
  cta: Array<{
    html: string;
    links: Array<{ text: string; href: string }>;
  }>;
  backgroundImage: string;
}

const Hero: React.FC<HeroProps> = ({
  heading,
  subheading,
  fullText,
  cta,
  backgroundImage,
}) => {
  return (
    <section className="hero min-h-[70vh] bg-cover bg-center" style={{ backgroundImage: `url(${backgroundImage})` }}>
      <div className="hero-overlay bg-opacity-60"></div>
      <div className="hero-content text-center text-neutral-content">
        <div className="max-w-2xl">
          <h1 className="mb-5 text-4xl font-bold text-brand-1 sm:text-5xl md:text-6xl">{heading}</h1>
          <p className="mb-5 text-brand-2 sm:text-lg md:text-xl">{subheading}</p>
          <div className="mb-8 text-left text-brand-1 sm:text-lg md:text-xl">
            {fullText.split('\n').map((paragraph, index) => (
              <p key={index} className="mb-4">
                {paragraph}
              </p>
            ))}
          </div>
          {cta[0].links.length > 0 && (
            <div className="flex flex-col items-center gap-4 sm:flex-row">
              {cta[0].links.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="btn btn-primary btn-md normal-case sm:btn-lg"
                  target={link.href.startsWith('http') ? '_blank' : '_self'}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                >
                  {link.text}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Hero;