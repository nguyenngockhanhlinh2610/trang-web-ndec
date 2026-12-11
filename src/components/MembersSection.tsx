import React from 'react';
import { Code2, Megaphone, Sparkles, Handshake } from 'lucide-react';

const DEPARTMENTS = [
  {
    code: 'DEPT-01',
    icon: Code2,
    name: 'Ban Chuyên môn',
    role: 'Nghiên cứu & Học thuật số',
    description:
      'Xây dựng nội dung học thuật về kinh tế số, Fintech, phân tích dữ liệu và điều phối các buổi seminar chuyên đề.',
  },
  {
    code: 'DEPT-02',
    icon: Megaphone,
    name: 'Ban Truyền thông',
    role: 'Thương hiệu & Sáng tạo nội dung',
    description:
      'Quản lý hình ảnh nhận diện NDEC, sản xuất ấn phẩm thiết kế, video recap và lan tỏa giá trị đến sinh viên NTTU.',
  },
  {
    code: 'DEPT-03',
    icon: Sparkles,
    name: 'Ban Sự kiện',
    role: 'Tổ chức & Trải nghiệm',
    description:
      'Lên kịch bản, điều phối vận hành cho Talkshow, Workshop, cuộc thi học thuật và các hoạt động gắn kết nội bộ.',
  },
  {
    code: 'DEPT-04',
    icon: Handshake,
    name: 'Ban Đối ngoại',
    role: 'Doanh nghiệp & Cộng đồng',
    description:
      'Kết nối diễn giả, chuyên gia đầu ngành, nhà tài trợ và mở rộng mạng lưới đối tác doanh nghiệp công nghệ.',
  },
];

export const MembersSection: React.FC<{ onOpenJoinModal: () => void }> = ({ onOpenJoinModal }) => {
  return (
    <section
      id="thanh-vien"
      style={{
        backgroundColor: '#021B42',
        padding: 'clamp(4.5rem, 8vw, 7.5rem) 0',
        borderTop: '1px solid rgba(92, 171, 198, 0.14)',
      }}
    >
      <div className="container-editorial">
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
              03 // CƠ CẤU & THÀNH VIÊN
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
              Bốn mảnh ghép
              <br />
              <span style={{ color: '#5CABC6' }}>vận hành NDEC</span>
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1.1rem' }}>
            <p
              style={{
                color: 'var(--text-muted)',
                fontSize: '0.98rem',
                lineHeight: 1.7,
              }}
            >
              Mỗi thành viên NDEC đều được rèn luyện trong môi trường chuyên nghiệp, đề cao tính chủ động,
              tinh thần đồng đội và tư duy giải quyết vấn đề thực tế.
            </p>
            <button
              type="button"
              onClick={onOpenJoinModal}
              style={{
                padding: '0.72rem 1.45rem',
                borderRadius: '999px',
                backgroundColor: 'transparent',
                border: '1px solid #00BFEA',
                color: '#00BFEA',
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                fontSize: '0.86rem',
                letterSpacing: '0.04em',
                cursor: 'pointer',
              }}
            >
              Ứng tuyển thành viên mới →
            </button>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {DEPARTMENTS.map((dept) => {
            const Icon = dept.icon;
            return (
              <article
                key={dept.code}
                className="dept-card"
                style={{
                  padding: '2rem 1.75rem',
                  borderRadius: '16px',
                  backgroundColor: 'rgba(3, 39, 92, 0.58)',
                  border: '1px solid rgba(92, 171, 198, 0.18)',
                  transition: 'border-color 0.25s ease, background-color 0.25s ease',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '1.5rem',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.74rem',
                      letterSpacing: '0.14em',
                      color: '#5CABC6',
                    }}
                  >
                    {dept.code}
                  </span>
                  <Icon size={20} color="#00BFEA" />
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.25rem',
                    fontWeight: 600,
                    color: '#FFFFFF',
                    marginBottom: '0.35rem',
                  }}
                >
                  {dept.name}
                </h3>

                <p
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.76rem',
                    color: '#00BFEA',
                    marginBottom: '1rem',
                  }}
                >
                  {dept.role}
                </p>

                <p
                  style={{
                    color: 'var(--text-muted)',
                    fontSize: '0.92rem',
                    lineHeight: 1.65,
                  }}
                >
                  {dept.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>

      <style>{`
        .dept-card:hover {
          border-color: rgba(0, 191, 234, 0.5) !important;
          background-color: rgba(5, 60, 120, 0.52) !important;
        }
      `}</style>
    </section>
  );
};
