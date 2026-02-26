import { useNavigate } from "react-router-dom";
import { LuSend } from "react-icons/lu";
import { RiFolderReceivedFill } from "react-icons/ri";
import { HiOutlineFolder } from "react-icons/hi";
import { useApi } from "../../context/ApiContext";

export default function Main() {
  const navigate = useNavigate();
  const { user, logout } = useApi();

  const actions = [
    {
      label: "Send File",
      description: "Upload and share files instantly",
      icon: <LuSend className="w-6 h-6" />,
      page: "send",
      gradient: "from-violet-600 to-indigo-600",
      glow: "shadow-violet-500/25 hover:shadow-violet-500/40",
      iconBg: "bg-violet-500/20 text-violet-300",
    },
    {
      label: "Receive File",
      description: "Enter a code to download a file",
      icon: <RiFolderReceivedFill className="w-6 h-6" />,
      page: "receive",
      gradient: "from-indigo-600 to-blue-600",
      glow: "shadow-indigo-500/25 hover:shadow-indigo-500/40",
      iconBg: "bg-indigo-500/20 text-indigo-300",
    },
    {
      label: "My Shares",
      description: "Manage your shared files",
      icon: <HiOutlineFolder className="w-6 h-6" />,
      page: "shares",
      gradient: "from-blue-600 to-cyan-600",
      glow: "shadow-blue-500/25 hover:shadow-blue-500/40",
      iconBg: "bg-blue-500/20 text-blue-300",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0f] relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-60 -left-60 w-[500px] h-[500px] bg-violet-600/15 rounded-full blur-3xl" />
        <div className="absolute -bottom-60 -right-60 w-[500px] h-[500px] bg-indigo-600/15 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-purple-900/10 rounded-full blur-3xl" />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Top Bar */}
      <header className="relative z-10 flex items-center justify-between px-6 py-4 border-b border-white/5">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-indigo-500 rounded-lg flex items-center justify-center shadow-lg shadow-violet-500/25">
            <LuSend className="w-4 h-4 text-white" />
          </div>
          <span className="text-white font-semibold text-sm tracking-tight">FileShare</span>
        </div>

        {/* User + Logout */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-3 py-1.5">
            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center text-[10px] font-bold text-white uppercase">
              {(user || "U")[0]}
            </div>
            <span className="text-sm text-zinc-300 font-medium">{user || "User"}</span>
          </div>
          <button
            onClick={logout}
            className="text-xs text-zinc-500 hover:text-zinc-300 border border-white/10 hover:border-white/20 rounded-full px-3 py-1.5 transition-all duration-200"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-65px)] px-4 py-16">
        {/* Hero text */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 rounded-full px-4 py-1.5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
            <span className="text-xs text-violet-300 font-medium tracking-wide">Secure file transfer</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-4 leading-tight">
            Send Files{" "}
            <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
              Anywhere
            </span>
          </h1>
          <p className="text-zinc-500 text-lg max-w-sm mx-auto">
            Fast, secure, and simple file sharing — no limits.
          </p>
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-3xl">
          {actions.map(({ label, description, icon, page, gradient, glow, iconBg }) => (
            <button
              key={page}
              onClick={() => navigate(`/${page}`)}
              className={`group relative flex flex-col items-start gap-4 p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/8 backdrop-blur-sm transition-all duration-300 text-left shadow-xl ${glow} hover:shadow-2xl hover:border-white/20 hover:-translate-y-0.5`}
            >
              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl ${iconBg} flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}>
                {icon}
              </div>

              {/* Text */}
              <div>
                <h2 className="text-white font-semibold text-base mb-1">{label}</h2>
                <p className="text-zinc-500 text-sm leading-relaxed">{description}</p>
              </div>

              {/* Arrow */}
              <div className={`absolute bottom-5 right-5 w-7 h-7 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition-all duration-300`}>
                <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}