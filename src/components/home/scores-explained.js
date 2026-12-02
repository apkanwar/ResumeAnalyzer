const SCORES = [
  {
    name: "Objective",
    body: "Rule-based checks: are the expected sections there, do your bullets include numbers, do they open with strong verbs, and is the length sensible.",
  },
  {
    name: "Design",
    body: "How easy the page is to scan: line density, clear section headings, and whether experience is broken into bullets.",
  },
  {
    name: "Subjective",
    body: "An AI reviewer reads it like a hiring manager would, judging clarity, specificity, and whether your impact comes through.",
  },
  {
    name: "Employer",
    body: "How closely the resume matches the role, seniority, industries, and must-have keywords you set in your Job Profile.",
  },
];

export default function ScoresExplained() {
  return (
    <section id="scores" aria-labelledby="scores-heading" className="scroll-mt-16 bg-white/70 px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-20">
        <div>
          <h2 id="scores-heading" className="font-headings text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Four scores, each measuring something different
          </h2>
          <p className="mt-5 max-w-md font-main leading-relaxed text-slate-600">
            Two come from fixed rules, so they&apos;re consistent from one upload to the next. Two come from an AI reviewer, which catches what rules can&apos;t.
          </p>
        </div>

        <dl className="divide-y divide-slate-200 border-y border-slate-200">
          {SCORES.map((s) => (
            <div key={s.name} className="grid gap-2 py-6 sm:grid-cols-[9rem_1fr] sm:gap-8">
              <dt className="font-headings text-lg font-semibold text-slate-900">{s.name}</dt>
              <dd className="font-main leading-relaxed text-slate-600">{s.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
