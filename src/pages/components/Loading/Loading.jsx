import Lottie from 'lottie-react';
import loading from '../../../assets/animations/loading.json';
import { LuSend } from 'react-icons/lu';

export default function Loading() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] relative overflow-hidden flex flex-col items-center justify-center">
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

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-6">
        {/* Logo */}
        <div className="flex items-center gap-2.5 mb-2">
          <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-indigo-500 rounded-lg flex items-center justify-center shadow-lg shadow-violet-500/25">
            <LuSend className="w-4 h-4 text-white" />
          </div>
          <span className="text-white font-bold text-base tracking-tight">SendEverywhere</span>
        </div>

        {/* Lottie */}
        <div className="w-48 h-48">
          <Lottie animationData={loading} loop={true} />
        </div>

        {/* Text */}
        <div className="flex flex-col items-center gap-2">
          <p className="text-white text-sm font-medium">Loading</p>
          <div className="flex items-center gap-1.5">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-bounce"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}