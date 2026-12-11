import React from 'react';
import { ArrowUpRight, Mail, MapPin, Globe } from 'lucide-react';
import { NdecLogo } from './NdecLogo';

export const ContactFooter: React.FC<{ onOpenJoinModal: () => void }> = ({ onOpenJoinModal }) => {
  return (
    <footer
      id="lien-he"
      style={{
        backgroundColor: '#03275C',
        borderTop: '1px solid rgba(92, 171, 198, 0.16)',
        paddingTop: 'clamp(4.5rem, 8vw, 6.5rem)',
        paddingBottom: '2.5rem',
      }}
    >
      <div className="container-editorial">
        {/* Editorial CTA Banner */}
        <div
          style={{
            padding: 'clamp(2.25rem, 4.5vw, 3.75rem)',
            borderRadius: '22px',
            background:
              'linear-gradient(135deg, rgba(5, 60, 120, 0.92) 0%, rgba(24, 100, 153, 0.55) 100%)',
            border: '1px solid rgba(0, 191, 234, 0.3)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '2rem',
            marginBottom: '4.5rem',
          }}
        >
          <div style={{ maxWidth: '600px' }}>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.76rem',
                letterSpacing: '0.2em',
                color: '#00BFEA',
                display: 'block',
                marginBottom: '0.75rem',
              }}
            >
              04 // THAM GIA CÙNG NDEC
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.75rem, 3.4vw, 2.65rem)',
                fontWeight: 700,
                lineHeight: 1.15,
                color: '#FFFFFF',
                marginBottom: '0.75rem',
              }}
            >
              Sẵn sàng kết nối tri thức &amp; kiến tạo giá trị số?
            </h2>
            <p style={{ color: '#E4F1F0', opacity: 0.85, fontSize: '0.98rem' }}>
              Đăng ký trở thành thành viên thế hệ tiếp theo của Câu lạc bộ Kinh tế số — Đại học Nguyễn Tất Thành.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenJoinModal}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              padding: '1rem 2rem',
              borderRadius: '999px',
              backgroundColor: '#00BFEA',
              color: '#021B42',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '0.92rem',
              letterSpacing: '0.05em',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            THAM GIA CLB NGAY
            <ArrowUpRight size={18} strokeWidth={2.4} />
          </button>
        </div>

        {/* Footer Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '2.5rem',
            paddingBottom: '3rem',
            borderBottom: '1px solid rgba(92, 171, 198, 0.14)',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <NdecLogo />
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.65 }}>
              Câu lạc bộ Kinh tế số (NDEC) — Trường Đại học Nguyễn Tất Thành.
              <br />
              Kết nối tri thức • Kiến tạo giá trị số.
            </p>
          </div>

          <div>
            <h4
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                letterSpacing: '0.16em',
                color: '#00BFEA',
                marginBottom: '1rem',
              }}
            >
              ĐIỀU HƯỚNG
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {[
                { label: 'Trang chủ', href: '#trang-chu' },
                { label: 'Giới thiệu', href: '#gioi-thieu' },
                { label: 'Hoạt động', href: '#hoat-dong' },
                { label: 'Thành viên', href: '#thanh-vien' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    style={{
                      color: '#E4F1F0',
                      textDecoration: 'none',
                      fontSize: '0.92rem',
                      opacity: 0.85,
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                letterSpacing: '0.16em',
                color: '#00BFEA',
                marginBottom: '1rem',
              }}
            >
              LIÊN HỆ
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem', color: '#E4F1F0' }}>
              <span style={{ display: 'inline-flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                <MapPin size={16} color="#00BFEA" style={{ flexShrink: 0, marginTop: '3px' }} />
                300A Nguyễn Tất Thành, Phường 13, Quận 4, TP. Hồ Chí Minh
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem' }}>
                <Mail size={16} color="#00BFEA" style={{ flexShrink: 0 }} />
                ndec.club@nttu.edu.vn
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem' }}>
                <Globe size={16} color="#00BFEA" style={{ flexShrink: 0 }} />
                ntt.edu.vn • NDEC Official
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div
          style={{
            paddingTop: '1.75rem',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            fontSize: '0.82rem',
            color: 'rgba(228, 241, 240, 0.58)',
          }}
        >
          <span>© {new Date().getFullYear()} NDEC – Câu lạc bộ Kinh tế số, Đại học Nguyễn Tất Thành.</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#5CABC6' }}>
            DIGITAL ECONOMICS CLUB • NTTU
          </span>
        </div>
      </div>
    </footer>
  );
};
