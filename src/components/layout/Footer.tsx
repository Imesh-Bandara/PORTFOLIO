import React from 'react';
import { Link } from 'react-router-dom';
import { NAV_ITEMS, PROFILE } from '../../data/profile';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 bg-[#090909] py-10">
      <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-6 px-5 sm:px-8">
        <div className="text-center sm:text-left">
          <Link to="/" className="font-display text-lg font-extrabold text-white">
            IMESH<span className="text-[#C5A46D]">.</span>
          </Link>
          <p className="mt-1 text-xs text-[#A1A1AA]">
            {PROFILE.name} · {PROFILE.title}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-5">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.id}
              to={item.href}
              className="text-xs text-[#A1A1AA] hover:text-[#E2C99C] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
          © {PROFILE.portfolioYear} · {PROFILE.location}
        </p>
      </div>
    </footer>
  );
};
