import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Heart, PawPrint } from 'lucide-react';
import { SmartMedia } from './SmartMedia';
import { WaveDivider } from './WaveDivider';
import { MEDIA_ASSETS } from '../assets/media';

interface AboutSectionProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

const HIGHLIGHTS = [
  'Espaços amplos e confortáveis para cães e gatos',
  'Atividades diárias, piscina e socialização segura',
  'Acompanhamento de rotina, alimentação e medicações',
  'Carinho e dedicação integral da nossa equipe',
];

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenWhatsApp }) => {
  return (
    <section id="conheca" className="relative bg-[#FAF5EC] text-[#102B36] pt-14 sm:pt-20 pb-28 sm:pb-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-[#EA5948]">
              <span>Conheça a Aldeia Pet</span>
              <Heart className="w-4 h-4 fill-[#EA5948]/20 text-[#EA5948]" />
            </div>

            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] tracking-tight text-[#102B36]">
              Um lugar onde seu pet{' '}
              <span className="text-[#EA5948]">se sente em casa.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#4A636E] leading-relaxed max-w-[60ch]">
              Na Aldeia Pet Hotel e Day Care, cada detalhe é pensado para proporcionar conforto,
              diversão, segurança e carinho. Um ambiente preparado para que seu melhor amigo viva
              experiências especiais, receba atenção e aproveite cada momento.
            </p>

            <ul className="space-y-3 pt-2">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[#102B36]/90 text-sm sm:text-base font-medium">
                  <PawPrint className="w-4 h-4 text-[#EA5948] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4">
              <button
                type="button"
                onClick={() => onOpenWhatsApp('Conhecer o Espaço')}
                className="inline-flex items-center gap-3 px-7 py-4 bg-[#0B2F3D] hover:bg-[#134254] text-[#FAF5EC] font-semibold text-sm sm:text-base rounded-full shadow-md transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA5948]"
              >
                <span>Agendar uma Visita</span>
                <ArrowRight className="w-4 h-4 text-[#F5C33B]" />
              </button>
            </div>
          </motion.div>

          {/* Organic Photo Composition using User's Real Photos */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            {/* Organic aqua & gold background shape */}
            <div
              className="absolute -inset-4 sm:-inset-6 bg-[#2C9AA8]/20 rounded-[3rem_5rem_3.5rem_5rem] -rotate-3 pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-6 -right-4 w-44 h-44 bg-[#F5C33B]/30 rounded-full blur-2xl pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative grid grid-cols-12 gap-4 sm:gap-5 items-center">
              {/* Primary Real Photo: Caretaker with 3 happy dogs in front of Aldeia Pet mural */}
              <div className="col-span-7 relative">
                <div className="overflow-hidden rounded-[2.25rem_1.25rem_2.5rem_1.5rem] shadow-xl aspect-[3/4] bg-[#0B2F3D]">
                  <SmartMedia
                    src={MEDIA_ASSETS.realCaretakerGroup}
                    alt="Cuidadora da Aldeia Pet abraçada com cães felizes na área externa"
                    className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
                    containerClassName="w-full h-full"
                  />
                </div>
              </div>

              {/* Secondary Real Photo: Affectionate Border Collie kiss */}
              <div className="col-span-5 relative mt-10 sm:mt-16">
                <div className="overflow-hidden rounded-[1.5rem_2.5rem_1.5rem_2.25rem] shadow-xl aspect-[3/4] bg-[#0B2F3D] ring-4 ring-[#FAF5EC]">
                  <SmartMedia
                    src={MEDIA_ASSETS.realBorderCollieKiss}
                    alt="Momento de carinho genuíno entre Border Collie e equipe Aldeia Pet"
                    className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                    containerClassName="w-full h-full"
                  />
                </div>
                {/* Minimal editorial caption */}
                <p className="mt-3 text-xs sm:text-sm font-medium text-[#4A636E] pl-1">
                  Cuidado real e presença em cada interação.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Organic Wave into Nossos Serviços */}
      <div className="absolute -bottom-[1px] left-0 right-0 pointer-events-none">
        <WaveDivider fill="#0B2F3D" />
      </div>
    </section>
  );
};
