import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroVideo } from './components/HeroVideo';
import { TrustStrip } from './components/TrustStrip';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { SpacesSection } from './components/SpacesSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { MomentsSection } from './components/MomentsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WhatsAppModal } from './components/WhatsAppModal';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [presetService, setPresetService] = useState<string | undefined>(undefined);

  const handleOpenWhatsApp = (serviceName?: string) => {
    setPresetService(serviceName);
    setModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full overflow-x-clip bg-[#FAF5EC] text-[#102B36]">
        {/* Discreet scroll-activated navigation bar (never covers initial hero fold) */}
        <Navbar onOpenWhatsApp={handleOpenWhatsApp} />

        <main>
          {/* 1. First Fold: Full-bleed autoplaying video with ZERO text or buttons */}
          <HeroVideo />

          {/* Trust & Care Highlights Strip */}
          <TrustStrip />

          {/* 2. Conheça a Aldeia Pet */}
          <AboutSection onOpenWhatsApp={handleOpenWhatsApp} />

          {/* 3. Nossos Serviços */}
          <ServicesSection onOpenWhatsApp={handleOpenWhatsApp} />

          {/* 4. Nosso Espaço */}
          <SpacesSection onOpenWhatsApp={handleOpenWhatsApp} />

          {/* 5. Por que escolher a Aldeia Pet? */}
          <WhyChooseSection />

          {/* 6. Momentos Especiais */}
          <MomentsSection />

          {/* 7. Depoimentos */}
          <TestimonialsSection onOpenWhatsApp={handleOpenWhatsApp} />

          {/* 8. Entre em Contato */}
          <ContactSection onOpenWhatsApp={handleOpenWhatsApp} />
        </main>

        {/* 9. Rodapé */}
        <Footer onOpenWhatsApp={handleOpenWhatsApp} />

        {/* Interactive WhatsApp Intake Modal */}
        <WhatsAppModal
          isOpen={modalOpen}
          presetService={presetService}
          onClose={() => setModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
