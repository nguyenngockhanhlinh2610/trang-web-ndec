import React, { useState } from 'react';
import { ArrowUpRight, Calendar, MapPin } from 'lucide-react';

type Category = 'Tất cả' | 'Học thuật' | 'Cuộc thi' | 'Doanh nghiệp' | 'Dự án';

interface Activity {
  id: string;
  category: Exclude<Category, 'Tất cả'>;
  title: string;
  date: string;
  location: string;
  summary: string;
  tags: string[];
}

const ACTIVITIES: Activity[] = [
  {
    id: 'act-1',
    category: 'Học thuật',
    title: 'Talkshow: Kinh tế số & Tương lai Fintech tại Việt Nam',
    date: 'Tháng 10 • Hằng năm',
    location: 'Hội trường A — ĐH Nguyễn Tất Thành',
    summary:
      'Đối thoại trực tiếp cùng các chuyên gia tài chính số, phân tích xu hướng thanh toán không tiền mặt, AI trong ngân hàng và cơ hội nghề nghiệp cho sinh viên.',
    tags: ['Fintech', 'Digital Banking', 'Career'],
  },
  {
    id: 'act-2',
    category: 'Cuộc thi',
    title: 'NDEC Digital Innovation Challenge',
    date: 'Tháng 12 • Thường niên',
    location: 'Cơ sở An Phú Đông, TP.HCM',
    summary:
      'Sân chơi học thuật quy mô toàn trường nhằm tìm kiếm các giải pháp chuyển đổi số, thương mại điện tử và mô hình kinh doanh bền vững từ sinh viên.',
    tags: ['Startup', 'Pitching', 'Giải thưởng'],
  },
  {
    id: 'act-3',
    category: 'Doanh nghiệp',
    title: 'Tech & Enterprise Tour: Trải nghiệm hệ sinh thái số',
    date: 'Hàng quý',
    location: 'Các tập đoàn Công nghệ & E-Commerce TP.HCM',
    summary:
      'Tham quan thực tế quy trình vận hành dữ liệu, logistics thông minh và văn hóa làm việc tại các doanh nghiệp công nghệ hàng đầu.',
    tags: ['Company Visit', 'Networking', 'Thực chiến'],
  },
  {
    id: 'act-4',
    category: 'Dự án',
    title: 'Workshop: Data Analytics & Power BI cho Kinh tế số',
    date: 'Định kỳ hàng tháng',
    location: 'Phòng Lab Công nghệ — NTTU',
    summary:
      'Chuỗi thực hành chuyên sâu giúp thành viên làm chủ kỹ năng xử lý dữ liệu kinh doanh, trực quan hóa báo cáo và ra quyết định dựa trên dữ liệu.',
    tags: ['Data', 'Power BI', 'Hands-on'],
  },
];

const CATEGORIES: Category[] = ['Tất cả', 'Học thuật', 'Cuộc thi', 'Doanh nghiệp', 'Dự án'];

export const ActivitiesSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('Tất cả');

  const filtered =
    activeCategory === 'Tất cả'
      ? ACTIVITIES
      : ACTIVITIES.filter((item) => item.category === activeCategory);

  return (
    <section
      id="hoat-dong"
      style={{
        backgroundColor: '#03275C',
        padding: 'clamp(4.5rem, 8vw, 7.5rem) 0',
        borderTop: '1px solid rgba(92, 171, 198, 0.14)',
      }}
    >
      <div className="container-editorial">
        {/* Header + Filter */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '2rem',
            marginBottom: '3rem',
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
              02 // HOẠT ĐỘNG NỔI BẬT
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
              Hệ sinh thái trải nghiệm
              <br />
              <span style={{ color: '#5CABC6' }}>học thuật & thực tiễn</span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Lọc hoạt động theo danh mục"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.55rem',
            }}
          >
            {CATEGORIES.map((cat) => {
              const isActive = cat === activeCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    padding: '0.55rem 1.1rem',
                    borderRadius: '999px',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    fontFamily: 'var(--font-sans)',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    border: isActive
                      ? '1px solid #00BFEA'
                      : '1px solid rgba(92, 171, 198, 0.24)',
                    backgroundColor: isActive ? '#00BFEA' : 'rgba(5, 60, 120, 0.35)',
                    color: isActive ? '#021B42' : '#E4F1F0',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {filtered.map((activity, idx) => (
            <article
              key={activity.id}
              className="activity-card"
              style={{
                padding: '2rem',
                borderRadius: '18px',
                backgroundColor: '#053C78',
                backgroundImage:
                  'linear-gradient(160deg, rgba(24, 100, 153, 0.26) 0%, rgba(3, 39, 92, 0.85) 100%)',
                border: '1px solid rgba(92, 171, 198, 0.2)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1.5rem',
                transition: 'border-color 0.25s ease, transform 0.25s ease',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '1.25rem',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: '#00BFEA',
                      padding: '0.32rem 0.75rem',
                      borderRadius: '999px',
                      backgroundColor: 'rgba(0, 191, 234, 0.12)',
                      border: '1px solid rgba(0, 191, 234, 0.3)',
                    }}
                  >
                    {activity.category}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.8rem',
                      color: 'rgba(228, 241, 240, 0.45)',
                    }}
                  >
                    0{idx + 1}
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.32rem',
                    fontWeight: 600,
                    lineHeight: 1.32,
                    color: '#FFFFFF',
                    marginBottom: '0.85rem',
                  }}
                >
                  {activity.title}
                </h3>

                <p
                  style={{
                    color: 'var(--text-muted)',
                    fontSize: '0.94rem',
                    lineHeight: 1.68,
                  }}
                >
                  {activity.summary}
                </p>
              </div>

              <div>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.45rem',
                    marginBottom: '1.25rem',
                    paddingTop: '1rem',
                    borderTop: '1px solid rgba(92, 171, 198, 0.15)',
                    fontSize: '0.84rem',
                    color: '#E4F1F0',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Calendar size={14} color="#00BFEA" />
                    {activity.date}
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                    <MapPin size={14} color="#00BFEA" />
                    {activity.location}
                  </span>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                    flexWrap: 'nowrap',
                  }}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {activity.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.7rem',
                          color: '#5CABC6',
                          backgroundColor: 'rgba(3, 39, 92, 0.7)',
                          padding: '0.24rem 0.6rem',
                          borderRadius: '6px',
                        }}
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <ArrowUpRight size={18} color="#00BFEA" style={{ flexShrink: 0 }} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .activity-card:hover {
          border-color: rgba(0, 191, 234, 0.55) !important;
          transform: translateY(-3px);
        }
      `}</style>
    </section>
  );
};
