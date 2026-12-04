import React from 'react';

interface AldeiaLogoProps {
  size?: number;
  className?: string;
}

export const AldeiaLogoEmblem: React.FC<AldeiaLogoProps> = ({ size = 44, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer white ring & deep petrol-teal circular badge */}
      <circle cx="60" cy="60" r="57" fill="#0B2F3D" stroke="#FAF5EC" strokeWidth="4.5" />

      {/* Coral-red dog silhouette on the left */}
      <path
        d="M27 89C27 72 32 54 44 45C39 40 35 32 37 26C41 26 48 31 51 36C55 34 61 34 65 36C67 37 68 41 64 44C60 47 55 49 52 53C50 56 50 61 52 67C54 73 53 82 50 89H27Z"
        fill="#EA5948"
      />
      {/* Playful ear accent */}
      <path
        d="M52 34C61 29 73 30 77 35C73 39 63 40 55 38"
        stroke="#EA5948"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Dog spots & eye */}
      <circle cx="46" cy="40" r="2.3" fill="#FAF5EC" />
      <circle cx="38" cy="62" r="3.4" fill="#FAF5EC" />
      <circle cx="44" cy="75" r="2.8" fill="#FAF5EC" />
      <circle cx="35" cy="79" r="2.1" fill="#FAF5EC" />

      {/* Golden-yellow cat silhouette on the right */}
      <path
        d="M60 92C60 76 63 62 67 54L64 40L75 49C78 48 82 48 85 49L96 40L93 54C97 62 98 76 96 92H60Z"
        fill="#F5C33B"
      />
      {/* Cat inner ears & cute facial details */}
      <circle cx="74" cy="63" r="2.1" fill="#0B2F3D" />
      <circle cx="86" cy="63" r="2.1" fill="#0B2F3D" />
      <path
        d="M78 68L80 70.5L82 68"
        stroke="#0B2F3D"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M68 67H62M68 71H61M92 67H98M92 71H99"
        stroke="#0B2F3D"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
};
