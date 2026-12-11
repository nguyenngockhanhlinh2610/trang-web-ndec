import React, { useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';

interface JoinModalProps {
  open: boolean;
  onClose: () => void;
}

export const JoinModal: React.FC<JoinModalProps> = ({ open, onClose }) => {
  const [fullName, setFullName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('Ban Chuyên môn');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !studentId.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setFullName('');
    setStudentId('');
    setEmail('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="join-modal-title"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        backgroundColor: 'rgba(2, 27, 66, 0.78)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.25rem',
      }}
      onClick={handleResetAndClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '500px',
          backgroundColor: '#03275C',
          border: '1px solid rgba(0, 191, 234, 0.35)',
          borderRadius: '20px',
          padding: '2.25rem',
          position: 'relative',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.5)',
        }}
      >
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Đóng biểu mẫu"
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            background: 'rgba(24, 100, 153, 0.25)',
            border: '1px solid rgba(92, 171, 198, 0.25)',
            color: '#E4F1F0',
            borderRadius: '8px',
            padding: '0.4rem',
            cursor: 'pointer',
          }}
        >
          <X size={18} />
        </button>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '1.25rem 0' }}>
            <CheckCircle2 size={48} color="#00BFEA" style={{ margin: '0 auto 1rem' }} />
            <h3
              id="join-modal-title"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.5rem',
                fontWeight: 700,
                color: '#FFFFFF',
                marginBottom: '0.65rem',
              }}
            >
              Đăng ký thành công!
            </h3>
            <p style={{ color: '#E4F1F0', opacity: 0.85, fontSize: '0.95rem', marginBottom: '1.75rem' }}>
              Cảm ơn <strong style={{ color: '#00BFEA' }}>{fullName}</strong> ({studentId}) đã đăng ký
              gia nhập <strong>{department}</strong> của NDEC. Ban Chủ nhiệm sẽ liên hệ qua email{' '}
              <span style={{ color: '#5CABC6' }}>{email}</span> trong thời gian sớm nhất.
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              style={{
                padding: '0.8rem 1.8rem',
                borderRadius: '999px',
                backgroundColor: '#00BFEA',
                color: '#021B42',
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                border: 'none',
                cursor: 'pointer',
              }}
            >
              Hoàn tất
            </button>
          </div>
        ) : (
          <>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                letterSpacing: '0.18em',
                color: '#00BFEA',
                display: 'block',
                marginBottom: '0.45rem',
              }}
            >
              NDEC MEMBERSHIP
            </span>
            <h3
              id="join-modal-title"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.65rem',
                fontWeight: 700,
                color: '#FFFFFF',
                marginBottom: '0.5rem',
              }}
            >
              Tham gia Câu lạc bộ Kinh tế số
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Dành cho sinh viên Trường Đại học Nguyễn Tất Thành yêu thích Kinh tế số &amp; Công nghệ.
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={labelStyle}>Họ và tên</label>
                <input
                  type="text"
                  required
                  placeholder="Nguyễn Văn A"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Mã số sinh viên (MSSV)</label>
                <input
                  type="text"
                  required
                  placeholder="2200001234"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Email sinh viên / cá nhân</label>
                <input
                  type="email"
                  required
                  placeholder="sinhvien@nttu.edu.vn"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Ban mong muốn tham gia</label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  style={inputStyle}
                >
                  <option value="Ban Chuyên môn">Ban Chuyên môn</option>
                  <option value="Ban Truyền thông">Ban Truyền thông</option>
                  <option value="Ban Sự kiện">Ban Sự kiện</option>
                  <option value="Ban Đối ngoại">Ban Đối ngoại</option>
                </select>
              </div>

              <button
                type="submit"
                style={{
                  marginTop: '0.5rem',
                  padding: '0.9rem 1.5rem',
                  borderRadius: '999px',
                  backgroundColor: '#00BFEA',
                  color: '#021B42',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '0.92rem',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                Gửi đơn đăng ký
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: '0.82rem',
  fontWeight: 500,
  color: '#E4F1F0',
  marginBottom: '0.35rem',
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '0.72rem 0.95rem',
  borderRadius: '10px',
  border: '1px solid rgba(92, 171, 198, 0.28)',
  backgroundColor: '#021B42',
  color: '#FFFFFF',
  fontFamily: 'var(--font-sans)',
  fontSize: '0.92rem',
  outline: 'none',
};
