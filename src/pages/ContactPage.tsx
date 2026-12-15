import React from 'react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { ContactSection } from '../components/sections/ContactSection';

interface ContactPageProps {
  onDownloadCv: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onDownloadCv }) => {
  return (
    <PageWrapper>
      <ContactSection onDownloadCv={onDownloadCv} />
    </PageWrapper>
  );
};
