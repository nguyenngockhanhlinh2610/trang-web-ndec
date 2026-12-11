import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { NdecLogo } from './NdecLogo';

interface NavbarProps {
  onOpenJoinModal: () => void;
}

const NAV_ITEMS = [
  { label: 'Trang chủ', href: '#trang-chu' },
  { label: 'Giới thiệu', href: '#gioi-thieu' },
  { label: 'Hoạt động', href: '#hoat-dong' },
  { label: 'Thành viên', href: '#thanh-vien' },
  { label: 'Liên hệ', href: '#lien-he' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenJoinModal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('#trang-chu');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: 'background-color 0.35s ease, border-color 0.35s ease, backdrop-filter 0.35s ease',
        backgroundColor: scrolled ? 'rgba(2, 22, 56, 0.88)' : 'rgba(2, 22, 56, 0.25)',
        backdropFilter: scrolled ? 'blur(14px)' : 'blur(6px)',
        borderBottom: scrolled
          ? '1px solid rgba(0, 191, 234, 0.22)'
          : '1px solid rgba(92, 171, 198, 0.1)',
      }}
    >
      <div
        className="container-editorial"
        style={{
          height: '80px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.5rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.75rem' }}>
          <a href="#trang-chu" style={{ textDecoration: 'none' }} aria-label="NDEC Trang chủ">
            <NdecLogo />
          </a>

          <div
            className="desktop-nav"
            style={{
              width: '1px',
              height: '28px',
              backgroundColor: 'rgba(228, 241, 240, 0.22)',
            }}
          />
        </div>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'clamp(1.4rem, 2.8vw, 2.75rem)',
          }}
          className="desktop-nav"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveHref(item.href)}
                className="nav-link-editorial"
                style={{
                  color: isActive ? '#FFFFFF' : 'rgba(228, 241, 240, 0.82)',
                  textDecoration: 'none',
                  fontSize: '0.93rem',
                  fontWeight: isActive ? 600 : 500,
                  letterSpacing: '0.02em',
                  transition: 'color 0.2s ease',
                  position: 'relative',
                  padding: '0.5rem 0.25rem',
                }}
              >
                {item.label}
                {isActive && (
                  <span
                    style={{
                      position: 'absolute',
                      left: 0,
                      right: 0,
                      bottom: '-2px',
                      height: '3px',
                      borderRadius: '999px',
                      backgroundColor: '#00BFEA',
                      boxShadow: '0 0 12px #00BFEA, 0 0 24px rgba(0, 191, 234, 0.65)',
                    }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button
            type="button"
            onClick={onOpenJoinModal}
            className="desktop-cta-btn"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              padding: '0.62rem 1.35rem',
              borderRadius: '999px',
              background: 'linear-gradient(135deg, rgba(5, 60, 120, 0.85) 0%, rgba(3, 39, 92, 0.95) 100%)',
              color: '#FFFFFF',
              fontFamily: 'var(--font-sans)',
              fontWeight: 600,
              fontSize: '0.9rem',
              letterSpacing: '0.02em',
              border: '1.5px solid #00BFEA',
              boxShadow: '0 0 18px rgba(0, 191, 234, 0.35), inset 0 0 12px rgba(0, 191, 234, 0.18)',
              cursor: 'pointer',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease',
            }}
          >
            Tham gia CLB
            <ArrowRight size={16} strokeWidth={2.2} color="#E4F1F0" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="mobile-menu-btn"
            aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
            style={{
              display: 'none',
              background: 'rgba(24, 100, 153, 0.3)',
              border: '1px solid rgba(92, 171, 198, 0.35)',
              color: '#FFFFFF',
              borderRadius: '10px',
              padding: '0.5rem',
              cursor: 'pointer',
            }}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          style={{
            backgroundColor: '#021B42',
            borderTop: '1px solid rgba(92, 171, 198, 0.18)',
            padding: '1.5rem clamp(1.25rem, 4vw, 3.5rem) 2rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.1rem',
          }}
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => {
                setActiveHref(item.href);
                setMobileOpen(false);
              }}
              style={{
                color: '#E4F1F0',
                textDecoration: 'none',
                fontSize: '1.05rem',
                fontWeight: 500,
                padding: '0.4rem 0',
                borderBottom: '1px solid rgba(92, 171, 198, 0.1)',
              }}
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenJoinModal();
            }}
            style={{
              marginTop: '0.5rem',
              padding: '0.85rem 1.4rem',
              borderRadius: '999px',
              background: 'linear-gradient(135deg, #053C78, #00BFEA)',
              color: '#FFFFFF',
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              fontSize: '0.95rem',
              border: '1px solid #00BFEA',
              cursor: 'pointer',
            }}
          >
            Tham gia CLB →
          </button>
        </div>
      )}

      <style>{`
        .nav-link-editorial:hover {
          color: #00BFEA !important;
        }
        .desktop-cta-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 0 26px rgba(0, 191, 234, 0.58), inset 0 0 16px rgba(0, 191, 234, 0.28) !important;
        }
        @media (max-width: 960px) {
          .desktop-nav, .desktop-cta-btn {
            display: none !important;
          }
          .mobile-menu-btn {
            display: inline-flex !important;
          }
        }
      `}</style>
    </header>
  );
};
