import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface HeaderProps {
  siteName: string;
  logo: any[];
  navigation: {
    html: string;
    links: { text: string; href: string }[];
  }[];
  contactInfo: {
    phone: string;
    email: string;
  };
}

const Header: React.FC<HeaderProps> = ({
  siteName,
  logo,
  navigation,
  contactInfo,
}) => {
  return (
    <header className="sticky top-0 z-50 w-full bg-brand-1 shadow-lg">
      <div className="navbar container mx-auto px-4 py-3 md:px-6 md:py-4">
        <div className="navbar-start">
          <Link to="/" className="btn btn-ghost normal-case text-xl text-brand-2">
            {siteName}
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          {navigation.map((nav, index) => (
            <div key={index} dangerouslySetInnerHTML={{ __html: nav.html }} />
          ))}
        </div>
        <div className="navbar-end">
          <div className="dropdown dropdown-end">
            <label tabIndex={0} className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-brand-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </label>
            <ul
              tabIndex={0}
              className="menu menu-compact dropdown-content mt-3 p-2 shadow bg-brand-1 rounded-box w-52"
            >
              {navigation.flatMap((nav) =>
                nav.links.map((link, index) => (
                  <li key={index}>
                    <NavLink
                      to={link.href}
                      className={({ isActive }) =>
                        `${isActive ? 'bg-brand-2 text-brand-1' : ''}`
                      }
                    >
                      {link.text}
                    </NavLink>
                  </li>
                ))
              )}
            </ul>
          </div>
          <div className="hidden md:flex items-center space-x-4 text-brand-2">
            <a href={`tel:${contactInfo.phone}`} className="hover:text-brand-1">
              {contactInfo.phone}
            </a>
            <a
              href={`mailto:${contactInfo.email}`}
              className="hover:text-brand-1"
            >
              {contactInfo.email}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;