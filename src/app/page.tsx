import Image from "next/image";
import { Fragment, type ReactNode } from "react";
import { Album } from "@/components/album";
import { BookingForm, BookingProvider, BookLink } from "@/components/booking";
import { Collection } from "@/components/collection";
import { FloralDefs, FloralSides, HeroPetals } from "@/components/floral";
import { Lookbook } from "@/components/lookbook";
import { Reveal, ScrollEffects } from "@/components/motion";
import { Services } from "@/components/services";
import { ShowroomDoor } from "@/components/showroom-door";
import {
  business,
  defaultInterest,
  heroImages,
  marquee,
  navigation,
  packages,
  services,
} from "@/lib/content";

const container = "mx-auto w-full max-w-[1228px] px-6";

const mobileNav =
  "no-scrollbar flex justify-between gap-3 overflow-x-auto border-t border-gold/20 px-6 max-[400px]:px-5 max-[340px]:gap-2 max-[340px]:px-4 lg:hidden";

function NavLinks({ label, className }: { label: string; className: string }) {
  return (
    <nav aria-label={label} className={className}>
      {navigation.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className="whitespace-nowrap py-3 text-sm max-[400px]:text-[13px] max-[340px]:text-xs transition-colors hover:text-gold-light lg:text-[13px] lg:uppercase lg:tracking-widest"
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
        <h2 className="font-serif text-[2.6rem] font-medium leading-[1.1] text-wine-deep sm:text-6xl">
          {title}
        </h2>
      </div>
      <p className="text-[15px] leading-7 text-muted">{children}</p>
    </Reveal>
  );
}

/** Từng từ của tiêu đề hiện lần lượt sau khi rèm mở. */
const wordDelay = (index: number) => ({
  animationDelay: `${(1.05 + index * 0.12).toFixed(2)}s`,
});

function HeroWords({ text, from }: { text: string; from: number }) {
  return text.split(" ").map((word, index) => (
    <Fragment key={word}>
      {index > 0 && " "}
      <span className="hero-word" style={wordDelay(from + index)}>
        {word}
      </span>
    </Fragment>
  ));
}

function HeroArch({
  src,
  alt = "",
  className,
}: {
  src: string;
  alt?: string;
  className: string;
}) {
  const main = alt !== "";
  return (
    <div className={`hero-arch ${className}`}>
      <span aria-hidden className="hero-halo" />
      <div className="hero-frame gold-frame rounded-t-full p-1.5 lg:p-2">
        <div className="hero-shine relative h-full overflow-hidden rounded-t-full bg-wine-deep">
          <Image
            src={src}
            alt={alt}
            fill
            loading="eager"
            fetchPriority={main ? "high" : "auto"}
            sizes={
              main
                ? "(min-width: 1024px) 480px, 60vw"
                : "(min-width: 1024px) 400px, 45vw"
            }
            className={`object-cover ${main ? "hero-zoom object-[50%_60%]" : "object-top"}`}
          />
        </div>
      </div>
    </div>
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
          <a href="#form-dat-lich" className="btn btn-gold min-h-11 whitespace-nowrap px-4">
            Đặt lịch thử váy
          </a>
        </div>
        <NavLinks label="Menu khi cuộn trên di động" className={mobileNav} />
      </div>

      <main>
        <section
          id="hero"
          className="relative isolate flex flex-col overflow-hidden hero-ground text-white"
        >
          <header className="relative z-30 border-b border-gold-light/20">
            <div
              className={`${container} flex items-center justify-between gap-6 py-4 md:py-5`}
            >
              <a href="#" className="whitespace-nowrap leading-tight">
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
                className="btn btn-gold min-h-11 whitespace-nowrap px-4 max-[340px]:px-2.5 max-[340px]:text-[10px] sm:px-5"
              >
                Đặt lịch thử váy
              </a>
            </div>
            <NavLinks label="Menu di động" className={mobileNav} />
          </header>

          <div aria-hidden className="curtain curtain-left" />
          <div aria-hidden className="curtain curtain-right" />
          <HeroPetals />

          <div className="hero-stage">
            <div id="hero-photo" className="hero-arches">
              <div aria-hidden className="hero-glow" />
              <HeroArch
                src={heroImages.left}
                className="hero-arch-side hero-arch-left"
              />
              <HeroArch
                src={heroImages.couple}
                alt="Chú rể ôm cô dâu trong bộ ảnh cưới tại studio Mai Hương"
                className="hero-arch-main"
              />
              <HeroArch
                src={heroImages.right}
                className="hero-arch-side hero-arch-right"
              />
            </div>

            <div className="hero-copy">
              <h1 className="hero-title font-serif font-medium">
                <HeroWords text="Vẻ đẹp" from={0} />{" "}
                <em className="hero-word hero-gold" style={wordDelay(2)}>
                  kiêu sa
                </em>{" "}
                <br className="lg:hidden" />
                <HeroWords text="cho ngày trọng đại" from={3} />
              </h1>
              <p className="rise mx-auto mt-3 max-w-[38rem] text-balance leading-7 xl:max-w-none text-cream/90 [animation-delay:1.9s]">
                MAI HƯƠNG Bridal cho thuê váy cưới, áo dài cưới, veston chú rể,
                trang điểm cô dâu và chụp quay trọn gói tại Ninh Kiều, Cần Thơ.
              </p>
              <div className="rise mt-6 flex flex-wrap justify-center gap-3.5 [animation-delay:2.05s]">
                <BookLink interest={defaultInterest} className="btn btn-gold">
                  Đặt lịch & tư vấn
                </BookLink>
                <a
                  href="#lookbook"
                  className="btn border-gold-light/60 text-cream hover:bg-cream hover:text-wine"
                >
                  Xem bộ sưu tập
                </a>
              </div>
            </div>
          </div>
        </section>

        <Lookbook />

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
            <Reveal className="mb-4 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <h2 className="max-w-3xl font-serif text-[2.6rem] font-medium leading-[1.1] sm:text-6xl">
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
            <Album />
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

        <ShowroomDoor />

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
              <h2 className="font-serif text-[2.6rem] font-medium leading-[1.1] sm:text-5xl">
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
