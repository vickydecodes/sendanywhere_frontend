/* eslint-disable react/no-unescaped-entities */
import { Link } from "react-router-dom";
import Lottie from "lottie-react";
import notfound from "../../../assets/animations/notfound.json";
import { LuSend, LuArrowLeft } from "react-icons/lu";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] relative overflow-hidden flex flex-col items-center justify-center px-4">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-60 -left-60 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-60 -right-60 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-3xl" />
      </div>
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Logo */}
      <div className="absolute top-5 left-6 flex items-center gap-2 z-10">
        <div className="w-7 h-7 bg-gradient-to-br from-violet-500 to-indigo-500 rounded-lg flex items-center justify-center shadow-lg shadow-violet-500/25">
          <LuSend className="w-3.5 h-3.5 text-white" />
        </div>
        <span className="text-white font-semibold text-sm">SendEverywhere</span>
      </div>

      {/* Card */}
      <div className="relative z-10 w-full max-w-xl">
        <div className="absolute -inset-[1px] bg-gradient-to-br from-violet-500/30 via-transparent to-indigo-500/30 rounded-2xl" />
        <div className="relative bg-[#0f0f18]/95 backdrop-blur-xl rounded-2xl p-10 shadow-2xl flex flex-col items-center text-center">

          {/* Lottie animation */}
          <div className="w-100 h-100">
            <Lottie animationData={notfound} loop={true} />
          </div>

          {/* 404 label */}
          <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 rounded-full px-4 py-1.5 mb-4 mt-3">
            <span className="text-xs text-violet-300 font-bold tracking-widest">404</span>
          </div>

          <h1 className="text-2xl font-bold text-white mb-3 tracking-tight">
            Page Not{" "}
            <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
              Found
            </span>
          </h1>

          <p className="text-zinc-500 text-sm leading-relaxed mb-8 max-w-xs">
            The page you're looking for doesn't exist or has been moved.
          </p>

          <Link
            to="/"
            className="flex items-center gap-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold px-6 py-3 rounded-xl text-sm transition-all duration-200 shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40"
          >
            <LuArrowLeft className="w-4 h-4" />
            Go Back Home
          </Link>
        </div>
      </div>
    </div>
  );
}