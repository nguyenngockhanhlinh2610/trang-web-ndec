"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Ticket, X } from "lucide-react";
import { Button } from "@/components/shared";
import type { EventStatus } from "@/content/events";

interface EventRegistrationProps {
  eventTitle: string;
  eventDate: string;
  status: EventStatus;
}

export function EventRegistration({
  eventTitle,
  eventDate,
  status,
}: EventRegistrationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");

  if (status === "ended") {
    return (
      <div className="space-y-2">
        <Button disabled className="w-full" size="lg">
          <Ticket className="h-5 w-5" />
          Đã kết thúc đăng ký
        </Button>
        <p className="text-center text-xs text-muted">
          Sự kiện đã diễn ra. Hẹn gặp bạn ở các chương trình tiếp theo của NDEC!
        </p>
      </div>
    );
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  function handleClose() {
    setIsOpen(false);
    if (submitted) {
      setSubmitted(false);
      setFullName("");
      setEmail("");
      setPhone("");
      setNote("");
    }
  }

  return (
    <>
      <Button
        onClick={() => setIsOpen(true)}
        size="lg"
        className="w-full"
      >
        <Ticket className="h-5 w-5" />
        Đăng ký tham gia
      </Button>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="register-modal-title"
        >
          <div className="relative w-full max-w-lg rounded-2xl border border-border bg-surface p-6 shadow-xl sm:p-8">
            <button
              type="button"
              onClick={handleClose}
              aria-label="Đóng biểu mẫu đăng ký"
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
                  id="register-modal-title"
                  className="mt-4 text-xl font-bold text-ink"
                >
                  Đăng ký thành công!
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Cảm ơn <span className="font-semibold text-ink">{fullName}</span>{" "}
                  đã đăng ký tham gia{" "}
                  <span className="font-semibold text-primary">{eventTitle}</span>.
                  Thông tin xác nhận và vé check-in sẽ được gửi qua email{" "}
                  <span className="font-medium text-ink">{email}</span> trước ngày{" "}
                  {eventDate}.
                </p>
                <div className="mt-6">
                  <Button onClick={handleClose} className="w-full">
                    Đóng
                  </Button>
                </div>
              </div>
            ) : (
              <div>
                <h3
                  id="register-modal-title"
                  className="pr-8 text-xl font-bold text-ink"
                >
                  Đăng ký tham gia sự kiện
                </h3>
                <p className="mt-1 text-sm text-muted">{eventTitle}</p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="reg-fullname"
                      className="mb-1.5 block text-sm font-medium text-ink"
                    >
                      Họ và tên <span className="text-primary">*</span>
                    </label>
                    <input
                      id="reg-fullname"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Nguyễn Văn A"
                      className="w-full rounded-xl border border-border bg-surface-muted px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-primary focus:bg-surface"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="reg-email"
                      className="mb-1.5 block text-sm font-medium text-ink"
                    >
                      Email <span className="text-primary">*</span>
                    </label>
                    <input
                      id="reg-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="sinhvien@example.edu.vn"
                      className="w-full rounded-xl border border-border bg-surface-muted px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-primary focus:bg-surface"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="reg-phone"
                      className="mb-1.5 block text-sm font-medium text-ink"
                    >
                      Số điện thoại <span className="text-primary">*</span>
                    </label>
                    <input
                      id="reg-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="09xx xxx xxx"
                      className="w-full rounded-xl border border-border bg-surface-muted px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-primary focus:bg-surface"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="reg-note"
                      className="mb-1.5 block text-sm font-medium text-ink"
                    >
                      Câu hỏi cho diễn giả (tuỳ chọn)
                    </label>
                    <textarea
                      id="reg-note"
                      rows={3}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Bạn muốn tìm hiểu thêm điều gì tại sự kiện?"
                      className="w-full rounded-xl border border-border bg-surface-muted px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-primary focus:bg-surface"
                    />
                  </div>

                  <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
                    <Button variant="outline" onClick={handleClose}>
                      Hủy
                    </Button>
                    <Button type="submit">Xác nhận đăng ký</Button>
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
