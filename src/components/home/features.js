import { Target, Zap, TrendingUp } from "lucide-react";

const DEFAULT_FEATURES = [
  {
    icon: <Target className="w-12 h-12 text-[#f97316]" />,
    title: "Structure and formatting checks",
    description: "Rule-based checks for required sections, measurable achievements, strong action verbs, length, and line density.",
  },
  {
    icon: <Zap className="w-12 h-12 text-[#fb7185]" />,
    title: "Written feedback on every bullet",
    description: "An AI reviewer scores clarity and impact, then lists specific rewrites, highlights, and risks to fix.",
  },
  {
    icon: <TrendingUp className="w-12 h-12 text-[#f97316]" />,
    title: "Fit for the role you want",
    description: "Set a target role, seniority, and keywords in your Job Profile to get a match score and tailored suggestions.",
  },
];

export default function Features({
  features = DEFAULT_FEATURES,
  title = "Powerful Features to",
  highlight = " Boost Your Career",
  sectionId = "features",
}) {
  return (
    <section id={sectionId} className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-slate-900 mb-16">
          {title}
          {highlight ? (
            <span className="bg-gradient-to-r from-[#f97316] to-[#fb7185] bg-clip-text text-transparent">
              {highlight}
            </span>
          ) : null}
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="group bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl p-8 hover:border-rose-200 hover:bg-white transition-all transform hover:scale-105 hover:shadow-xl hover:shadow-rose-200/60"
            >
              <div className="mb-4 transform group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
