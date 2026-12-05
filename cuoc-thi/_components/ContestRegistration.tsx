"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Trophy, X } from "lucide-react";
import { Button } from "@/components/shared";
import type { ContestStatus } from "@/content/contests";

interface ContestRegistrationProps {
  contestTitle: string;
  deadline: string;
  teamSize: string;
  status: ContestStatus;
}

export function ContestRegistration({
  contestTitle,
  deadline,
  teamSize,
  status,
}: ContestRegistrationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [teamName, setTeamName] = useState("");
  const [leaderName, setLeaderName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [school, setSchool] = useState("");
  const [memberCount, setMemberCount] = useState("3");
  const [note, setNote] = useState("");

  if (status === "ended") {
    return (
      <div className="space-y-2">
        <Button disabled className="w-full" size="lg">
          <Trophy className="h-5 w-5" />
          Đã đóng cổng đăng ký
        </Button>
        <p className="text-center text-xs text-muted">
          Cuộc thi đã kết thúc. Hẹn gặp bạn ở mùa giải tiếp theo của CLB NDEC!
        </p>
      </div>
    );
  }

  const isUpcoming = status === "upcoming";

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  function handleClose() {
    setIsOpen(false);
    if (submitted) {
      setSubmitted(false);
      setTeamName("");
      setLeaderName("");
      setEmail("");
      setPhone("");
      setSchool("");
      setMemberCount("3");
      setNote("");
    }
  }

  return (
    <>
      <Button
        onClick={() => setIsOpen(true)}
        size="lg"
        variant="primary"
        className="w-full"
      >
        <Trophy className="h-5 w-5" />
        Đăng ký dự thi
      </Button>

      {isUpcoming && (
        <p className="mt-2 text-center text-xs text-muted">
          Đăng ký giữ suất sớm để nhận bộ đề ngay khi mở cổng.
        </p>
      )}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contest-register-modal-title"
        >
          <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-primary-border bg-surface p-6 shadow-xl sm:p-8">
            <button
              type="button"
              onClick={handleClose}
              aria-label="Đóng biểu mẫu đăng ký dự thi"
              className="absolute top-4 right-4 rounded-lg p-1.5 text-muted transition-colors hover:bg-primary-light hover:text-primary"
            >
              <X className="h-5 w-5" />
            </button>

            {submitted ? (
              <div className="py-4 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-primary-border bg-primary-light text-primary">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3
                  id="contest-register-modal-title"
                  className="mt-4 text-xl font-bold text-ink"
                >
                  Đăng ký dự thi thành công!
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Ban Tổ chức đã tiếp nhận thông tin đội{" "}
                  <span className="font-semibold text-ink">{teamName}</span>{" "}
                  (đội trưởng{" "}
                  <span className="font-semibold text-ink">{leaderName}</span>)
                  tham gia{" "}
                  <span className="font-semibold text-primary">
                    {contestTitle}
                  </span>
                  . Bộ đề và hướng dẫn chi tiết sẽ được gửi về email{" "}
                  <span className="font-medium text-ink">{email}</span> trước
                  hạn {deadline}.
                </p>
                <div className="mt-6">
                  <Button onClick={handleClose} className="w-full">
                    Hoàn tất
                  </Button>
                </div>
              </div>
            ) : (
              <div>
                <h3
                  id="contest-register-modal-title"
                  className="pr-8 text-xl font-bold text-ink"
                >
                  Đăng ký dự thi
                </h3>
                <p className="mt-1 text-sm text-muted">
                  {contestTitle} • {teamSize}
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="contest-team-name"
                      className="mb-1.5 block text-sm font-medium text-ink"
                    >
                      Tên đội thi <span className="text-primary">*</span>
                    </label>
                    <input
                      id="contest-team-name"
                      type="text"
                      required
                      value={teamName}
                      onChange={(e) => setTeamName(e.target.value)}
                      placeholder="Ví dụ: Digital Pioneers"
                      className="w-full rounded-xl border border-border bg-surface-muted px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-primary focus:bg-surface"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contest-leader"
                        className="mb-1.5 block text-sm font-medium text-ink"
                      >
                        Họ tên đội trưởng <span className="text-primary">*</span>
                      </label>
                      <input
                        id="contest-leader"
                        type="text"
                        required
                        value={leaderName}
                        onChange={(e) => setLeaderName(e.target.value)}
                        placeholder="Nguyễn Văn A"
                        className="w-full rounded-xl border border-border bg-surface-muted px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-primary focus:bg-surface"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contest-members"
                        className="mb-1.5 block text-sm font-medium text-ink"
                      >
                        Số thành viên <span className="text-primary">*</span>
                      </label>
                      <select
                        id="contest-members"
                        value={memberCount}
                        onChange={(e) => setMemberCount(e.target.value)}
                        className="w-full rounded-xl border border-border bg-surface-muted px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-primary focus:bg-surface"
                      >
                        <option value="2">2 thành viên</option>
                        <option value="3">3 thành viên</option>
                        <option value="4">4 thành viên</option>
                        <option value="5">5 thành viên</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contest-email"
                        className="mb-1.5 block text-sm font-medium text-ink"
                      >
                        Email đội trưởng <span className="text-primary">*</span>
                      </label>
                      <input
                        id="contest-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="doitruong@example.edu.vn"
                        className="w-full rounded-xl border border-border bg-surface-muted px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-primary focus:bg-surface"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contest-phone"
                        className="mb-1.5 block text-sm font-medium text-ink"
                      >
                        Số điện thoại <span className="text-primary">*</span>
                      </label>
                      <input
                        id="contest-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="09xx xxx xxx"
                        className="w-full rounded-xl border border-border bg-surface-muted px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-primary focus:bg-surface"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contest-school"
                      className="mb-1.5 block text-sm font-medium text-ink"
                    >
                      Trường / Khoa <span className="text-primary">*</span>
                    </label>
                    <input
                      id="contest-school"
                      type="text"
                      required
                      value={school}
                      onChange={(e) => setSchool(e.target.value)}
                      placeholder="Đại học Kinh tế Quốc dân – Khoa Kinh tế số"
                      className="w-full rounded-xl border border-border bg-surface-muted px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-primary focus:bg-surface"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contest-note"
                      className="mb-1.5 block text-sm font-medium text-ink"
                    >
                      Ghi chú / Nhu cầu hỗ trợ ghép đội (tuỳ chọn)
                    </label>
                    <textarea
                      id="contest-note"
                      rows={3}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Chia sẻ ngắn gọn về đội hoặc câu hỏi dành cho Ban Tổ chức..."
                      className="w-full rounded-xl border border-border bg-surface-muted px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-primary focus:bg-surface"
                    />
                  </div>

                  <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
                    <Button variant="outline" onClick={handleClose}>
                      Hủy
                    </Button>
                    <Button type="submit">Xác nhận đăng ký dự thi</Button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
