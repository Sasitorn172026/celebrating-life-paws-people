import type { ReactNode } from "react";
import { lineUrl, site } from "./site-config";

/* ---------- ไอคอนและภาพวาด (ไม่ใช้รูปจากที่อื่น) ---------- */

function SunIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="9" fill="currentColor" />
      {Array.from({ length: 8 }).map((_, i) => (
        <line
          key={i}
          x1="24"
          y1="5"
          x2="24"
          y2="10"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          transform={`rotate(${i * 45} 24 24)`}
        />
      ))}
    </svg>
  );
}

function MoonIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path
        d="M30 8a16 16 0 1 0 10 28A13 13 0 0 1 30 8Z"
        fill="currentColor"
      />
      <circle cx="38" cy="12" r="1.8" fill="currentColor" />
      <circle cx="42" cy="20" r="1.2" fill="currentColor" />
    </svg>
  );
}

function PawIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <ellipse cx="24" cy="32" rx="9" ry="7.5" fill="currentColor" />
      <ellipse cx="12" cy="21" rx="4" ry="5" fill="currentColor" />
      <ellipse cx="19.5" cy="13" rx="4" ry="5.2" fill="currentColor" />
      <ellipse cx="28.5" cy="13" rx="4" ry="5.2" fill="currentColor" />
      <ellipse cx="36" cy="21" rx="4" ry="5" fill="currentColor" />
    </svg>
  );
}

function HeartIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path
        d="M24 40S8 30 8 18a8 8 0 0 1 16-2 8 8 0 0 1 16 2c0 12-16 22-16 22Z"
        fill="currentColor"
      />
    </svg>
  );
}

function LeafIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path
        d="M40 8C20 8 8 18 8 32c0 3 1 6 2 8 4-10 12-17 22-21-9 6-15 13-18 22 2 1 4 1 6 1 14 0 20-14 20-34Z"
        fill="currentColor"
      />
    </svg>
  );
}

function PairIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="17" cy="24" r="10" fill="none" stroke="currentColor" strokeWidth="3.5" />
      <circle cx="31" cy="24" r="10" fill="none" stroke="currentColor" strokeWidth="3.5" />
    </svg>
  );
}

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

type Mood = "fresh" | "soft";

/* ขวดวาดเอง: คนขวดสูง เพื่อนสี่ขาขวดเตี้ย */
function Bottle({
  mood,
  kind,
  className = "",
}: {
  mood: Mood;
  kind: "people" | "paws";
  className?: string;
}) {
  const isFresh = mood === "fresh";
  const body = isFresh ? "var(--sun-soft)" : "var(--moon-soft)";
  const accent = isFresh ? "var(--sun)" : "var(--night)";
  const tall = kind === "people";
  const h = tall ? 200 : 160;
  const top = 220 - h;

  return (
    <svg
      viewBox="0 0 120 230"
      className={className}
      role="img"
      aria-label={`ขวด ${isFresh ? "Fresh Together" : "Soft Together"} ${
        tall ? "For People" : "For Paws"
      }`}
    >
      {/* ฝา */}
      <rect x="44" y={top - 22} width="32" height="26" rx="6" fill={accent} />
      {/* ตัวขวด */}
      <rect
        x="18"
        y={top}
        width="84"
        height={h}
        rx="26"
        fill={body}
        stroke="var(--ink)"
        strokeWidth="2.5"
      />
      {/* ลายเส้นวาดมือ */}
      <path
        d={`M28 ${top + 22} q10 -6 20 0 t20 0 t20 0`}
        fill="none"
        stroke={accent}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* สัญลักษณ์แดด / จันทร์ */}
      {isFresh ? (
        <g transform={`translate(60 ${top + h / 2 - 8})`}>
          <circle r="15" fill={accent} />
          {Array.from({ length: 8 }).map((_, i) => (
            <line
              key={i}
              x1="0"
              y1="-21"
              x2="0"
              y2="-27"
              stroke={accent}
              strokeWidth="3"
              strokeLinecap="round"
              transform={`rotate(${i * 45})`}
            />
          ))}
        </g>
      ) : (
        <g transform={`translate(60 ${top + h / 2 - 8})`}>
          <path d="M6 -18a18 18 0 1 0 12 30A14 14 0 0 1 6 -18Z" fill={accent} />
          <circle cx="16" cy="-14" r="2" fill={accent} />
        </g>
      )}
      {/* ป้ายสูตร */}
      <text
        x="60"
        y={top + h - 26}
        textAnchor="middle"
        fontSize="11"
        fontWeight="600"
        fill="var(--ink)"
        fontFamily="var(--font-heading), sans-serif"
      >
        {tall ? "FOR PEOPLE" : "FOR PAWS"}
      </text>
      {!tall && (
        <g transform={`translate(52 ${top + h - 20}) scale(0.34)`} fill="var(--ink)">
          <ellipse cx="24" cy="32" rx="9" ry="7.5" />
          <ellipse cx="12" cy="21" rx="4" ry="5" />
          <ellipse cx="19.5" cy="13" rx="4" ry="5.2" />
          <ellipse cx="28.5" cy="13" rx="4" ry="5.2" />
          <ellipse cx="36" cy="21" rx="4" ry="5" />
        </g>
      )}
    </svg>
  );
}

function BottlePair({ mood, className = "" }: { mood: Mood; className?: string }) {
  return (
    <div className={`flex items-end justify-center gap-1 ${className}`}>
      <Bottle mood={mood} kind="people" className="h-full w-auto" />
      <Bottle mood={mood} kind="paws" className="h-[80%] w-auto -ml-3" />
    </div>
  );
}

/* ---------- ส่วนประกอบเล็ก ๆ ที่ใช้ซ้ำ ---------- */

function LineButton({
  children = "ทักไลน์เลย",
  className = "",
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={lineUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-line px-7 py-3.5 font-display text-lg font-medium text-white shadow-md transition hover:bg-line-dark focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-line ${className}`}
    >
      <LineIcon className="h-6 w-6 text-white" />
      {children}
    </a>
  );
}

function SectionTitle({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-eyebrow font-semibold tracking-wide text-leaf">{eyebrow}</p>
      <h2 className="mt-2 text-h2 font-medium">{title}</h2>
      {intro && <p className="mt-3 text-ink-soft">{intro}</p>}
    </div>
  );
}

/* ---------- ข้อมูลบนหน้า ---------- */

const highlights = [
  {
    icon: <SunIcon className="h-8 w-8" />,
    iconBg: "bg-sun-soft text-sun",
    title: "เลือกจากโมเมนต์ที่ใช้ด้วยกัน",
    text: "คู่สายลุยหยิบ Fresh Together คู่สายกอดหยิบ Soft Together ลองนึกดูว่าวันส่วนใหญ่ของเรากับเจ้าตัวเล็กเป็นแบบไหน แล้วเลือกตามนั้นได้เลย",
  },
  {
    icon: <PairIcon className="h-8 w-8" />,
    iconBg: "bg-moon-soft text-moon",
    title: "หนึ่งโมเมนต์ สองสูตรที่ดูแลต่างกัน",
    text: "ทุกโมเมนต์มีสูตร For People สำหรับคน และ For Paws สำหรับเพื่อนสี่ขา แยกสูตรให้ดูแลผมกับขนแบบที่แต่ละคนต้องการ แต่หยิบไปใช้คู่กันในรอบอาบน้ำเดียวกันได้",
  },
  {
    icon: <LeafIcon className="h-8 w-8" />,
    iconBg: "bg-leaf-soft text-leaf",
    title: "ส่วนผสมจากธรรมชาติ ในขวดที่มีเรื่องเล่า",
    text: "ลายเส้นวาดมือและสัญลักษณ์บนขวดเล่าเรื่องของแต่ละโมเมนต์ ตั้งแต่แดดของวันที่ออกไปวิ่งเล่น จนถึงจันทร์ของคืนที่ได้พักด้วยกัน",
  },
];

const collections: {
  mood: Mood;
  name: string;
  tagline: string;
  who: string;
  text: string;
  formulas: { label: string; detail: string }[];
}[] = [
  {
    mood: "fresh",
    name: "Fresh Together",
    tagline: "For every adventure we share.",
    who: "สำหรับคู่สายลุย",
    text: "หลังวิ่งเล่นหรือออกไปผจญภัยด้วยกัน กลับมาล้างฝุ่นและสิ่งสกปรก ให้ผมและขนสะอาดสดชื่น",
    formulas: [
      { label: "For People", detail: "สำหรับคน" },
      { label: "For Paws", detail: "สำหรับสุนัข" },
    ],
  },
  {
    mood: "soft",
    name: "Soft Together",
    tagline: "For every cuddle we share.",
    who: "สำหรับคู่สายกอด",
    text: "คืนที่อยากอยู่บ้านด้วยกัน อาบน้ำให้สบายตัวก่อนพัก แล้วค่อยซุกตัวกอดกันยาว ๆ",
    formulas: [
      { label: "For People", detail: "สำหรับคน" },
      { label: "For Paws", detail: "สำหรับเพื่อนสี่ขา" },
    ],
  },
];

const faqs = [
  {
    q: "เลือก Fresh Together หรือ Soft Together ดี",
    a: "ดูจากเวลาที่ใช้ด้วยกันบ่อย ๆ ถ้ามักกลับบ้านมาพร้อมฝุ่นจากการวิ่งเล่นหรือเที่ยวนอกบ้าน Fresh Together น่าจะเข้ากว่า ถ้าเวลาส่วนใหญ่คือนอนเล่นกอดกันอยู่บ้าน ลอง Soft Together ยังเลือกไม่ถูก ทักไลน์มาเล่าให้ฟังได้",
  },
  {
    q: "ใช้สูตร For People กับสัตว์เลี้ยงได้ไหม",
    a: "แต่ละโมเมนต์แยกเป็นสองสูตร For People สำหรับคน และ For Paws สำหรับเพื่อนสี่ขา แนะนำให้ใช้ตามที่ระบุบนขวด",
  },
  {
    q: "For Paws ใช้กับแมวได้ไหม",
    a: "For Paws ของ Fresh Together ทำมาสำหรับสุนัข ถ้าที่บ้านมีน้องแมว ทักไลน์มาถามก่อนได้เลย",
  },
  {
    q: "ดูส่วนผสมและสั่งซื้อได้ที่ไหน",
    a: "ทักไลน์มาบอกว่าสนใจโมเมนต์ไหน สูตรไหน แอดมินจะแจ้งรายละเอียดส่วนผสม ราคา และวิธีจัดส่งให้",
  },
];

/* ---------- หน้าเว็บ ---------- */

export default function Home() {
  return (
    <>
      {/* แถบบน */}
      <header className="sticky top-0 z-20 border-b border-sand bg-cream/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <a href="#top" className="flex items-center gap-2 font-display text-lg font-medium">
            <HeartIcon className="h-6 w-6 text-sun" />
            {site.name}
          </a>
          <nav className="hidden gap-6 text-ink-soft md:flex">
            <a href="#highlights" className="hover:text-ink">จุดเด่น</a>
            <a href="#collection" className="hover:text-ink">คอลเลกชัน</a>
            <a href="#faq" className="hover:text-ink">คำถาม</a>
            <a href="#contact" className="hover:text-ink">ติดต่อ</a>
          </nav>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* 1. ส่วนเปิดหน้า */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-sun-soft opacity-70"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-32 -right-24 h-80 w-80 rounded-full bg-moon-soft opacity-70"
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-10 md:grid-cols-2 md:pb-24 md:pt-16">
            <div className="text-center md:text-left">
              <p className="text-eyebrow font-semibold tracking-wide text-leaf">
                {site.name} · Paws &amp; People
              </p>
              <h1 className="mt-3 text-h1 font-semibold">
                ออกไปลุยด้วยกัน
                <br />
                กลับมากอดกัน
              </h1>
              <p className="mt-4 text-lead text-ink-soft">
                คอลเลกชันแชมพูสำหรับคนและเพื่อนสี่ขา
                เพื่อช่วงเวลาดี ๆ ที่ได้ดูแลกัน
              </p>
              <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row md:justify-start">
                <LineButton />
                <a
                  href="#collection"
                  className="rounded-full border-2 border-ink px-6 py-3 font-display font-medium transition hover:bg-ink hover:text-cream"
                >
                  ดูคอลเลกชัน
                </a>
              </div>
            </div>

            <div className="flex items-end justify-center gap-3 sm:gap-8">
              <div className="flex flex-col items-center">
                <div className="flex h-44 items-end rounded-[2rem] bg-sun-soft/70 px-2 pt-5 sm:h-72 sm:rounded-[2.5rem] sm:px-4">
                  <BottlePair mood="fresh" className="h-36 sm:h-64" />
                </div>
                <p className="mt-3 flex items-center gap-1 font-display text-sm sm:text-base">
                  <SunIcon className="h-5 w-5 text-sun" /> Fresh Together
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex h-44 items-end rounded-[2rem] bg-moon-soft/80 px-2 pt-5 sm:h-72 sm:rounded-[2.5rem] sm:px-4">
                  <BottlePair mood="soft" className="h-36 sm:h-64" />
                </div>
                <p className="mt-3 flex items-center gap-1 font-display text-sm sm:text-base">
                  <MoonIcon className="h-5 w-5 text-night" /> Soft Together
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. จุดเด่น 3 ข้อ */}
        <section id="highlights" className="scroll-mt-16 bg-white/60 py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-5">
            <SectionTitle eyebrow="ทำไมต้องเป็นคู่กัน" title="ดูแลกันได้ในรอบอาบน้ำเดียว" />
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {highlights.map((h) => (
                <article key={h.title} className="rounded-3xl bg-cream p-6 shadow-sm ring-1 ring-sand">
                  <div className={`inline-flex rounded-2xl p-3 ${h.iconBg}`}>{h.icon}</div>
                  <h3 className="mt-4 text-h3 font-medium">{h.title}</h3>
                  <p className="mt-2 text-ink-soft">{h.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. สินค้า */}
        <section id="collection" className="scroll-mt-16 py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-5">
            <SectionTitle
              eyebrow="คอลเลกชัน Paws & People"
              title="เลือกคู่จากโมเมนต์ที่ใช้ด้วยกัน"
              intro="สองโมเมนต์ แต่ละโมเมนต์มีสองขวด ขวดหนึ่งสำหรับคน อีกขวดสำหรับเพื่อนสี่ขา"
            />
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {collections.map((c) => {
                const fresh = c.mood === "fresh";
                return (
                  <article
                    key={c.name}
                    className={`flex flex-col overflow-hidden rounded-[2rem] ring-1 ${
                      fresh ? "bg-sun-soft/60 ring-sun-soft" : "bg-moon-soft/70 ring-moon-soft"
                    }`}
                  >
                    <div className="flex items-center gap-4 p-6 pb-0">
                      <span
                        className={`inline-flex rounded-full p-3 ${
                          fresh ? "bg-sun text-white" : "bg-night text-moon-soft"
                        }`}
                      >
                        {fresh ? <SunIcon className="h-7 w-7" /> : <MoonIcon className="h-7 w-7" />}
                      </span>
                      <div>
                        <p className="text-sm text-ink-soft">Collection</p>
                        <h3 className="text-h3 font-semibold">{c.name}</h3>
                      </div>
                    </div>
                    <div className="flex h-52 justify-center pt-4">
                      <BottlePair mood={c.mood} className="h-full" />
                    </div>
                    <div className="flex flex-1 flex-col bg-white/70 p-6">
                      <p className="italic text-ink-soft">{c.tagline}</p>
                      <p className="mt-1 font-display text-lg font-medium">{c.who}</p>
                      <p className="mt-2 text-ink-soft">{c.text}</p>
                      <ul className="mt-4 grid grid-cols-2 gap-3">
                        {c.formulas.map((f) => (
                          <li key={f.label} className="rounded-2xl bg-cream p-3 text-center ring-1 ring-sand">
                            <span className="flex items-center justify-center gap-1 font-display font-medium">
                              {f.label === "For Paws" ? (
                                <PawIcon className="h-4 w-4 text-ink" />
                              ) : (
                                <HeartIcon className="h-4 w-4 text-ink" />
                              )}
                              {f.label}
                            </span>
                            <span className="text-sm text-ink-soft">{f.detail}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-auto flex flex-col items-center gap-3 pt-6 sm:flex-row sm:justify-between">
                        <p className="text-sm text-ink-soft">ราคาและขนาด สอบถามทางไลน์</p>
                        <LineButton className="w-full px-5 py-3 text-base sm:w-auto">ทักไลน์เลย</LineButton>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. คำถามที่พบบ่อย */}
        <section id="faq" className="scroll-mt-16 bg-white/60 py-16 md:py-24">
          <div className="mx-auto max-w-3xl px-5">
            <SectionTitle eyebrow="คำถามที่พบบ่อย" title="สงสัยตรงไหน ดูตรงนี้ก่อน" />
            <div className="mt-10 space-y-3">
              {faqs.map((f) => (
                <details
                  key={f.q}
                  className="group rounded-2xl bg-cream p-5 ring-1 ring-sand open:shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-medium">
                    {f.q}
                    <span
                      aria-hidden="true"
                      className="shrink-0 text-2xl leading-none text-leaf transition group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-ink-soft">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 5. ติดต่อเรา */}
        <section id="contact" className="scroll-mt-16 py-16 md:py-24">
          <div className="mx-auto max-w-4xl px-5">
            <div className="relative overflow-hidden rounded-[2.5rem] bg-night px-6 py-12 text-center text-cream md:px-12">
              <SunIcon className="absolute -left-6 -top-6 h-28 w-28 text-sun opacity-30" />
              <MoonIcon className="absolute -bottom-6 -right-4 h-28 w-28 text-moon-soft opacity-20" />
              <p className="relative text-eyebrow font-semibold tracking-wide text-sun-soft">ติดต่อเรา</p>
              <h2 className="relative mt-2 text-h2 font-medium">อยากได้คู่ไหน ทักมาคุยกันได้</h2>
              <p className="relative mx-auto mt-3 max-w-xl text-moon-soft">
                เล่าให้ฟังได้เลยว่าเพื่อนสี่ขาที่บ้านเป็นสายลุยหรือสายกอด
                เดี๋ยวช่วยเลือกให้
              </p>
              <div className="relative mt-8 flex flex-col items-center gap-3">
                <LineButton />
                <p className="text-sm text-moon-soft">LINE ID: {site.lineId}</p>
                <div className="flex flex-wrap justify-center gap-3">
                  {site.phone && (
                    <a href={`tel:${site.phone}`} className="rounded-full border border-moon-soft px-5 py-2 hover:bg-moon-soft hover:text-night">
                      โทร {site.phone}
                    </a>
                  )}
                  {site.facebookUrl && (
                    <a href={site.facebookUrl} target="_blank" rel="noopener noreferrer" className="rounded-full border border-moon-soft px-5 py-2 hover:bg-moon-soft hover:text-night">
                      Facebook
                    </a>
                  )}
                  {site.instagramUrl && (
                    <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="rounded-full border border-moon-soft px-5 py-2 hover:bg-moon-soft hover:text-night">
                      Instagram
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 6. ส่วนท้าย */}
      <footer className="border-t border-sand pb-24 pt-8 md:pb-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-5 text-center text-sm text-ink-soft md:flex-row md:justify-between md:text-left">
          <p className="flex items-center gap-2 font-display text-base text-ink">
            <HeartIcon className="h-5 w-5 text-sun" /> {site.name}
          </p>
          <p>ผลิตภัณฑ์ดูแลคน สัตว์เลี้ยง และบ้าน ด้วยส่วนผสมจากธรรมชาติ</p>
          <p>© 2026 {site.name}</p>
        </div>
      </footer>

      {/* ปุ่มไลน์ลอยบนมือถือ */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-sand bg-cream/95 p-3 backdrop-blur md:hidden">
        <LineButton className="w-full" />
      </div>
    </>
  );
}
