import React from 'react';

export const FoliageShadows: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none">
      {/* Top-Left Dappled Foliage Shadow */}
      <svg
        className="absolute -top-10 -left-10 w-[320px] sm:w-[420px] h-[320px] sm:h-[420px] opacity-25 filter blur-[2px]"
        viewBox="0 0 400 400"
        fill="none"
      >
        <g fill="#2D3A29">
          {/* Main branch */}
          <path
            d="M -20 -20 Q 80 90, 160 140 Q 220 180, 260 210"
            stroke="#2D3A29"
            strokeWidth="5"
            strokeLinecap="round"
          />
          {/* Leaves cluster 1 */}
          <path d="M 60 70 C 80 50, 110 65, 120 90 C 100 110, 70 95, 60 70 Z" />
          <path d="M 85 85 C 115 75, 140 100, 135 125 C 110 120, 90 100, 85 85 Z" />
          <path d="M 40 50 C 45 25, 75 30, 80 55 C 65 70, 45 65, 40 50 Z" />

          {/* Leaves cluster 2 */}
          <path d="M 140 120 C 170 100, 200 120, 195 150 C 165 155, 145 135, 140 120 Z" />
          <path d="M 160 140 C 195 135, 215 165, 205 190 C 175 180, 160 155, 160 140 Z" />
          <path d="M 120 110 C 130 80, 160 90, 160 115 C 140 125, 125 120, 120 110 Z" />

          {/* Leaves cluster 3 (branch tip) */}
          <path d="M 210 175 C 240 160, 270 180, 265 205 C 235 210, 215 195, 210 175 Z" />
          <path d="M 230 195 C 265 190, 285 220, 270 240 C 245 230, 230 205, 230 195 Z" />
          <path d="M 180 160 C 200 140, 220 155, 215 175 C 195 180, 185 170, 180 160 Z" />

          {/* Extra delicate sprigs */}
          <path d="M 20 100 C 40 90, 60 110, 50 130 C 30 130, 15 115, 20 100 Z" />
          <path d="M 5 60 C 15 40, 35 50, 30 70 C 15 75, 5 70, 5 60 Z" />
        </g>
      </svg>

      {/* Bottom-Right Palm / Garden Frond Shadow */}
      <svg
        className="absolute -bottom-16 -right-12 w-[340px] sm:w-[460px] h-[340px] sm:h-[460px] opacity-20 filter blur-[2.5px]"
        viewBox="0 0 450 450"
        fill="none"
      >
        <g fill="#263323">
          {/* Central stem */}
          <path
            d="M 450 450 Q 340 320, 240 220 Q 160 140, 80 80"
            stroke="#263323"
            strokeWidth="6"
            strokeLinecap="round"
          />
          {/* Frond leaves sweeping inward */}
          <path d="M 320 300 C 260 270, 210 300, 180 340 C 230 330, 280 320, 320 300 Z" />
          <path d="M 280 260 C 220 220, 170 250, 130 285 C 180 280, 230 270, 280 260 Z" />
          <path d="M 240 220 C 180 170, 130 200, 90 230 C 140 230, 190 220, 240 220 Z" />
          <path d="M 200 180 C 150 130, 100 150, 60 180 C 110 180, 155 175, 200 180 Z" />
          <path d="M 160 140 C 120 90, 75 110, 40 135 C 80 140, 120 135, 160 140 Z" />
          <path d="M 120 100 C 85 60, 50 80, 20 100 C 60 105, 90 100, 120 100 Z" />

          {/* Opposite side fronds */}
          <path d="M 340 330 C 370 270, 410 260, 440 270 C 410 300, 380 320, 340 330 Z" />
          <path d="M 300 290 C 330 230, 370 220, 400 230 C 370 260, 340 280, 300 290 Z" />
          <path d="M 260 250 C 290 190, 330 180, 360 190 C 330 220, 300 240, 260 250 Z" />
          <path d="M 220 210 C 250 150, 290 140, 320 150 C 290 180, 260 200, 220 210 Z" />
        </g>
      </svg>
    </div>
  );
};
