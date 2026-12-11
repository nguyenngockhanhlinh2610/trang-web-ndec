import React from 'react';
import { ArrowRight } from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="trang-chu"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        backgroundColor: '#053C78',
        backgroundImage: `
          linear-gradient(90deg, rgba(3, 39, 92, 0.42) 0%, rgba(5, 60, 120, 0.14) 44%, rgba(5, 60, 120, 0) 75%),
          url('/ndec-hero-bg.jpg')
        `,
        backgroundSize: 'cover',
        backgroundPosition: 'center right',
        backgroundRepeat: 'no-repeat',
        paddingTop: '80px',
      }}
    >
      {/* Main Split Container */}
      <div
        className="container-editorial hero-grid"
        style={{
          position: 'relative',
          zIndex: 3,
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
          alignItems: 'center',
          gap: 'clamp(1.5rem, 3vw, 3rem)',
          paddingTop: '2rem',
          paddingBottom: '4rem',
        }}
      >
        {/* Left Side: Editorial Typography over the dark left negative space */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
          {/* Eyebrow flanked by horizontal lines: — CÂU LẠC BỘ — */}
          <div
            className="reveal-up"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.9rem',
              marginBottom: '0.85rem',
            }}
          >
            <span style={{ width: '34px', height: '1px', backgroundColor: 'rgba(228, 241, 240, 0.45)' }} />
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.95rem',
                fontWeight: 500,
                letterSpacing: '0.32em',
                color: '#E4F1F0',
                textTransform: 'uppercase',
              }}
            >
              CÂU LẠC BỘ
            </span>
            <span style={{ width: '58px', height: '1px', backgroundColor: 'rgba(228, 241, 240, 0.45)' }} />
          </div>

          {/* Main Headline: KINH TẾ SỐ */}
          <h1
            className="reveal-up reveal-delay-1"
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontStyle: 'italic',
              fontSize: 'clamp(3.1rem, 5.8vw, 5.1rem)',
              lineHeight: 0.98,
              letterSpacing: '0.01em',
              color: '#FFFFFF',
              marginBottom: '1rem',
              textShadow: '0 8px 28px rgba(0, 0, 0, 0.5)',
            }}
          >
            KINH TẾ{' '}
            <span
              style={{
                color: '#00BFEA',
                textShadow: '0 0 28px rgba(0, 191, 234, 0.65)',
              }}
            >
              SỐ
            </span>
          </h1>

          {/* Organization */}
          <p
            className="reveal-up reveal-delay-2"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(0.76rem, 1.05vw, 0.94rem)',
              fontWeight: 500,
              letterSpacing: '0.26em',
              color: '#E4F1F0',
              textTransform: 'uppercase',
              marginBottom: '2.2rem',
              opacity: 0.92,
            }}
          >
            TRƯỜNG ĐẠI HỌC NGUYỄN TẤT THÀNH
          </p>

          {/* Slogan with vertical cyan bar + curved swash */}
          <div
            className="reveal-up reveal-delay-3"
            style={{
              position: 'relative',
              paddingLeft: '1.15rem',
              borderLeft: '3px solid #00BFEA',
              marginBottom: '2.35rem',
            }}
          >
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontStyle: 'italic',
                fontSize: 'clamp(1.25rem, 1.9vw, 1.65rem)',
                fontWeight: 500,
                lineHeight: 1.38,
                color: '#FFFFFF',
              }}
            >
              Kết nối tri thức
              <br />
              <span
                style={{
                  color: '#00BFEA',
                  fontWeight: 700,
                  textShadow: '0 0 18px rgba(0, 191, 234, 0.35)',
                }}
              >
                Kiến tạo giá trị số
              </span>
            </p>
            <svg
              width="240"
              height="14"
              viewBox="0 0 240 14"
              fill="none"
              style={{ marginTop: '4px', display: 'block' }}
            >
              <path
                d="M2 10C65 2 150 2 236 11"
                stroke="#00BFEA"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeOpacity="0.65"
              />
            </svg>
          </div>

          {/* CTAs */}
          <div
            className="reveal-up reveal-delay-4"
            style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}
          >
            <a
              href="#hoat-dong"
              className="hero-pill-cta"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.9rem',
                padding: '0.68rem 0.78rem 0.68rem 1.75rem',
                borderRadius: '999px',
                background: 'linear-gradient(135deg, #053C78 0%, #186499 100%)',
                border: '1.5px solid #00BFEA',
                boxShadow: '0 0 26px rgba(0, 191, 234, 0.42), inset 0 0 16px rgba(0, 191, 234, 0.25)',
                color: '#FFFFFF',
                fontFamily: 'var(--font-sans)',
                fontWeight: 600,
                fontSize: '0.98rem',
                letterSpacing: '0.02em',
                textDecoration: 'none',
                transition: 'transform 0.25s ease, box-shadow 0.25s ease',
              }}
            >
              Khám phá ngay
              <span
                style={{
                  width: '30px',
                  height: '30px',
                  borderRadius: '50%',
                  border: '1px solid rgba(228, 241, 240, 0.65)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'rgba(0, 191, 234, 0.16)',
                }}
              >
                <ArrowRight size={15} color="#FFFFFF" />
              </span>
            </a>

            <a
              href="#gioi-thieu"
              className="hero-secondary-link"
              style={{
                color: '#E4F1F0',
                fontSize: '0.86rem',
                fontWeight: 500,
                letterSpacing: '0.06em',
                textDecoration: 'none',
                padding: '0.68rem 1.2rem',
                borderRadius: '999px',
                border: '1px solid rgba(92, 171, 198, 0.35)',
                backgroundColor: 'rgba(3, 39, 92, 0.48)',
              }}
            >
              Tìm hiểu về chúng tôi
            </a>
          </div>
        </div>

        {/* Right Side: Preserved open for the 3D globe & glass bars in the background */}
        <div aria-hidden="true" style={{ minHeight: '420px' }} />
      </div>

      <style>{`
        .hero-pill-cta:hover {
          transform: translateY(-2px);
          box-shadow: 0 0 34px rgba(0, 191, 234, 0.65), inset 0 0 20px rgba(0, 191, 234, 0.35) !important;
        }
        .hero-secondary-link:hover {
          border-color: #00BFEA !important;
          color: #FFFFFF !important;
        }
        @media (max-width: 960px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            padding-top: 2rem !important;
          }
        }
      `}</style>
    </section>
  );
};
