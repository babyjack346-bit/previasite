import React from 'react';
import { WaveDivider } from './WaveDivider';
import { MEDIA_ASSETS } from '../assets/media';

export const HeroVideo: React.FC = () => {
  return (
    <section
      id="inicio"
      aria-label="Apresentação em vídeo da Aldeia Pet Hotel e Day Care"
      className="relative w-full h-[100svh] min-h-[540px] max-h-[1080px] bg-[#0B2F3D] overflow-hidden"
    >
      <video
        src={MEDIA_ASSETS.heroVideo}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="w-full h-full object-cover object-center block"
      />

      {/* Seamless organic bottom transition into the deep petrol-teal trust band */}
      <div className="absolute -bottom-[1px] left-0 right-0 z-10 pointer-events-none">
        <WaveDivider fill="#0B2F3D" accentLayer />
      </div>
    </section>
  );
};
