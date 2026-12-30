import Image from "next/image";
import type { ReactNode } from "react";
import { BookingForm, BookingProvider, BookLink } from "@/components/booking";
import { Collection } from "@/components/collection";
import { FloralDefs, FloralSides } from "@/components/floral";
import { Reveal, ScrollEffects } from "@/components/motion";
import { Services } from "@/components/services";
import {
  business,
  defaultInterest,
  gallery,
  heroImages,
  marquee,
  navigation,
  packages,
  services,
} from "@/lib/content";

const container = "mx-auto w-full max-w-[1228px] px-6";

const mobileNav =
  "flex justify-between gap-4 overflow-x-auto border-t border-gold/20 px-6 lg:hidden";

function NavLinks({ label, className }: { label: string; className: string }) {
  return (
    <nav aria-label={label} className={className}>
      {navigation.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className="whitespace-nowrap py-3 text-sm transition-colors hover:text-gold-light lg:text-[13px] lg:uppercase lg:tracking-widest"
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}

function SectionHeading({
  kicker,
  title,
  children,
}: {
  kicker: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <Reveal className="mb-9 grid items-end gap-4 border-b border-wine/15 pb-5 md:grid-cols-[1fr_26rem] md:gap-10">
      <div>
        <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-wine">
          {kicker}
        </p>
        <h2 className="font-serif text-4xl font-semibold leading-tight text-wine-deep sm:text-[2.6rem]">
          {title}
        </h2>
      </div>
      <p className="text-[15px] leading-7 text-muted">{children}</p>
    </Reveal>
  );
}

export default function Home() {
  return (
    <BookingProvider>
      <div className="overflow-hidden bg-wine-deep py-2.5 text-gold-light">
        <div className="marquee-track flex w-max text-xs font-semibold uppercase tracking-widest">
          {[0, 1, 2, 3].map((copy) => (
            <ul key={copy} aria-hidden={copy > 0} className="flex shrink-0">
              {marquee.map((item) => (
                <li key={item} className="whitespace-nowrap">
                  <span className="px-7">{item}</span>
                  <span aria-hidden>✦</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <ScrollEffects />
      <FloralDefs />

      <div
        id="sticky-bar"
        className="sticky-bar fixed inset-x-0 top-0 z-30 border-b border-gold/30 bg-wine-deep/95 text-cream backdrop-blur-md"
      >
        <div
          className={`${container} flex h-16 items-center justify-between gap-5`}
        >
          <a href="#" className="font-semibold tracking-wider text-gold-light">
            MAI HƯƠNG
          </a>
          <NavLinks label="Menu khi cuộn" className="hidden gap-7 lg:flex" />
          <a href="#form-dat-lich" className="btn btn-gold min-h-11 px-4">
            Đặt lịch thử váy
          </a>
        </div>
        <NavLinks label="Menu khi cuộn trên di động" className={mobileNav} />
      </div>

      <main>
        <section
          id="hero"
          className="relative isolate flex flex-col overflow-hidden bg-wine-deep text-white lg:min-h-[min(88vh,780px)]"
        >
          <header className="relative z-10 border-b border-gold-light/20">
            <div
              className={`${container} flex items-center justify-between gap-6 py-4 md:py-5`}
            >
              <a href="#" className="leading-tight">
                <span className="block text-lg font-semibold tracking-wider">
                  MAI HƯƠNG
                </span>
                <span className="mt-0.5 block text-[11px] uppercase tracking-[0.18em] text-gold-light">
                  Bridal · Cần Thơ
                </span>
              </a>
              <NavLinks label="Menu chính" className="hidden gap-7 lg:flex" />
              <a
                href="#form-dat-lich"
                className="btn btn-gold min-h-11 px-4 sm:px-5"
              >
                Đặt lịch thử váy
              </a>
            </div>
            <NavLinks label="Menu di động" className={mobileNav} />
          </header>

          <div className="absolute inset-0 -z-10">
            <div
              id="hero-photo"
              className="absolute -inset-y-[6%] inset-x-0 scale-106 will-change-transform"
            >
              <Image
                src={heroImages.backdrop}
                alt=""
                fill
                loading="eager"
                sizes="100vw"
                className="object-cover object-[30%_30%] lg:object-[50%_30%]"
              />
            </div>
            <div className="absolute inset-0 bg-linear-to-b from-wine-deep/75 via-[#3e0a18]/50 to-wine-deep/90" />
            <div className="absolute inset-0 bg-linear-to-r from-wine-deep/75 via-wine/35 to-wine/25" />
          </div>

          <div
            className={`${container} my-auto grid items-center gap-14 py-12 md:grid-cols-[1.25fr_1fr] md:gap-10`}
          >
            <div className="flex flex-col items-start">
              <p className="rise flex items-center gap-3 text-[11px] uppercase tracking-[0.1em] text-gold-light before:h-px before:w-8 before:bg-gold sm:text-xs sm:tracking-[0.2em]">
                KDC Hàng Bàng · Ninh Kiều, Cần Thơ
              </p>
              <div className="rise mt-5">
                <h1
                  id="hero-title"
                  className="whitespace-nowrap font-serif text-[2.6rem] font-semibold leading-[1.06] sm:text-6xl md:text-5xl lg:text-6xl xl:text-[4.25rem]"
                >
                  Vẻ đẹp <em className="text-gold-light">kiêu sa</em>
                  <br />
                  cho ngày trọng đại
                </h1>
              </div>
              <p className="rise mt-6 max-w-md leading-7 text-cream/90 [animation-delay:0.1s]">
                MAI HƯƠNG Bridal cho thuê váy cưới, áo dài cưới, veston chú rể,
                trang điểm cô dâu và chụp quay trọn gói.
              </p>
              <div className="rise mt-8 flex flex-wrap gap-3.5 [animation-delay:0.2s]">
                <BookLink interest={defaultInterest} className="btn btn-gold">
                  Đặt lịch & tư vấn
                </BookLink>
                <a
                  href="#bo-suu-tap"
                  className="btn border-gold-light/60 text-cream hover:bg-cream hover:text-wine"
                >
                  Xem bộ sưu tập
                </a>
              </div>
            </div>

            <div className="relative isolate mx-auto w-[min(19rem,76vw)] md:mr-2 md:w-[min(100%,20rem)] lg:mr-6 lg:w-[23rem] xl:w-[26rem]">
              <div aria-hidden className="hero-glow" />
              <div className="rise absolute -inset-4 rounded-t-full border border-gold-light/80">
                <span
                  aria-hidden
                  className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 text-2xl leading-none text-gold-light"
                >
                  ✦
                </span>
              </div>
              <div className="rounded-t-full shadow-[0_30px_70px_rgba(15,1,5,0.7)]">
                <div className="arch-in gold-frame rounded-t-full p-1.5">
                  <div className="hero-shine relative aspect-[3/4.1] overflow-hidden rounded-t-full">
                    <Image
                      src={heroImages.couple}
                      alt="Chú rể ôm cô dâu trong bộ ảnh cưới tại studio Mai Hương"
                      fill
                      loading="eager"
                      fetchPriority="high"
                      sizes="(min-width: 1024px) 440px, 340px"
                      className="hero-zoom object-cover object-[50%_85%]"
                    />
                  </div>
                </div>
              </div>
              <div className="rise absolute -bottom-8 -left-8 w-[44%] [animation-delay:0.45s] lg:-left-20">
                <div className="hero-float gold-frame p-1 shadow-[0_22px_45px_rgba(15,1,5,0.65)]">
                  <div className="relative aspect-3/4 border-4 border-cream bg-cream">
                    <Image
                      src={heroImages.dress}
                      alt="Cô dâu trong váy cưới satin đính kết"
                      fill
                      loading="eager"
                      sizes="200px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="bo-suu-tap"
          className="relative isolate overflow-clip py-20"
        >
          <FloralSides rows={["1%", "34%", "67%"]} />
          <div className={container}>
            <SectionHeading
              kicker="Show sản phẩm nổi bật"
              title="Tuyển tập trang phục & Phong cách cưới"
            >
              Nhấn vào từng mẫu để xem thêm ảnh, rồi đặt lịch thử trực tiếp tại
              showroom.
            </SectionHeading>
            <Collection />
          </div>
        </section>

        <section
          id="dich-vu"
          className="relative isolate overflow-clip border-y border-gold/40 bg-blush py-20"
        >
          <FloralSides rows={["12%"]} />
          <div className={container}>
            <SectionHeading
              kicker="Dịch vụ tại Mai Hương Bridal"
              title="Giải pháp cưới trọn gói từ A – Z"
            >
              Nhấn vào từng hạng mục để xem dịch vụ MAI HƯƠNG Bridal chuẩn bị
              cho ngày vui của hai bạn.
            </SectionHeading>
            <Services />
          </div>
        </section>

        <section id="album" className="bg-wine-deep py-20 text-cream">
          <div className={container}>
            <Reveal className="mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <h2 className="max-w-2xl font-serif text-4xl font-semibold leading-tight sm:text-5xl">
                Những khung hình{" "}
                <em className="text-gold-light">chụp tại studio</em>
              </h2>
              <BookLink
                interest={services[3].title}
                className="btn btn-gold shrink-0"
              >
                Tư vấn chụp ảnh cưới
              </BookLink>
            </Reveal>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {gallery.map((photo, index) => (
                <Reveal
                  key={photo.src}
                  delay={index % 3}
                  className={index === 0 ? "col-span-2 row-span-2" : ""}
                >
                  <div className="group relative aspect-2/3 h-full w-full overflow-hidden">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes={
                        index === 0
                          ? "(min-width: 1024px) 600px, 100vw"
                          : "(min-width: 1024px) 290px, 50vw"
                      }
                      className="object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="goi-cuoi" className="relative isolate overflow-clip py-20">
          <FloralSides rows={["8%"]} />
          <div className={container}>
            <SectionHeading
              kicker="Gói dịch vụ đề xuất"
              title="Lựa chọn gói cưới phù hợp"
            >
              Mức giá minh họa để tham khảo. Liên hệ trực tiếp MAI HƯƠNG Bridal
              để nhận báo giá chi tiết theo nhu cầu.
            </SectionHeading>
            <div className="grid gap-7 md:grid-cols-2">
              {packages.map((item, index) => (
                <Reveal key={item.name} delay={index} className="flex">
                  <article
                    className={`flex w-full flex-col border transition-transform duration-300 hover:-translate-y-1 p-7 sm:p-9 ${
                      item.featured
                        ? "border-gold bg-linear-155 from-[#3a0916] to-wine text-cream"
                        : "border-gold/50 bg-white"
                    }`}
                  >
                    <p
                      className={`mb-2.5 text-xs font-semibold uppercase tracking-[0.18em] ${
                        item.featured ? "text-gold-light" : "text-wine"
                      }`}
                    >
                      {item.label}
                    </p>
                    <h3 className="font-serif text-3xl font-semibold">
                      {item.name}
                    </h3>
                    <p className="mt-3 leading-7 opacity-85">
                      {item.description}
                    </p>
                    <p
                      className={`mt-6 font-serif text-4xl font-semibold ${
                        item.featured ? "text-gold-light" : "text-wine"
                      }`}
                    >
                      Từ {item.price}{" "}
                      <span className="font-sans text-sm font-normal">
                        / giá tham khảo
                      </span>
                    </p>
                    <ul className="mb-9 mt-7 space-y-4 border-t border-gold/40 pt-7 text-[15px]">
                      {item.items.map((benefit) => (
                        <li key={benefit} className="flex gap-3">
                          <span aria-hidden className="text-gold">
                            ✦
                          </span>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                    <BookLink
                      interest={item.name}
                      className={`btn mt-auto ${item.featured ? "btn-gold" : "btn-line"}`}
                    >
                      {item.cta}
                    </BookLink>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section
          id="dat-lich"
          className="bg-linear-135 from-wine-deep to-[#520e20] py-20 text-cream"
        >
          <div
            className={`${container} grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-14`}
          >
            <Reveal>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-light">
                Đặt lịch hẹn riêng
              </p>
              <h2 className="font-serif text-4xl font-semibold leading-tight sm:text-5xl">
                Mời hai bạn ghé showroom{" "}
                <em className="text-gold-light">thử váy & tư vấn</em>
              </h2>
              <p className="mt-5 max-w-lg leading-7 text-white/85">
                Để được chuẩn bị sẵn mẫu váy đúng gu, hai bạn vui lòng đặt lịch
                trước hoặc nhắn Zalo trực tiếp cho MAI HƯƠNG Bridal.
              </p>
              <dl className="mt-8 space-y-5 border-t border-gold/40 pt-7">
                <div>
                  <dt className="text-sm text-gold-light">Hotline / Zalo</dt>
                  <dd className="mt-1 flex flex-wrap gap-x-6 text-lg">
                    <a
                      href={`tel:${business.phone}`}
                      className="py-1 underline-offset-4 hover:underline"
                    >
                      {business.phoneDisplay}
                    </a>
                    <a
                      href={business.zalo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-1 underline underline-offset-4"
                    >
                      Nhắn Zalo
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-gold-light">Fanpage Facebook</dt>
                  <dd className="mt-1">
                    <a
                      href={business.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-1 underline underline-offset-4"
                    >
                      {business.facebookDisplay}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-gold-light">Địa chỉ showroom</dt>
                  <dd className="mt-1 leading-7">
                    {business.address}
                    <br />
                    <a
                      href={business.map}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-1 underline underline-offset-4"
                    >
                      Xem bản đồ
                    </a>
                  </dd>
                </div>
              </dl>
            </Reveal>
            <Reveal delay={1}>
              <BookingForm />
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-gold/25 bg-[#1a0309] py-8 text-sm text-white/85">
        <div
          className={`${container} flex flex-col justify-between gap-4 lg:flex-row lg:items-center`}
        >
          <p>
            <span className="font-serif text-xl font-semibold text-gold-light">
              {business.name}
            </span>
            <br />
            {business.address}
          </p>
          <div className="flex flex-wrap gap-x-6">
            <a href="#bo-suu-tap" className="py-2 hover:text-white">
              Bộ sưu tập
            </a>
            <a href="#dich-vu" className="py-2 hover:text-white">
              Dịch vụ
            </a>
            <a href={business.facebook} className="py-2 hover:text-white">
              Facebook
            </a>
            <a href={business.zalo} className="py-2 hover:text-white">
              Zalo: {business.phoneDisplay}
            </a>
          </div>
        </div>
      </footer>
    </BookingProvider>
  );
}
