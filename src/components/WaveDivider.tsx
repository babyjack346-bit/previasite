import React from 'react';

interface WaveDividerProps {
  fill: string;
  flip?: boolean;
  className?: string;
  accentLayer?: boolean;
}

export const WaveDivider: React.FC<WaveDividerProps> = ({
  fill,
  flip = false,
  className = '',
  accentLayer = false,
}) => {
  return (
    <div
      className={`w-full overflow-hidden leading-none pointer-events-none select-none ${
        flip ? 'rotate-180' : ''
      } ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 96"
        preserveAspectRatio="none"
        className="w-full h-12 sm:h-16 md:h-20 block"
      >
        {accentLayer && (
          <path
            d="M0,44 C260,92 520,8 820,48 C1080,82 1280,26 1440,52 L1440,96 L0,96 Z"
            fill="#F5C33B"
            fillOpacity="0.88"
          />
        )}
        <path
          d="M0,56 C280,96 560,12 860,54 C1120,90 1300,32 1440,56 L1440,96 L0,96 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
};
