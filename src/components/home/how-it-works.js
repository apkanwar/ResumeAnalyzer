const STEPS = [
  {
    title: "Upload a PDF or DOCX",
    body: "Sign in with Google and drop in your resume. If you've filled in a Job Profile, we use it to judge fit.",
  },
  {
    title: "We pull it apart",
    body: "Your resume is split into contact details, experience, education, and skills, so every bullet can be checked on its own.",
  },
  {
    title: "Read your report",
    body: "Four scores, what's working, what's risky, and concrete rewrites. It usually takes about a minute.",
  },
];

export default function HowItWorks() {
  return (
    <section aria-labelledby="how-heading" className="border-t border-slate-200/80 px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 id="how-heading" className="font-headings text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          How it works
        </h2>

        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {STEPS.map((step, i) => (
            <li key={step.title} className="relative md:pt-8">
              {/* Connecting rule between steps on wide screens */}
              <span aria-hidden="true" className="absolute left-0 right-0 top-0 hidden h-px bg-slate-300 md:block" />
              <span
                aria-hidden="true"
                className="absolute -top-[5px] left-0 hidden h-[11px] w-[11px] rounded-full border-2 border-[#f97316] bg-white md:block"
              />
              <p className="font-main text-sm font-semibold text-[#c2410c]">Step {i + 1}</p>
              <h3 className="mt-2 font-headings text-xl font-semibold text-slate-900">{step.title}</h3>
              <p className="mt-3 max-w-sm font-main leading-relaxed text-slate-600">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
