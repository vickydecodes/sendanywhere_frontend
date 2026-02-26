/* eslint-disable no-unused-vars */
/* eslint-disable react/no-unescaped-entities */
import { useNavigate } from "react-router-dom";
import { LuSend, LuArrowRight, LuUpload, LuDownload } from "react-icons/lu";
import { RiFolderReceivedFill } from "react-icons/ri";
import { HiOutlineShieldCheck } from "react-icons/hi";

export default function Landing() {
  const navigate = useNavigate();

  const features = [
    {
      icon: <LuUpload className="w-5 h-5" />,
      title: "Easy Upload",
      description: "Upload files instantly and generate a unique shareable code in seconds.",
      iconBg: "bg-violet-500/15 text-violet-400",
      border: "hover:border-violet-500/30",
    },
    {
      icon: <RiFolderReceivedFill className="w-5 h-5" />,
      title: "Quick Receive",
      description: "Enter the code and download files securely — no account needed to receive.",
      iconBg: "bg-indigo-500/15 text-indigo-400",
      border: "hover:border-indigo-500/30",
    },
    {
      icon: <HiOutlineShieldCheck className="w-5 h-5" />,
      title: "Secure Access",
      description: "Authenticated sharing ensures every file transfer is safe and private.",
      iconBg: "bg-violet-500/15 text-violet-400",
      border: "hover:border-violet-500/30",
    },
  ];

  const steps = [
    { number: "01", label: "Upload your file", icon: <LuUpload className="w-4 h-4" /> },
    { number: "02", label: "Share the generated code", icon: <LuSend className="w-4 h-4" /> },
    { number: "03", label: "Recipient downloads instantly", icon: <LuDownload className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0f] relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-80 -left-80 w-[700px] h-[700px] bg-violet-600/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -right-60 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-60 left-1/3 w-[400px] h-[400px] bg-violet-900/15 rounded-full blur-3xl" />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      {/* ── Navbar ── */}
      <nav className="relative z-10 flex items-center justify-between px-6 md:px-12 py-5 border-b border-white/5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-indigo-500 rounded-lg flex items-center justify-center shadow-lg shadow-violet-500/25">
            <LuSend className="w-4 h-4 text-white" />
          </div>
          <span className="text-white font-bold text-base tracking-tight">SendEverywhere</span>
        </div>
        <button
          onClick={() => navigate("/login")}
          className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white text-sm font-medium px-4 py-2 rounded-full transition-all duration-200"
        >
          Get Started <LuArrowRight className="w-3.5 h-3.5" />
        </button>
      </nav>

      {/* ── Hero ── */}
      <section className="relative z-10 flex flex-col items-center text-center px-4 pt-24 pb-28">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 rounded-full px-4 py-1.5 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
          <span className="text-xs text-violet-300 font-medium tracking-wide">Fast & Secure File Sharing</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.05] mb-6 max-w-3xl">
          Share Files{" "}
          <span className="bg-gradient-to-r from-violet-400 via-indigo-400 to-violet-400 bg-clip-text text-transparent">
            Instantly
          </span>
        </h1>

        <p className="text-zinc-400 text-lg max-w-lg mb-10 leading-relaxed">
          Upload a file, get a code, and let anyone download it securely.
          Fast, simple, no complications.
        </p>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/login")}
            className="flex items-center gap-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold px-6 py-3 rounded-xl text-sm transition-all duration-200 shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50"
          >
            Start Sharing <LuArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => document.getElementById("how-it-works").scrollIntoView({ behavior: "smooth" })}
            className="text-zinc-400 hover:text-white text-sm font-medium px-6 py-3 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-200"
          >
            How it works
          </button>
        </div>

        {/* Hero visual */}
        <div className="mt-20 relative w-full max-w-lg">
          <div className="absolute -inset-[1px] bg-gradient-to-br from-violet-500/30 via-transparent to-indigo-500/30 rounded-2xl" />
          <div className="relative bg-[#0f0f18]/95 backdrop-blur-xl rounded-2xl p-6 border border-white/5 shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
                <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
                <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
              </div>
              <div className="flex-1 h-5 bg-white/5 rounded-md" />
            </div>
            <div className="border-2 border-dashed border-violet-500/30 rounded-xl p-8 flex flex-col items-center gap-3 bg-violet-500/5">
              <div className="w-10 h-10 rounded-xl bg-violet-500/20 flex items-center justify-center">
                <LuUpload className="w-5 h-5 text-violet-400" />
              </div>
              <p className="text-zinc-400 text-sm">Drop your file here</p>
            </div>
            <div className="mt-4 flex items-center justify-between bg-white/5 rounded-xl px-4 py-3">
              <span className="text-zinc-500 text-xs">Generated code</span>
              <span className="text-white font-mono font-bold tracking-[0.25em] text-sm">A7K3M9</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="relative z-10 px-4 md:px-12 pb-28">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">Everything you need</h2>
            <p className="text-zinc-500 text-sm">Simple tools for fast and secure file sharing.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {features.map(({ icon, title, description, iconBg, border }) => (
              <div
                key={title}
                className={`group bg-white/5 border border-white/10 ${border} rounded-2xl p-6 flex flex-col gap-4 transition-all duration-300 hover:bg-white/8`}
              >
                <div className={`w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center`}>
                  {icon}
                </div>
                <div>
                  <h3 className="text-white font-semibold text-base mb-1.5">{title}</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section id="how-it-works" className="relative z-10 px-4 md:px-12 pb-28">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">How it works</h2>
            <p className="text-zinc-500 text-sm">Three steps. That's all it takes.</p>
          </div>

          <div className="relative flex flex-col md:flex-row items-center gap-4">
            {/* Connector line */}
            <div className="hidden md:block absolute top-10 left-[calc(16.6%+1rem)] right-[calc(16.6%+1rem)] h-[1px] bg-gradient-to-r from-violet-500/30 via-indigo-500/30 to-violet-500/30" />

            {steps.map(({ number, label, icon }, i) => (
              <div key={number} className="flex-1 flex flex-col items-center text-center gap-3">
                <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-500/20 to-indigo-500/20 border border-violet-500/30 flex flex-col items-center justify-center gap-1 shadow-lg shadow-violet-500/10">
                  <span className="text-[10px] text-violet-400 font-bold tracking-widest">{number}</span>
                  <div className="text-white">{icon}</div>
                </div>
                <p className="text-zinc-300 text-sm font-medium max-w-[120px] leading-snug">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative z-10 px-4 pb-28">
        <div className="max-w-2xl mx-auto relative">
          <div className="absolute -inset-[1px] bg-gradient-to-br from-violet-500/40 via-transparent to-indigo-500/40 rounded-3xl" />
          <div className="relative bg-[#0f0f18]/90 backdrop-blur-xl rounded-3xl px-8 py-16 flex flex-col items-center text-center border border-white/5 shadow-2xl">
            <div className="w-14 h-14 bg-gradient-to-br from-violet-500 to-indigo-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-violet-500/30">
              <LuSend className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">Ready to Share?</h2>
            <p className="text-zinc-500 text-sm mb-8 max-w-sm">
              Create a free account and start sending files to anyone, anywhere — in seconds.
            </p>
            <button
              onClick={() => navigate("/login")}
              className="flex items-center gap-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold px-8 py-3.5 rounded-xl text-sm transition-all duration-200 shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50"
            >
              Create Account <LuArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="relative z-10 border-t border-white/5 px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-gradient-to-br from-violet-500 to-indigo-500 rounded-md flex items-center justify-center">
            <LuSend className="w-3 h-3 text-white" />
          </div>
          <span className="text-zinc-600 text-xs font-medium">SendEverywhere</span>
        </div>
        <p className="text-zinc-700 text-xs">© 2026 SendEverywhere. Built with ❤️</p>
      </footer>
    </div>
  );
}