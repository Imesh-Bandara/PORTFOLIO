import React from 'react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { CoordinationAndEducationSection } from '../components/sections/CoordinationAndEducationSection';
import { ProjectsSection } from '../components/sections/ProjectsSection';

export const ProjectsPage: React.FC = () => {
  return (
    <PageWrapper>
      <ProjectsSection />
      <CoordinationAndEducationSection mode="coordination" />
    </PageWrapper>
  );
};
