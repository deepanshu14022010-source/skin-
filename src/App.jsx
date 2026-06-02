import { cloneElement } from "react";
import {
  ArrowUpRight,
  BadgeCheck,
  Camera,
  ChevronRight,
  LockKeyhole,
  ScanFace,
  ShieldCheck,
  Sparkles,
  Timer,
} from "lucide-react";
import { motion } from "motion/react";
import heroImage from "./assets/akrivo-hero.png";

const features = [
  {
    title: "AI Skin Insight",
    icon: <ScanFace />,
    delay: 0.1,
    description:
      "Understand your skin goals with clear, friendly guidance that turns confusing skincare choices into confident next steps.",
    gradient: "linear-gradient(137deg, #FF3D77 0%, #FFB1CE 45%, #FF9D3C 100%)",
  },
  {
    title: "Routine Builder",
    icon: <Sparkles />,
    delay: 0.2,
    description:
      "Create a calm daily routine around products, timing, reminders, and habits that feel easy enough to actually follow.",
    gradient: "linear-gradient(137deg, #FFFFFF 0%, #7DD3FC 45%, #06B6D4 100%)",
  },
  {
    title: "Glow Tracker",
    icon: <Camera />,
    delay: 0.3,
    description:
      "Track visible changes over time with progress moments, smart check-ins, and privacy-first tools made for real life.",
    gradient: "linear-gradient(137deg, #4361EE 0%, #E0AEFF 45%, #F72585 100%)",
  },
];

const highlights = [
  "Personalized journeys",
  "Progress memories",
  "Smart reminders",
  "Privacy-first by design",
];

const launchStats = [
  { label: "Launch Focus", value: "Skincare AI" },
  { label: "Experience", value: "Mobile-first" },
  { label: "Founder", value: "16 years old" },
];

function FeatureCard({ title, description, icon, gradient, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut", delay }}
      className="relative flex w-full max-w-[260px] flex-col items-start justify-start group mx-auto md:max-w-[300px]"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[260px] w-full rounded-[40px] opacity-60 transition duration-500 group-hover:opacity-85 md:h-[300px]"
        style={{ background: gradient, filter: "blur(45px)" }}
      />
      <div
        className="relative z-10 h-[260px] self-stretch overflow-hidden rounded-[40px] border-8 border-transparent md:h-[300px]"
        style={{
          background: `linear-gradient(#1A1A1C, #1A1A1C) padding-box, ${gradient} border-box`,
        }}
      >
        <div className="flex h-full w-full flex-col justify-between p-7">
          <div className="flex items-center justify-between">
            <div className="text-white/90">
              {ReactCloneIcon(icon)}
            </div>
            <BadgeCheck size={24} strokeWidth={2.3} className="text-white/30" />
          </div>
          <div>
            <h2 className="mb-3 text-xl font-medium tracking-tight text-white">
              {title}
            </h2>
            <p className="text-[14px] font-normal leading-[1.6] text-gray-400 selection:bg-white/20">
              {description}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ReactCloneIcon(icon) {
  return cloneElement(icon, { size: 32, strokeWidth: 2.5 });
}

function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0A0A0B] flex flex-col items-center justify-center p-6 font-sans text-white md:p-12">
      <section className="flex w-full max-w-[1080px] flex-col items-center gap-12">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium uppercase tracking-[0.22em] text-white/70 shadow-[0_0_28px_rgba(255,177,206,0.12)]">
              <LockKeyhole size={14} strokeWidth={2.4} />
              Coming Soon
            </div>
            <h1 className="mx-auto max-w-4xl text-balance text-5xl font-semibold leading-[0.98] tracking-tight text-white sm:text-6xl md:text-7xl lg:mx-0">
              Akrivo Skin
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-7 text-gray-300 md:text-lg lg:mx-0">
              Your future skincare companion, built to make routines smarter,
              progress easier to see, and self-care feel beautifully simple.
            </p>
            <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <a
                href="https://deepanshu-portfolio-1hvx.onrender.com/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-black transition hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-white/40"
              >
                Meet the Founder
                <ArrowUpRight size={17} strokeWidth={2.6} />
              </a>
              <a
                href="#features"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/[0.08] focus:outline-none focus:ring-2 focus:ring-white/20"
              >
                Explore Features
                <ChevronRight size={17} strokeWidth={2.6} />
              </a>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-2 rounded-[28px] border border-white/10 bg-white/[0.03] p-2">
              {launchStats.map((stat) => (
                <div key={stat.label} className="rounded-[20px] bg-black/20 px-3 py-4">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-white/40">
                    {stat.label}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-white md:text-base">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.12 }}
            className="relative mx-auto w-full max-w-[520px]"
          >
            <div className="absolute inset-8 rounded-full bg-[linear-gradient(137deg,#FF3D77_0%,#7DD3FC_48%,#F72585_100%)] opacity-45 blur-[70px]" />
            <div className="relative overflow-hidden rounded-[34px] border border-white/10 bg-white/[0.04] p-2 shadow-2xl shadow-black/50">
              <img
                src={heroImage}
                alt="A premium skincare app mockup with serum bottles"
                className="aspect-[4/3] w-full rounded-[26px] object-cover"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-white/10 bg-black/55 px-4 py-3 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="grid size-9 place-items-center rounded-full bg-white text-black">
                    <ShieldCheck size={18} strokeWidth={2.5} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Private Skin Journey</p>
                    <p className="text-xs text-white/55">Built for trust and clarity</p>
                  </div>
                </div>
                <Timer size={20} strokeWidth={2.4} className="text-white/70" />
              </div>
            </div>
          </motion.div>
        </div>

        <div
          id="features"
          className="grid w-full max-w-[936px] scroll-mt-8 grid-cols-1 gap-10 md:grid-cols-3 md:gap-3 lg:gap-3"
        >
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.42 }}
          className="grid w-full max-w-[936px] gap-5 border-t border-white/10 pt-8 md:grid-cols-[1fr_auto] md:items-center"
        >
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-white/45">
              Founded by Deepanshu Sharma
            </p>
            <h2 className="mt-3 max-w-2xl text-2xl font-medium tracking-tight text-white md:text-3xl">
              Built by a 16-year-old tech founder with a sharp eye for
              beautiful, useful technology.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-gray-400 md:text-base">
              Akrivo Skin is starting with a simple belief: skincare should feel
              intelligent, personal, and exciting without becoming overwhelming.
            </p>
          </div>
          <a
            href="https://deepanshu-portfolio-1hvx.onrender.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 w-fit items-center gap-2 rounded-full border border-white/15 bg-white px-5 text-sm font-semibold text-black transition hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-white/40"
          >
            Visit Portfolio
            <ArrowUpRight size={17} strokeWidth={2.6} />
          </a>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.55 }}
          className="flex w-full max-w-[936px] flex-wrap justify-center gap-3 text-sm text-white/70"
        >
          {highlights.map((item) => (
            <li
              key={item}
              className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2"
            >
              {item}
            </li>
          ))}
        </motion.ul>
      </section>
    </main>
  );
}

export default App;
