import React from 'react';
import { Cpu, Globe2, Lightbulb, Network } from 'lucide-react';

const PILLARS = [
  {
    index: '01',
    icon: Globe2,
    title: 'Kinh tế số & Fintech',
    description:
      'Nghiên cứu mô hình kinh doanh nền tảng, thanh toán số, tài chính công nghệ và xu hướng chuyển đổi kinh tế toàn cầu.',
  },
  {
    index: '02',
    icon: Cpu,
    title: 'Dữ liệu & Công nghệ',
    description:
      'Ứng dụng phân tích dữ liệu, AI và công cụ số vào giải quyết bài toán quản trị, thương mại điện tử và vận hành.',
  },
  {
    index: '03',
    icon: Lightbulb,
    title: 'Đổi mới Sáng tạo',
    description:
      'Ươm mầm ý tưởng khởi nghiệp công nghệ, tổ chức hackathon, cuộc thi học thuật và dự án thực chiến cho sinh viên.',
  },
  {
    index: '04',
    icon: Network,
    title: 'Kết nối Doanh nghiệp',
    description:
      'Cầu nối trực tiếp giữa sinh viên Đại học Nguyễn Tất Thành với chuyên gia, doanh nghiệp công nghệ và hệ sinh thái đổi mới.',
  },
];

const METRICS = [
  { value: '200+', label: 'Thành viên năng động' },
  { value: '24+', label: 'Workshop & Talkshow' },
  { value: '15+', label: 'Đối tác Doanh nghiệp' },
  { value: '04', label: 'Ban Chuyên môn' },
];

export const AboutSection: React.FC = () => {
  return (
    <section
      id="gioi-thieu"
      style={{
        backgroundColor: '#021B42',
        padding: 'clamp(4.5rem, 8vw, 7.5rem) 0',
        position: 'relative',
      }}
    >
      <div className="container-editorial">
        {/* Section Header */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2.5rem',
            alignItems: 'end',
            marginBottom: '3.5rem',
          }}
        >
          <div>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                letterSpacing: '0.2em',
                color: '#00BFEA',
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: '0.85rem',
              }}
            >
              01 // VỀ CHÚNG TÔI
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 3.8vw, 3rem)',
                fontWeight: 700,
                lineHeight: 1.12,
                color: '#FFFFFF',
              }}
            >
              Kiến tạo thế hệ sinh viên
              <br />
              <span style={{ color: '#5CABC6' }}>làm chủ kinh tế số</span>
            </h2>
          </div>

          <p
            style={{
              color: 'var(--text-muted)',
              fontSize: '1.02rem',
              lineHeight: 1.75,
              maxWidth: '540px',
            }}
          >
            <strong style={{ color: '#FFFFFF', fontWeight: 600 }}>NDEC – Câu lạc bộ Kinh tế số</strong>{' '}
            trực thuộc Trường Đại học Nguyễn Tất Thành là cộng đồng học thuật và thực hành tiên phong,
            nơi sinh viên rèn luyện tư duy kinh tế hiện đại, năng lực công nghệ và bản lĩnh hội nhập
            trong kỷ nguyên chuyển đổi số.
          </p>
        </div>

        <div className="editorial-rule" style={{ marginBottom: '3.5rem' }} />

        {/* 4 Core Pillars */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.5rem',
            marginBottom: '4rem',
          }}
        >
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article
                key={pillar.index}
                className="pillar-card"
                style={{
                  padding: '2rem 1.75rem',
                  backgroundColor: 'rgba(3, 39, 92, 0.65)',
                  border: '1px solid rgba(92, 171, 198, 0.18)',
                  borderRadius: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.1rem',
                  transition: 'border-color 0.25s ease, transform 0.25s ease, background-color 0.25s ease',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '12px',
                      backgroundColor: 'rgba(24, 100, 153, 0.35)',
                      border: '1px solid rgba(0, 191, 234, 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#00BFEA',
                    }}
                  >
                    <Icon size={21} strokeWidth={1.8} />
                  </div>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.82rem',
                      color: 'rgba(92, 171, 198, 0.65)',
                    }}
                  >
                    {pillar.index}
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.22rem',
                    fontWeight: 600,
                    color: '#FFFFFF',
                  }}
                >
                  {pillar.title}
                </h3>

                <p
                  style={{
                    color: 'var(--text-muted)',
                    fontSize: '0.94rem',
                    lineHeight: 1.68,
                  }}
                >
                  {pillar.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Metrics Bar */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '1.5rem',
            padding: '2.25rem 2rem',
            borderRadius: '18px',
            background: 'linear-gradient(135deg, rgba(5, 60, 120, 0.55) 0%, rgba(24, 100, 153, 0.25) 100%)',
            border: '1px solid rgba(92, 171, 198, 0.22)',
          }}
        >
          {METRICS.map((metric) => (
            <div key={metric.label} style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2rem, 3.2vw, 2.65rem)',
                  fontWeight: 700,
                  color: '#00BFEA',
                  lineHeight: 1.05,
                }}
              >
                {metric.value}
              </span>
              <span
                style={{
                  fontSize: '0.9rem',
                  color: '#E4F1F0',
                  opacity: 0.85,
                }}
              >
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .pillar-card:hover {
          border-color: rgba(0, 191, 234, 0.55) !important;
          background-color: rgba(5, 60, 120, 0.65) !important;
          transform: translateY(-3px);
        }
      `}</style>
    </section>
  );
};
