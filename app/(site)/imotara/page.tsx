// /app/(site)/imotara/page.tsx
/* eslint-disable react/no-unescaped-entities */
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import ImotaraArt from "@/components/ImotaraArt";
import { canonical, site } from "@/lib/seo";

const IMOTARA_URL = "https://www.imotara.com/";

export const metadata: Metadata = {
  title: "Imotara — CSR & Philanthropic Initiative | Soumen Roy",
  description:
    "Imotara is a philanthropic mental-wellness movement started by Soumen Roy — for young minds building a healthier relationship with technology, and for older people looking for trust and company. Free, private, in 22 languages.",
  alternates: { canonical: canonical("/imotara") },
  openGraph: {
    title: "Imotara — CSR & Philanthropic Initiative | Soumen Roy",
    description:
      "A philanthropic mental-wellness movement for young minds and older hearts — free, private and in 22 languages.",
    url: canonical("/imotara"),
    type: "website",
    images: [{ url: "/og?title=Imotara+Initiative&sub=Emotional+wellness+for+the+next+generation", width: 1200, height: 630 }],
  },
};

const languages = [
  "Bengali", "Hindi", "Tamil", "Telugu", "Kannada",
  "Malayalam", "Gujarati", "Punjabi", "Odia", "Marathi",
  "Arabic", "Chinese", "Japanese", "Spanish", "French",
  "German", "Portuguese", "Russian", "Indonesian", "Hebrew",
  "English", "+ more",
];

const IL = "inline-flex items-center gap-1 text-accent hover:underline underline-offset-2 transition-colors";

export default function ImotaraPage() {
  return (
    <div className="max-w-6xl mx-auto py-12 px-6">
      <BreadcrumbJsonLd items={[{ name: "Initiatives — Imotara", href: "/imotara" }]} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Imotara",
            "url": IMOTARA_URL,
            "description":
              "A CSR and philanthropic mental-wellness initiative: for young people, resilience and a healthier relationship with technology; for older people, trust and company that ease loneliness. Free and in 22 languages.",
            "founder": {
              "@type": "Person",
              "name": "Soumen Roy",
              "url": site.url
            },
            "keywords":
              "mental wellness, philanthropic initiative, CSR, youth mental health, loneliness, older people"
          }),
        }}
      />

      {/* ── Header ─────────────────────────────────────────────────── */}
      <header className="mb-10">
        <div className="flex flex-col sm:flex-row sm:items-center gap-6">
          {/* Mark-only asset (heart + star, no wordmark): a circular badge would
              clip the "Imotara" lettering, and the H1 alongside already says it.
              The white plate keeps the mark off the slate-900 background. */}
          <a
            href={IMOTARA_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Imotara (opens in a new tab)"
            className="group shrink-0 self-start sm:self-auto rounded-full bg-white p-1 ring-1 ring-white/15 shadow-lg shadow-black/20 hover:ring-accent/40 hover:shadow-accent/10 hover:-translate-y-0.5 transition-all duration-200"
          >
            <Image
              src="/images/imotara-mark.png"
              alt="Imotara logo"
              width={128}
              height={128}
              priority
              className="h-20 w-20 sm:h-24 sm:w-24 object-contain group-hover:scale-[1.03] transition-transform duration-200"
            />
          </a>

          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-3">
              CSR &amp; Philanthropic Initiative · Founded by Soumen Roy
            </div>
            <h1 className="text-3xl font-bold">
              <a
                href={IMOTARA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:opacity-80 transition-opacity"
              >
                Imotara ↗
              </a>
            </h1>
            <p className="mt-1 text-lg text-slate-400 font-medium">
              <a href={IMOTARA_URL} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                An Emotion-Aware Companion for Human Flourishing
              </a>
            </p>
          </div>
        </div>

        <p className="mt-6 text-slate-300 leading-relaxed">
          <a href={IMOTARA_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-slate-200 hover:text-accent transition-colors">Imotara</a>{" "}
          is a CSR and philanthropic mental-wellness movement that I started and continue to carry
          forward. It answers a quiet but growing crisis: the erosion of genuine emotional
          intelligence and authentic human connection in an age of algorithmic dependency. For
          young people, it builds resilience and a healthier relationship with technology. For
          older people, it is a place of trust and company that eases loneliness.
        </p>

        <ImotaraArt />
      </header>

      {/* ── The Challenge ───────────────────────────────────────────── */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-accent">The Challenge We Must Address</h2>
        <p className="mt-3 text-slate-300 leading-relaxed">
          We have built remarkable AI systems — and in doing so, created a generation that increasingly
          outsources its inner life to them. Gen Z and Gen Alpha have grown up entirely surrounded by
          algorithmic content, AI assistants, and social platforms engineered for maximum engagement.
          The consequence is not just screen addiction — it is a deeper fragility: a reduced capacity
          to sit with discomfort, name emotions, or navigate difficulty without an external prompt.
        </p>
        <p className="mt-3 text-slate-300 leading-relaxed">
          The mental health data is stark. Anxiety, loneliness, and emotional dysregulation among
          young people are at generational highs — yet the dominant technological response has been
          to offer more AI, more engagement, more algorithmic mediation. This is the wrong answer.
          The right answer is technology that teaches humans to need it less.
        </p>
        <p className="mt-3 text-slate-300 leading-relaxed">
          That conviction is the foundation of{" "}
          <a href={IMOTARA_URL} target="_blank" rel="noopener noreferrer" className={IL}>Imotara ↗</a>.
        </p>
      </section>

      {/* ── Origin Story ────────────────────────────────────────────── */}
      <section className="mb-10 rounded-xl border border-white/10 bg-gradient-to-b from-transparent to-white/2 p-6">
        <h2 className="text-2xl font-semibold text-accent">
          <a href={IMOTARA_URL} target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
            Where This Began ↗
          </a>
        </h2>
        <p className="mt-4 text-slate-300 leading-relaxed">
          <a href={IMOTARA_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-slate-200 hover:text-accent transition-colors">Imotara</a>{" "}
          was not born in a boardroom. It began in a quieter place — in the concern of two
          mothers, Saswati and Parbati, who noticed what no report card could show: a child smiling
          less, a door closing faster, a growing silence that didn't have words.
        </p>
        <p className="mt-3 text-slate-300 leading-relaxed">
          They didn't want a perfect child. They wanted a safe one. They wished there was a gentle
          space where feelings could be spoken without fear, without judgement, without turning into
          a fight. That wish became the seed of this initiative.
        </p>
        <p className="mt-4 text-slate-400 italic text-sm leading-relaxed">
          "For Saswati. For Parbati. For every parent who loves deeply — and every child who needs
          a place to breathe."
        </p>
        <p className="mt-4 text-slate-300 leading-relaxed">
          After 28+ years in technology, I recognised both the possibility and the moral
          responsibility. The principles that matter in serious enterprise work — privacy by design,
          respect for people's data, reaching people in their own language — could be turned toward
          a more fundamental challenge: helping human beings understand themselves, and making sure
          nobody, young or old, has to feel alone with what they feel.
        </p>
      </section>

      {/* ── What Imotara Is ─────────────────────────────────────────── */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-accent">
          <a href={IMOTARA_URL} target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
            What Imotara Is ↗
          </a>
        </h2>
        <p className="mt-3 text-slate-300 leading-relaxed">
          <a href={IMOTARA_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-slate-200 hover:text-accent transition-colors">Imotara</a>{" "}
          is a gentle, private space to talk about what you feel, without fear and without
          judgement. For young people, it helps build emotional vocabulary, resilience and a
          healthier relationship with technology. For older people, it offers trust and company
          that ease loneliness. It is free, it carries no ads, and it is offered in 22 languages.
        </p>
      </section>

      {/* ── Language Reach ───────────────────────────────────────────── */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-accent">
          <a href={IMOTARA_URL} target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
            Reaching Across Languages ↗
          </a>
        </h2>
        <p className="mt-3 text-slate-300 leading-relaxed">
          Mental health support should not be a privilege of those who speak English.{" "}
          <a href={IMOTARA_URL} target="_blank" rel="noopener noreferrer" className={IL}>Imotara's ↗</a>{" "}
          support is offered in 22 languages, with particular depth for Indian regional
          languages, so that children
          across the subcontinent can express themselves in the tongue they think and dream in.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {languages.map((lang) => (
            <a
              key={lang}
              href={IMOTARA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 rounded-full text-xs border border-white/10 bg-white/3 text-slate-300 hover:border-accent/40 hover:text-accent transition-colors"
            >
              {lang}
            </a>
          ))}
        </div>
      </section>

      {/* ── Philanthropic Model ──────────────────────────────────────── */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-accent">A Philanthropic, Not Commercial, Model</h2>
        <p className="mt-3 text-slate-300 leading-relaxed">
          <a href={IMOTARA_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-slate-200 hover:text-accent transition-colors">Imotara</a>{" "}
          is deliberately structured to resist the incentives that corrupt most consumer
          technology. There are no ads. There is no engagement optimisation. The core emotional
          support experience has no paywall. Donations are strictly optional and never influence
          what any user can access.
        </p>
        <ul className="mt-4 list-disc pl-6 space-y-2 text-slate-400">
          <li><strong className="text-slate-300">No paywall on emotional support.</strong> Emotional support is free and ungated, for everyone.</li>
          <li><strong className="text-slate-300">Donations fund reach, not features.</strong> Optional contributions help the initiative reach more people in more languages — never to unlock anything.</li>
          <li><strong className="text-slate-300">No data monetisation, ever.</strong> Emotional conversations are the most intimate form of human expression. They are not an asset class.</li>
          <li><strong className="text-slate-300">Open to partnerships with schools, NGOs, and mental health organisations</strong> who share the mission of making emotional wellness accessible to all young people.</li>
        </ul>
      </section>

      {/* ── Why This Matters Now ────────────────────────────────────── */}
      <section className="mb-10 rounded-xl border border-white/10 bg-gradient-to-b from-transparent to-white/2 p-6">
        <h2 className="text-2xl font-semibold text-accent">Why This Matters — Now</h2>
        <p className="mt-3 text-slate-300 leading-relaxed">
          The leaders who built the internet did not fully anticipate the social consequences of
          algorithmic engagement. We are living with those consequences today — in youth mental
          health statistics, in declining attention spans, in a generation that finds it harder to
          be alone with their thoughts than any generation before them.
        </p>
        <p className="mt-3 text-slate-300 leading-relaxed">
          Those of us who understand how these systems work — who have built data platforms,
          designed AI pipelines, and led technology organisations — carry a specific responsibility.
          We cannot simply build more powerful systems and leave the consequences to be sorted out
          later. We must also build systems that repair, that restore, that serve human flourishing
          rather than merely human attention.
        </p>
        <p className="mt-3 text-slate-300 leading-relaxed">
          <a href={IMOTARA_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-slate-200 hover:text-accent transition-colors">Imotara</a>{" "}
          is my attempt to honour that responsibility — a movement I started and carry forward,
          toward a goal that is entirely non-commercial: helping a child find words for what they
          feel, and giving an older person trust and company, in the language they speak, on the
          device they have, wherever they are.
        </p>
      </section>

      {/* ── CTA ─────────────────────────────────────────────────────── */}
      <div className="mt-8 rounded-xl border border-white/10 p-6 bg-gradient-to-b from-transparent to-white/2">
        <h3 className="text-lg font-semibold">Interested in partnering or learning more?</h3>
        <p className="mt-2 text-slate-300">
          If you represent a school, mental health NGO, research institution, or community
          organisation and want to explore how{" "}
          <a href={IMOTARA_URL} target="_blank" rel="noopener noreferrer" className={IL}>Imotara ↗</a>{" "}
          could support the young people in your care — I would be glad to speak with you.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-accent text-accent-ink font-medium hover:opacity-95 transition"
          >
            Get in touch
          </Link>
          <a
            href={IMOTARA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/10 text-sm hover:bg-white/5 transition"
          >
            Visit Imotara →
          </a>
        </div>
      </div>

    </div>
  );
}
