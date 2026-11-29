import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AppointmentSection } from './components/AppointmentSection';
import { ContactSection } from './components/ContactSection';
import { DoctorSection } from './components/DoctorSection';
import { FeedbackSection } from './components/FeedbackSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PhotoLightbox } from './components/PhotoLightbox';
import { ServicesSection } from './components/ServicesSection';
import type { ClinicPhotoSlot } from './data/clinicData';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('');
  const [selectionVersion, setSelectionVersion] = useState<number>(0);
  const [activePhoto, setActivePhoto] = useState<ClinicPhotoSlot | null>(null);

  const handleEnquireService = (serviceName: string) => {
    setSelectedService(serviceName);
    setSelectionVersion((v) => v + 1);
    const bookSection = document.getElementById('book');
    if (bookSection) {
      bookSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1c2b3a]">
      <Navbar />

      <main id="main" className="flex-1">
        <HeroSection onInspectPhoto={setActivePhoto} />
        <AboutSection />
        <ServicesSection onEnquireService={handleEnquireService} />
        <DoctorSection onInspectPhoto={setActivePhoto} />
        <GallerySection onInspectPhoto={setActivePhoto} />
        <FeedbackSection />
        <AppointmentSection
          selectedService={selectedService}
          selectionVersion={selectionVersion}
          onServiceChange={setSelectedService}
        />
        <ContactSection />
      </main>

      <Footer />

      <PhotoLightbox photo={activePhoto} onClose={() => setActivePhoto(null)} />
    </div>
  );
}
