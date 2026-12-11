import React from 'react';

interface NdecLogoProps {
  compact?: boolean;
  className?: string;
}

export const NdecLogo: React.FC<NdecLogoProps> = ({ compact = false, className = '' }) => {
  return (
    <div
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.75rem',
        userSelect: 'none',
      }}
    >
      {/* Stylized 'D' + Ascending Bars + Digital Circuit Pixels */}
      <svg
        width={compact ? 38 : 46}
        height={compact ? 38 : 46}
        viewBox="0 0 56 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="NDEC Official Logo"
      >
        <defs>
          <linearGradient id="ndecLetterGrad" x1="12" y1="10" x2="48" y2="46" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#E4F1F0" />
            <stop offset="100%" stopColor="#00BFEA" />
          </linearGradient>
          <linearGradient id="ndecBarGrad" x1="18" y1="40" x2="38" y2="18" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#186499" />
            <stop offset="100%" stopColor="#00BFEA" />
          </linearGradient>
        </defs>

        {/* Orbital swoosh */}
        <path
          d="M10 38C18 45 36 45 47 34"
          stroke="#00BFEA"
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity="0.85"
        />

        {/* Stylized D outer arc */}
        <path
          d="M20 13H29C38.5 13 45 19.5 45 28C45 36.5 38.5 43 29 43H20"
          stroke="url(#ndecLetterGrad)"
          strokeWidth="3.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Ascending digital bars inside D */}
        <rect x="19" y="31" width="4.2" height="9" rx="1" fill="url(#ndecBarGrad)" />
        <rect x="25.5" y="25.5" width="4.2" height="14.5" rx="1" fill="url(#ndecBarGrad)" />
        <rect x="32" y="19.5" width="4.2" height="20.5" rx="1" fill="#00BFEA" />

        {/* Digital circuit pixels on the left */}
        <rect x="9" y="18" width="4.5" height="4.5" rx="1" fill="#00BFEA" />
        <rect x="14" y="13" width="3.5" height="3.5" rx="0.8" fill="#5CABC6" />
        <rect x="6" y="25" width="3.5" height="3.5" rx="0.8" fill="#5CABC6" opacity="0.8" />
        <rect x="11" y="29" width="4" height="4" rx="0.8" fill="#00BFEA" opacity="0.9" />
        <rect x="7" y="34" width="3" height="3" rx="0.7" fill="#E4F1F0" opacity="0.65" />
      </svg>

      {!compact && (
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.08 }}>
          <span
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.6rem',
              letterSpacing: '0.18em',
              color: '#E4F1F0',
              fontWeight: 600,
              textTransform: 'uppercase',
            }}
          >
            CÂU LẠC BỘ
          </span>
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '1.08rem',
              letterSpacing: '0.04em',
              color: '#FFFFFF',
            }}
          >
            KINH TẾ <span style={{ color: '#00BFEA' }}>SỐ</span>
          </span>
          <span
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.46rem',
              letterSpacing: '0.12em',
              color: '#5CABC6',
              textTransform: 'uppercase',
              marginTop: '1px',
            }}
          >
            TRƯỜNG ĐẠI HỌC NGUYỄN TẤT THÀNH
          </span>
        </div>
      )}
    </div>
  );
};
