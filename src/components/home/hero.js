import Link from "next/link";
import ScoreRing from "@/components/ring";

// Illustrative values only; the card is labelled as a sample.
const SAMPLE_SCORES = [
  { label: "Objective", value: 78 },
  { label: "Design", value: 84 },
  { label: "Subjective", value: 69 },
  { label: "Employer", value: 57 },
];

const SAMPLE_NOTES = [
  "“Worked on the checkout redesign” doesn’t say what changed. Lead with the result: what you shipped, and by how much it moved conversion.",
  "Your Job Profile asks for TypeScript, but it only appears once, in your skills list. Show it inside a project or role bullet.",
];

export default function Hero() {
  return (
    <section className="px-4 pb-20 pt-32 sm:px-6 lg:px-8 lg:pb-28 lg:pt-40">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <h1 className="font-headings text-[2.5rem] font-semibold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.5rem]">
            See your resume the way a hiring manager reads it.
          </h1>
          <p className="mt-6 max-w-xl font-main text-lg leading-relaxed text-slate-600">
            Upload your resume and get four scores, specific rewrites for weak bullets, and an honest read on how well it fits the role you&apos;re targeting.
          </p>

          <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
            <Link
              href="/dashboard"
              className="rounded-full bg-[#f97316] px-7 py-3.5 font-main text-base font-semibold text-white transition-colors hover:bg-[#ea580c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f97316] focus-visible:ring-offset-2"
            >
              Analyze my resume
            </Link>
            <a
              href="#sample-report"
              className="font-main text-base font-medium text-slate-700 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-slate-900 hover:decoration-slate-500"
            >
              See what a report looks like &darr;
            </a>
          </div>
          <p className="mt-4 font-main text-sm text-slate-500">
            2 free analyses &middot; no card needed
          </p>
        </div>

        <figure
          id="sample-report"
          className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_2px_rgb(15_23_42/0.04),0_12px_32px_-12px_rgb(15_23_42/0.12)] sm:p-8"
        >
          <div className="flex items-baseline justify-between gap-4 border-b border-slate-100 pb-4">
            <p className="font-headings text-lg font-semibold text-slate-900">Resume report</p>
            <p className="font-main text-xs font-medium uppercase tracking-wider text-slate-400">Sample</p>
          </div>

          <dl className="grid grid-cols-2 gap-x-4 gap-y-6 py-6 sm:grid-cols-4">
            {SAMPLE_SCORES.map((s) => (
              <div key={s.label} className="flex flex-col items-center gap-2">
                <dt className="order-2 font-main text-sm font-medium text-slate-600">{s.label}</dt>
                <dd className="order-1">
                  <ScoreRing value={s.value} size={76} stroke={7} />
                </dd>
              </div>
            ))}
          </dl>

          <div className="space-y-4 border-t border-slate-100 pt-6">
            <p className="font-main text-xs font-semibold uppercase tracking-wider text-slate-400">Reviewer notes</p>
            {SAMPLE_NOTES.map((note) => (
              <p key={note} className="border-l-2 border-[#f97316] pl-4 font-main text-sm leading-relaxed text-slate-700">
                {note}
              </p>
            ))}
          </div>

          <figcaption className="mt-6 font-main text-xs text-slate-500">
            Illustrative example. Your report is built from your own resume and Job Profile.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
