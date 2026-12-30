"use client";

import {
  createContext,
  useContext,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  business,
  defaultInterest,
  packages,
  products,
  services,
} from "@/lib/content";

const BookingContext = createContext<{
  interest: string;
  setInterest: (value: string) => void;
} | null>(null);

function useBooking() {
  const value = useContext(BookingContext);
  if (!value) throw new Error("useBooking phải nằm trong BookingProvider");
  return value;
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [interest, setInterest] = useState(defaultInterest);
  return (
    <BookingContext value={{ interest, setInterest }}>
      {children}
    </BookingContext>
  );
}

/** Liên kết tới form và chọn sẵn mẫu / gói khách đang xem. */
export function BookLink({
  interest,
  className,
  children,
  onClick,
}: {
  interest: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  const { setInterest } = useBooking();
  return (
    <a
      href="#form-dat-lich"
      className={className}
      onClick={() => {
        setInterest(interest);
        onClick?.();
      }}
    >
      {children}
    </a>
  );
}

function formatDate(value: string) {
  return value ? value.split("-").reverse().join("/") : "Chưa chọn";
}

function localToday() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

const field =
  "mt-2 w-full border border-wine/25 bg-white px-3.5 py-3 text-base text-ink placeholder:text-ink/50 focus:border-wine focus:outline-2 focus:outline-wine sm:text-sm";
const label = "block text-xs font-semibold uppercase tracking-wider text-wine";

type Errors = Partial<Record<"name" | "phone" | "wedding" | "visit", string>>;

export function BookingForm() {
  const { interest, setInterest } = useBooking();
  const [errors, setErrors] = useState<Errors>({});
  const dialog = useRef<HTMLDialogElement>(null);
  const [message, setMessage] = useState("");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">(
    "idle",
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const name = get("name");
    const phone = get("phone").replace(/[\s.-]/g, "");
    const wedding = get("wedding");
    const visit = get("visit");
    const today = localToday();

    const next: Errors = {};
    if (!name) next.name = "Vui lòng nhập tên cô dâu / chú rể.";
    if (!/^(0|\+84)\d{9}$/.test(phone))
      next.phone = "Số điện thoại chưa đúng, ví dụ 0909 123 456.";
    if (wedding && wedding < today) next.wedding = "Ngày cưới đã qua.";
    if (visit && visit < today) next.visit = "Ngày ghé đã qua.";
    setErrors(next);

    const firstInvalid = Object.keys(next)[0];
    if (firstInvalid) {
      (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      return;
    }

    setCopyState("idle");
    setMessage(
      [
        `Chào ${business.name}, mình muốn đặt lịch hẹn:`,
        `- Tên: ${name}`,
        `- SĐT / Zalo: ${phone}`,
        `- Ngày cưới dự kiến: ${formatDate(wedding)}`,
        `- Ngày muốn ghé: ${formatDate(visit)}`,
        `- Quan tâm: ${interest}`,
        `- Ghi chú: ${get("note") || "Không có"}`,
      ].join("\n"),
    );
    dialog.current?.showModal();
  }

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  }

  const errorProps = (key: keyof Errors) => ({
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `${key}-error` : undefined,
  });
  const errorText = (key: keyof Errors) =>
    errors[key] && (
      <p id={`${key}-error`} className="mt-1.5 text-sm text-red-700">
        {errors[key]}
      </p>
    );

  return (
    <div
      id="form-dat-lich"
      className="bg-cream p-6 text-ink border border-gold sm:p-10"
    >
      <h3 className="font-serif text-3xl font-semibold text-wine-deep">
        Đặt lịch hẹn / Nhận báo giá
      </h3>

      <form onSubmit={handleSubmit} noValidate className="mt-3">
        <p className="text-sm leading-6 text-ink/75">
          Điền thông tin bên dưới, bạn sẽ có sẵn nội dung để gửi studio qua
          Zalo.
        </p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className={label}>
              Tên cô dâu / chú rể *
            </label>
            <input
              id="name"
              name="name"
              autoComplete="name"
              placeholder="VD: Ngọc Mai & Minh Quân"
              className={field}
              required
              {...errorProps("name")}
            />
            {errorText("name")}
          </div>
          <div>
            <label htmlFor="phone" className={label}>
              Số điện thoại / Zalo *
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="VD: 0909 xxx xxx"
              className={field}
              required
              {...errorProps("phone")}
            />
            {errorText("phone")}
          </div>
          <div>
            <label htmlFor="wedding" className={label}>
              Ngày cưới dự kiến
            </label>
            <input
              id="wedding"
              name="wedding"
              type="date"
              className={field}
              {...errorProps("wedding")}
            />
            {errorText("wedding")}
          </div>
          <div>
            <label htmlFor="visit" className={label}>
              Ngày muốn ghé thử đồ
            </label>
            <input
              id="visit"
              name="visit"
              type="date"
              className={field}
              {...errorProps("visit")}
            />
            {errorText("visit")}
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="interest" className={label}>
              Dịch vụ / mẫu quan tâm
            </label>
            <select
              id="interest"
              value={interest}
              onChange={(event) => setInterest(event.target.value)}
              className={field}
            >
              <option>{defaultInterest}</option>
              <optgroup label="Dịch vụ">
                {services.map((item) => (
                  <option key={item.title}>{item.title}</option>
                ))}
              </optgroup>
              <optgroup label="Gói cưới">
                {packages.map((item) => (
                  <option key={item.name}>{item.name}</option>
                ))}
              </optgroup>
              <optgroup label="Bộ sưu tập">
                {products.map((item) => (
                  <option key={item.name} value={`${item.name} (${item.note})`}>
                    {item.name} ({item.note})
                  </option>
                ))}
              </optgroup>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="note" className={label}>
              Ghi chú thêm
            </label>
            <textarea
              id="note"
              name="note"
              rows={3}
              placeholder="Chia sẻ thêm về số đo, phong cách váy hoặc nhu cầu chụp quay của hai bạn..."
              className={field}
            />
          </div>
        </div>
        <button type="submit" className="btn btn-wine mt-6 w-full">
          Tiếp tục đặt lịch
        </button>
      </form>

      <dialog
        ref={dialog}
        aria-labelledby="booking-dialog-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        className="m-auto w-[min(92vw,29rem)] border border-gold bg-cream text-ink backdrop:bg-[#1a0309]/75"
      >
        <div className="p-6 text-center sm:p-9">
          <h3
            id="booking-dialog-title"
            className="font-serif text-3xl font-semibold text-wine"
          >
            Còn một bước nữa
          </h3>
          <p className="mt-3 text-sm leading-6 text-muted">
            Sao chép nội dung dưới đây và gửi cho studio qua Zalo. Lịch hẹn được
            xác nhận khi studio trả lời bạn.
          </p>
          <pre className="mt-5 whitespace-pre-wrap border border-gold/35 bg-white p-4 text-left font-sans text-sm leading-6 wrap-anywhere">
            {message}
          </pre>
          <div className="mt-5 grid gap-3">
            <button
              type="button"
              onClick={copyMessage}
              className="btn btn-line"
            >
              {copyState === "copied" ? "Đã sao chép" : "1. Sao chép nội dung"}
            </button>
            <a
              href={business.zalo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-wine"
            >
              2. Mở Zalo để gửi
            </a>
          </div>
          <p role="status" className="text-sm text-red-700">
            {copyState === "failed" &&
              "Trình duyệt không cho sao chép tự động. Bạn hãy bôi đen nội dung để sao chép."}
          </p>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="mt-3 cursor-pointer py-2 text-sm text-wine underline underline-offset-4"
          >
            Sửa thông tin
          </button>
        </div>
      </dialog>
    </div>
  );
}
