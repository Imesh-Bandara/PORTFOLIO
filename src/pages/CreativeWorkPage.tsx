import React from 'react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { AutomotiveConceptSection } from '../components/sections/AutomotiveConceptSection';
import { CreativeWorkSection } from '../components/sections/CreativeWorkSection';

export const CreativeWorkPage: React.FC = () => {
  return (
    <PageWrapper>
      <CreativeWorkSection />
      <AutomotiveConceptSection />
    </PageWrapper>
  );
};
