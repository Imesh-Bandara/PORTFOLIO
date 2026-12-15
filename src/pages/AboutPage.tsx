import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { AboutSection } from '../components/sections/AboutSection';
import { CoordinationAndEducationSection } from '../components/sections/CoordinationAndEducationSection';

export const AboutPage: React.FC = () => {
  return (
    <PageWrapper>
      <AboutSection />
      <CoordinationAndEducationSection mode="education" />

      <section className="border-t border-white/10 bg-[#121212] py-14">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-6 px-5 sm:px-8">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#C5A46D]">
              Next Step
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold text-white">
              Explore Technical Capabilities &amp; Live Projects
            </h3>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/expertise"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#181818] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:border-[#C5A46D] hover:text-[#E2C99C] transition-colors"
            >
              Expertise
              <ArrowUpRight className="h-3.5 w-3.5 text-[#C5A46D]" />
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-full bg-[#C5A46D] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#090909] hover:bg-[#E2C99C] transition-colors"
            >
              View Projects
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};
