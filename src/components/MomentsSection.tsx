import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Pause, Play, Heart } from 'lucide-react';
import { SmartMedia } from './SmartMedia';
import { WaveDivider } from './WaveDivider';
import { MEDIA_ASSETS } from '../assets/media';

interface MomentItem {
  id: string;
  caption: string;
  type: 'image' | 'video';
  src: string;
  aspect: string;
}

const MOMENTS: MomentItem[] = [
  {
    id: 'm1',
    caption: 'Carinho em dose dupla na área externa',
    type: 'image',
    src: MEDIA_ASSETS.realCaretakerGroup,
    aspect: 'w-[280px] sm:w-[340px] h-[360px] sm:h-[420px]',
  },
  {
    id: 'm2',
    caption: 'Mergulho e alegria na piscina Aldeia Pet',
    type: 'video',
    src: MEDIA_ASSETS.poolVideo,
    aspect: 'w-[250px] sm:w-[290px] h-[360px] sm:h-[420px]',
  },
  {
    id: 'm3',
    caption: 'Beijo carinhoso depois das brincadeiras',
    type: 'image',
    src: MEDIA_ASSETS.realBorderCollieKiss,
    aspect: 'w-[280px] sm:w-[340px] h-[360px] sm:h-[420px]',
  },
  {
    id: 'm4',
    caption: 'Corrida feliz no gramado ensolarado',
    type: 'image',
    src: MEDIA_ASSETS.serviceDaycareSocial,
    aspect: 'w-[340px] sm:w-[440px] h-[360px] sm:h-[420px]',
  },
  {
    id: 'm5',
    caption: 'Soneca tranquila no lounge dos gatos',
    type: 'image',
    src: MEDIA_ASSETS.spaceCatLounge,
    aspect: 'w-[310px] sm:w-[380px] h-[360px] sm:h-[420px]',
  },
  {
    id: 'm6',
    caption: 'Descanso merecido após um dia inteiro de diversão',
    type: 'image',
    src: MEDIA_ASSETS.serviceHospedagemSuite,
    aspect: 'w-[330px] sm:w-[420px] h-[360px] sm:h-[420px]',
  },
];

export const MomentsSection: React.FC = () => {
  const [isPaused, setIsPaused] = useState(false);
  const trackItems = [...MOMENTS, ...MOMENTS];

  return (
    <section
      id="momentos"
      className="relative bg-[#FAF5EC] text-[#102B36] pt-16 sm:pt-24 pb-28 sm:pb-36 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-10 sm:mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-3 max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-[#EA5948]">
            <span>Momentos Especiais</span>
            <Heart className="w-4 h-4 fill-[#EA5948]/20 text-[#EA5948]" />
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#102B36]">
            Felicidade que <span className="text-[#EA5948]">dá vontade de guardar.</span>
          </h2>
        </motion.div>

        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#102B36]/15 bg-white/70 hover:bg-white text-sm font-medium text-[#102B36] transition-colors cursor-pointer whitespace-nowrap"
          aria-pressed={isPaused}
        >
          {isPaused ? <Play className="w-4 h-4 text-[#EA5948]" /> : <Pause className="w-4 h-4 text-[#0B2F3D]" />}
          <span>{isPaused ? 'Retomar galeria' : 'Pausar galeria'}</span>
        </button>
      </div>

      {/* Smooth Horizontal Marquee Gallery */}
      <div className="marquee-wrapper relative w-full overflow-hidden py-2">
        <div className={`animate-marquee gap-5 sm:gap-7 px-3 ${isPaused ? 'paused' : ''}`}>
          {trackItems.map((item, idx) => (
            <figure
              key={`${item.id}-${idx}`}
              className={`${item.aspect} relative shrink-0 rounded-[2.25rem] overflow-hidden shadow-lg bg-[#0B2F3D] group`}
            >
              {item.type === 'video' ? (
                <video
                  src={item.src}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <SmartMedia
                  src={item.src}
                  alt={item.caption}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  containerClassName="w-full h-full"
                />
              )}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#07222D]/85 via-transparent to-transparent opacity-90"
                aria-hidden="true"
              />
              <figcaption className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white text-sm sm:text-base font-medium leading-snug">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Wave into Depoimentos */}
      <div className="absolute -bottom-[1px] left-0 right-0 pointer-events-none">
        <WaveDivider fill="#0B2F3D" />
      </div>
    </section>
  );
};
