import Link from "next/link";

export default function CTA() {
  return (
    <section className="bg-slate-900 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-headings text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Your next application deserves a second read.
          </h2>
          <p className="mt-4 font-main leading-relaxed text-slate-300">
            Start with 2 free analyses. After that, token packs start at $5 for 5 analyses.{" "}
            <Link href="/store" className="text-white underline decoration-slate-500 underline-offset-4 hover:decoration-white">
              See pricing
            </Link>
          </p>
        </div>
        <Link
          href="/dashboard"
          className="w-fit shrink-0 rounded-full bg-[#f97316] px-7 py-3.5 font-main text-base font-semibold text-white transition-colors hover:bg-[#ea580c] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
        >
          Analyze my resume
        </Link>
      </div>
    </section>
  );
}
