import type { ReactNode } from "react";
import Image from "next/image";
import { lineUrl, parentLineUrl, site } from "./site-config";

/* ---------- ไอคอนเล็ก ๆ ---------- */

function LineIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path
        d="M24 7C13 7 4 14 4 23c0 8 7 14.6 16.5 15.8.6.1 1.5.4 1.7 1 .2.5.1 1.3 0 1.8l-.3 1.7c-.1.5-.4 2 1.8 1.1 2.2-.9 11.8-7 16.1-11.9C42.8 29.3 44 26.3 44 23 44 14 35 7 24 7Z"
        fill="currentColor"
      />
      <path
        d="M13 19v8h5M21 19v8M25 27v-8l5 8v-8M38 19h-5v8h5M33 23h4"
        fill="none"
        stroke="var(--line)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PhoneIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

/* ลายเส้นวาดมือแบบเดียวกับบนขวด */
function Doodle({ kind, className = "" }: { kind: "sun" | "moon" | "swirl" | "flower"; className?: string }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 3,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      {kind === "sun" && (
        <>
          <circle cx="24" cy="24" r="7" fill="var(--sun)" stroke="currentColor" strokeWidth="3" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((r) => (
            <path key={r} d="M24 4v8" {...common} transform={`rotate(${r} 24 24)`} />
          ))}
        </>
      )}
      {kind === "moon" && <path d="M30 6a18 18 0 1 0 12 30A14 14 0 0 1 30 6Z" fill="var(--turq)" stroke="currentColor" strokeWidth="3" />}
      {kind === "swirl" && <path d="M24 24c0-2 3-2 3 0 0 4-6 4-6 0 0-6 9-6 9 0 0 8-12 8-12 0 0-10 15-10 15 0" {...common} />}
      {kind === "flower" && (
        <path d="M24 18c-2-8 8-8 6 0 8-2 8 8 0 6 2 8-8 8-6 0-8 2-8-8 0-6Z" fill="#fff" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
      )}
    </svg>
  );
}

/* ---------- ส่วนประกอบที่ใช้ซ้ำ ---------- */

function LineButton({ children = "ทักไลน์เลย", className = "" }: { children?: ReactNode; className?: string }) {
  return (
    <a
      href={lineUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink bg-line px-7 py-3 font-display text-xl text-white shadow-[3px_3px_0_var(--ink)] transition hover:-translate-y-0.5 hover:bg-line-dark focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink ${className}`}
    >
      <LineIcon className="h-6 w-6 text-white" />
      {children}
    </a>
  );
}

function PhoneButton({ className = "" }: { className?: string }) {
  if (!site.phoneTel) return null;
  return (
    <a
      href={`tel:${site.phoneTel}`}
      className={`inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink bg-paper px-6 py-3 font-display text-xl text-ink transition hover:bg-paper-deep ${className}`}
    >
      <PhoneIcon className="h-5 w-5" />
      โทร {site.phoneDisplay}
    </a>
  );
}

function SectionTitle({ eyebrow, title, intro }: { eyebrow: string; title: ReactNode; intro?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-eyebrow font-semibold tracking-wide text-ink-soft">{eyebrow}</p>
      <h2 className="mt-1 text-h2">{title}</h2>
      {intro && <p className="mt-3 text-ink-soft">{intro}</p>}
    </div>
  );
}

function Bottle({ src, alt, className = "", preload = false }: { src: string; alt: string; className?: string; preload?: boolean }) {
  return <Image src={src} alt={alt} width={400} height={1106} sizes="(min-width: 768px) 200px, 30vw" preload={preload} className={`h-auto ${className}`} />;
}

/* ---------- ข้อมูลบนหน้า ---------- */

const highlights = [
  {
    doodle: "sun" as const,
    title: "เลือกจากโมเมนต์ที่ใช้ด้วยกัน",
    text: "คู่สายลุยหยิบ Fresh Together คู่สายกอดหยิบ Soft Together ลองนึกดูว่าวันส่วนใหญ่ของเรากับเจ้าตัวเล็กเป็นแบบไหน แล้วเลือกตามนั้นได้เลย",
  },
  {
    doodle: "flower" as const,
    title: "หนึ่งโมเมนต์ สองสูตรที่ดูแลต่างกัน",
    text: "ทุกโมเมนต์มีสูตร For People สำหรับคน และ For Paws สำหรับเพื่อนสี่ขา แยกสูตรให้ดูแลผมกับขนแบบที่แต่ละคนต้องการ แต่หยิบไปใช้คู่กันในรอบอาบน้ำเดียวกันได้",
  },
  {
    doodle: "moon" as const,
    title: "ส่วนผสมจากธรรมชาติ ในขวดที่มีเรื่องเล่า",
    text: "ลายเส้นวาดมือและสัญลักษณ์บนขวดเล่าเรื่องของแต่ละโมเมนต์ ตั้งแต่แดดของวันที่ออกไปวิ่งเล่น จนถึงจันทร์ของคืนที่ได้พักด้วยกัน",
  },
];

type Collection = {
  key: "fresh" | "soft";
  name: string;
  titleImg: string;
  art: string;
  artAlt: string;
  tagline: string;
  who: string;
  text: string;
  formulas: { label: string; detail: string; bottle: string }[];
};

const collections: Collection[] = [
  {
    key: "fresh",
    name: "Fresh Together",
    titleImg: "/brand/title-fresh.png",
    art: "/brand/art-fresh.png",
    artAlt: "ลายเส้นคนวิ่งเล่นกับสุนัขกลางแดด",
    tagline: "For every adventure we share.",
    who: "สำหรับคู่สายลุย",
    text: "หลังวิ่งเล่นหรือออกไปผจญภัยด้วยกัน กลับมาล้างฝุ่นและสิ่งสกปรก ให้ผมและขนสะอาดสดชื่น",
    formulas: [
      { label: "For People", detail: "สำหรับคน", bottle: "/brand/bottle-fresh-people.png" },
      { label: "For Paws", detail: "สำหรับสุนัข", bottle: "/brand/bottle-fresh-paws.png" },
    ],
  },
  {
    key: "soft",
    name: "Soft Together",
    titleImg: "/brand/title-soft.png",
    art: "/brand/art-soft.png",
    artAlt: "ลายเส้นคนนอนกอดสุนัขใต้แสงจันทร์",
    tagline: "Made for all the cuddles.",
    who: "สำหรับคู่สายกอด",
    text: "เติมความนุ่มให้เส้นผมและขน หวีง่ายขึ้น พร้อมกลับมาซุกตัวใกล้ ๆ กัน",
    formulas: [
      { label: "For People", detail: "สำหรับคน", bottle: "/brand/bottle-soft-people.png" },
      { label: "For Paws", detail: "สำหรับสุนัขและแมว", bottle: "/brand/bottle-soft-paws.png" },
    ],
  },
];

const faqs = [
  {
    q: "เลือก Fresh Together หรือ Soft Together ดี",
    a: "ดูจากเวลาที่ใช้ด้วยกันบ่อย ๆ ถ้ามักกลับบ้านมาพร้อมฝุ่นจากการวิ่งเล่นหรือเที่ยวนอกบ้าน Fresh Together น่าจะเข้ากว่า ถ้าชอบอยู่บ้านซุกตัวกอดกัน ลอง Soft Together ยังเลือกไม่ถูก ทักไลน์มาเล่าให้ฟังได้",
  },
  {
    q: "ใช้สูตร For People กับสัตว์เลี้ยงได้ไหม",
    a: "แต่ละโมเมนต์แยกเป็นสองสูตร For People สำหรับคน และ For Paws สำหรับเพื่อนสี่ขา แนะนำให้ใช้ตามที่ระบุบนขวด",
  },
  {
    q: "For Paws ใช้กับแมวได้ไหม",
    a: "Soft Together For Paws ใช้ได้ทั้งสุนัขและแมว ส่วน Fresh Together For Paws ทำมาสำหรับสุนัข",
  },
  {
    q: "ซื้อได้ตอนไหน ราคาเท่าไหร่",
    a: "Paws & People ยังอยู่ในช่วง Coming soon ราคา ขนาด และรายละเอียดส่วนผสม สอบถามได้ทาง LINE",
  },
];

/* ---------- หน้าเว็บ ---------- */

export default function Home() {
  return (
    <>
      {/* แถบบน */}
      <header className="sticky top-0 z-20 border-b-2 border-ink/10 bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-2">
          <a href="#top" aria-label={site.name}>
            <Image src="/brand/logo.png" alt={site.name} width={900} height={410} sizes="100px" className="h-11 w-auto" loading="eager" />
          </a>
          <nav className="hidden gap-6 text-ink-soft md:flex">
            <a href="#collection" className="hover:text-ink">Collection</a>
            <a href="#story" className="hover:text-ink">Brand Storytelling</a>
            <a href="#faq" className="hover:text-ink">FAQ</a>
            <a href="#contact" className="hover:text-ink">Contact</a>
          </nav>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* 1. ส่วนเปิดหน้า */}
        <section className="relative overflow-hidden">
          <Doodle kind="swirl" className="absolute left-4 top-6 h-14 w-14 text-ink/30 md:left-10" />
          <Doodle kind="sun" className="absolute right-6 top-8 h-12 w-12 text-ink md:hidden" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-5 pb-14 pt-10 md:grid-cols-[0.9fr_1.1fr] md:pb-20 md:pt-14">
            <div className="text-center md:text-left">
              <Image
                src="/brand/logo.png"
                alt={site.name}
                width={900}
                height={410}
                sizes="(min-width: 768px) 288px, 224px" className="mx-auto h-auto w-56 md:mx-0 md:w-72"
                preload
              />
              <p className="mt-6 font-display text-2xl">Paws &amp; People</p>
              <h1 className="mt-1 text-h1">
                ออกไป<span className="scribble">ลุย</span>ด้วยกัน
                <br />
                กลับมา<span className="scribble" style={{ ["--hl" as string]: "var(--turq)" }}>กอด</span>กัน
              </h1>
              <p className="mt-4 text-lead text-ink-soft">
                Collection แชมพูสำหรับคนและเพื่อนสี่ขา
                เพื่อช่วงเวลาดี ๆ ที่ได้ดูแลกัน
              </p>
              <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row md:justify-start">
                <LineButton />
                <a href="#collection" className="font-display text-lg underline decoration-2 underline-offset-4 hover:text-turq-deep">
                  ดู Collection
                </a>
              </div>
            </div>

            <div className="mx-auto grid w-full max-w-xl grid-cols-2 gap-3 sm:gap-5">
              {[
                { key: "fresh", name: "Fresh Together", bg: "bg-sun", tilt: "-rotate-2", doodle: "sun" as const },
                { key: "soft", name: "Soft Together", bg: "bg-turq", tilt: "rotate-2", doodle: "moon" as const },
              ].map((g) => (
                <figure
                  key={g.key}
                  className={`relative flex flex-col items-center rounded-[2rem] border-2 border-ink px-2 pb-3 pt-6 shadow-[5px_5px_0_var(--ink)] sm:rounded-[2.5rem] sm:pt-8 ${g.bg} ${g.tilt}`}
                >
                  <div className="flex w-full items-end justify-center">
                    <Bottle
                      src={`/brand/bottle-${g.key}-people.png`}
                      alt={`${g.name} For People`}
                      className="relative z-10 w-[56%] drop-shadow-[6px_8px_6px_rgba(30,27,24,0.35)]"
                      preload
                    />
                    <Bottle
                      src={`/brand/bottle-${g.key}-paws.png`}
                      alt={`${g.name} For Paws`}
                      className="-ml-[14%] w-[48%] drop-shadow-[6px_8px_6px_rgba(30,27,24,0.35)]"
                      preload
                    />
                  </div>
                  <figcaption className="mt-2 flex items-center gap-1 whitespace-nowrap rounded-full border-2 border-ink bg-paper px-2 py-0.5 font-display text-[0.9rem] sm:px-3 sm:text-lg">
                    <Doodle kind={g.doodle} className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" /> {g.name}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 2. จุดเด่น 3 ข้อ */}
        <section id="highlights" className="scroll-mt-16 border-y-2 border-ink/10 bg-white/50 py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-5">
            <SectionTitle eyebrow="ทำไมต้องเป็นคู่กัน" title="ดูแลกันได้ในรอบอาบน้ำเดียว" />
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {highlights.map((h) => (
                <article key={h.title} className="rounded-3xl border-2 border-ink bg-paper p-6 shadow-[4px_4px_0_var(--ink)]">
                  <Doodle kind={h.doodle} className="h-12 w-12 text-ink" />
                  <h3 className="mt-3 text-h3">{h.title}</h3>
                  <p className="mt-2 text-ink-soft">{h.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* วิดีโอลายเส้น */}
        <section id="moments" className="py-16 md:py-20">
          <div className="mx-auto max-w-5xl px-5">
            <SectionTitle eyebrow="Moments" title="ทุกโมเมนต์ที่ได้อยู่ด้วยกัน" />
            <div className="mt-10 grid items-stretch gap-6 md:grid-cols-[3fr_4fr]">
              {[
                { src: "/video/symbols.mp4", poster: "/video/symbols-poster.jpg", w: 540, h: 720, label: "ลายเส้นสัญลักษณ์ของแบรนด์ขยับเป็นแอนิเมชัน แดด ดาว จันทร์ และปีก", tilt: "-rotate-1" },
                { src: "/video/cuddle.mp4", poster: "/video/cuddle-poster.jpg", w: 772, h: 540, label: "แอนิเมชันลายเส้นคนกับเพื่อนสี่ขาซุกตัวกอดกัน", tilt: "rotate-1" },
              ].map((v) => (
                <div
                  key={v.src}
                  className={`flex items-center justify-center overflow-hidden rounded-[2rem] border-2 border-ink bg-white shadow-[5px_5px_0_var(--ink)] ${v.tilt}`}
                >
                  <video
                    src={v.src}
                    poster={v.poster}
                    width={v.w}
                    height={v.h}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label={v.label}
                    className="h-auto max-h-[28rem] w-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. สินค้า */}
        <section id="collection" className="scroll-mt-16 py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-5">
            <SectionTitle
              eyebrow="Collection Paws & People"
              title="เลือกคู่จากโมเมนต์ที่ใช้ด้วยกัน"
              intro="สองโมเมนต์ แต่ละโมเมนต์มีสองขวด ขวดหนึ่งสำหรับคน อีกขวดสำหรับเพื่อนสี่ขา"
            />
            <p className="mx-auto mt-4 w-fit rounded-full border-2 border-ink bg-sun px-4 py-1 font-display">
              Coming soon
            </p>
            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {collections.map((c) => {
                const fresh = c.key === "fresh";
                return (
                  <article
                    key={c.name}
                    className={`flex flex-col overflow-hidden rounded-[2rem] border-2 border-ink shadow-[5px_5px_0_var(--ink)] ${
                      fresh ? "bg-sun-soft" : "bg-turq-soft"
                    }`}
                  >
                    <div className="px-6 pt-6 text-center">
                      <p className="text-small text-ink-soft">Collection</p>
                      <h3 className="mt-1">
                        <Image src={c.titleImg} alt={c.name} width={700} height={305} sizes="224px" className="mx-auto h-auto w-56" />
                      </h3>
                      <p className="mt-2 font-display text-lg">{c.tagline}</p>
                    </div>
                    <Image src={c.art} alt={c.artAlt} width={900} height={450} sizes="(min-width: 768px) 480px, 85vw" className="mx-auto mt-2 h-auto w-[85%]" />
                    <div className="flex flex-1 flex-col border-t-2 border-ink bg-paper p-6">
                      <p className="font-display text-2xl">{c.who}</p>
                      <p className="mt-1 text-ink-soft">{c.text}</p>
                      <ul className="mt-5 grid grid-cols-2 gap-3">
                        {c.formulas.map((f) => (
                          <li key={f.label} className={`flex flex-col items-center rounded-2xl border-2 border-ink/15 p-3 text-center ${fresh ? "bg-sun-soft/60" : "bg-turq-soft/60"}`}>
                            <Bottle src={f.bottle} alt={`${c.name} ${f.label}`} className="w-24 sm:w-28" />
                            <span className="mt-2 font-display text-lg">{f.label}</span>
                            <span className="text-small text-ink-soft">{f.detail}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-auto pt-6 text-center">
                        <p className="mb-3 text-ink-soft">สอบถามราคาและสั่งซื้อทาง LINE</p>
                        <LineButton className="w-full sm:w-auto" />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. เรื่องราวของแบรนด์ */}
        <section id="story" className="scroll-mt-16 border-y-2 border-ink/10 bg-white/50 py-16 md:py-20">
          <div className="mx-auto grid max-w-5xl items-center gap-10 px-5 md:grid-cols-[1fr_1.3fr]">
            <div className="relative mx-auto w-full max-w-xs">
              <Doodle kind="sun" className="absolute -left-2 -top-6 h-14 w-14 text-ink" />
              <Doodle kind="moon" className="absolute -bottom-4 -right-2 h-12 w-12 text-ink" />
              <div className="rounded-[2.5rem] border-2 border-ink bg-paper px-8 py-12">
                <Image src="/brand/logo.png" alt={site.name} width={900} height={410} sizes="320px" className="h-auto w-full" />
              </div>
            </div>
            <div className="text-center md:text-left">
              <p className="text-eyebrow font-semibold tracking-wide text-ink-soft">Brand Storytelling</p>
              <h2 className="mt-1 text-h2">ใส่ใจกันผ่านกิจวัตรเล็ก ๆ</h2>
              <p className="mt-4 text-lead text-ink-soft">
                Celebrating Life ต่อยอดจากความคิดสร้างสรรค์ของ Cosmos &amp; Harmony
                และการเรียนรู้ในโครงการ พอแล้วดี The Creator
                สู่ผลิตภัณฑ์ดูแลคน สัตว์เลี้ยง และบ้าน
                ที่ชวนให้เราใส่ใจกันผ่านกิจวัตรเล็ก ๆ ในทุกวัน
              </p>
              <div className="mt-6 rounded-3xl border-2 border-ink bg-paper p-5">
                <p className="font-display text-lg">ช้อปสินค้า {site.parentBrand.name}</p>
                <div className="mt-3 flex flex-col items-center gap-3 sm:flex-row md:justify-start">
                  <a
                    href={site.parentBrand.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-turq-soft px-6 py-3 font-display text-lg transition hover:bg-turq"
                  >
                    ดูเว็บไซต์
                    <span aria-hidden="true">↗</span>
                  </a>
                  <a
                    href={parentLineUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-line px-6 py-3 font-display text-lg text-white transition hover:bg-line-dark"
                  >
                    <LineIcon className="h-6 w-6 text-white" />
                    LINE {site.parentBrand.lineId}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. คำถามที่พบบ่อย */}
        <section id="faq" className="scroll-mt-16 py-16 md:py-24">
          <div className="mx-auto max-w-3xl px-5">
            <SectionTitle eyebrow="FAQ" title="สงสัยตรงไหน ดูตรงนี้ก่อน" />
            <div className="mt-10 space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="group rounded-2xl border-2 border-ink bg-paper p-5 open:bg-white/60">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl">
                    {f.q}
                    <span aria-hidden="true" className="shrink-0 text-3xl leading-none transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-ink-soft">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 6. ติดต่อเรา */}
        <section id="contact" className="scroll-mt-16 pb-16 md:pb-24">
          <div className="mx-auto max-w-4xl px-5">
            <div className="relative overflow-hidden rounded-[2.5rem] border-2 border-ink bg-sun-soft px-6 py-12 text-center md:px-12">
              <Doodle kind="sun" className="absolute -left-3 -top-3 h-20 w-20 text-ink" />
              <Doodle kind="moon" className="absolute -bottom-3 -right-2 h-20 w-20 text-ink" />
              <p className="relative text-eyebrow font-semibold tracking-wide text-ink-soft">Contact</p>
              <h2 className="relative mt-1 text-h2">อยากได้คู่ไหน ทักมาคุยกันได้</h2>
              <p className="relative mx-auto mt-3 max-w-xl text-ink-soft">
                เล่าให้ฟังได้เลยว่าเพื่อนสี่ขาที่บ้านเป็นสายลุยหรือสายกอด
                เดี๋ยวช่วยเลือกให้
              </p>
              <div className="relative mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                <LineButton />
                <PhoneButton />
              </div>
              <p className="relative mt-4 text-small text-ink-soft">LINE ID: {site.lineId}</p>
              {(site.facebookUrl || site.instagramUrl) && (
                <div className="relative mt-3 flex justify-center gap-3">
                  {site.facebookUrl && <a href={site.facebookUrl} target="_blank" rel="noopener noreferrer" className="underline">Facebook</a>}
                  {site.instagramUrl && <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="underline">Instagram</a>}
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* 7. ส่วนท้าย */}
      <footer className="border-t-2 border-ink/10 pb-28 pt-8 md:pb-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-5 text-center text-small text-ink-soft md:flex-row md:justify-between md:text-left">
          <Image src="/brand/logo.png" alt={site.name} width={900} height={410} sizes="90px" className="h-10 w-auto" />
          <p>
            แบรนด์ในเครือ{" "}
            <a href={site.parentBrand.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline underline-offset-2">
              {site.parentBrand.name}
            </a>
          </p>
          <p>© 2026 {site.name}</p>
        </div>
      </footer>

      {/* ปุ่มลอยบนมือถือ */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t-2 border-ink/10 bg-paper/95 p-3 backdrop-blur md:hidden">
        <LineButton className="flex-1 px-4" />
        <a
          href={`tel:${site.phoneTel}`}
          aria-label={`โทร ${site.phoneDisplay}`}
          className="inline-flex items-center justify-center rounded-full border-2 border-ink bg-paper px-4"
        >
          <PhoneIcon className="h-6 w-6" />
        </a>
      </div>
    </>
  );
}
