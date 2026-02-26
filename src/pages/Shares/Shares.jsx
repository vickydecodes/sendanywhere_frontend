import { useEffect, useState } from "react";
import { useApi } from "../../context/ApiContext";
import { useNavigate } from "react-router-dom";
import { HiOutlineFolder } from "react-icons/hi";
import { LuDownload, LuCopy, LuCheck } from "react-icons/lu";
import { FaFileAlt } from "react-icons/fa";

export default function MyShares() {
  const { fetchMyShares } = useApi();
  const [shares, setShares] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loadShares = async () => {
      const data = await fetchMyShares();
      setShares(data || []);
      setLoading(false);
    };
    loadShares();
  }, []);

  const handleCopy = (code, id) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] relative overflow-hidden flex flex-col">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-60 -left-60 w-[500px] h-[500px] bg-violet-600/15 rounded-full blur-3xl" />
        <div className="absolute -bottom-60 -right-60 w-[500px] h-[500px] bg-indigo-600/15 rounded-full blur-3xl" />
      </div>
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-6 py-4 border-b border-white/5">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors duration-200 group"
        >
          <svg className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          <span className="text-sm font-medium">Back</span>
        </button>

        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-gradient-to-br from-violet-500 to-indigo-500 rounded-lg flex items-center justify-center">
            <HiOutlineFolder className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="text-white font-semibold text-sm">My Shares</span>
        </div>

        <div className="w-16" />
      </header>

      {/* Main */}
      <main className="relative z-10 flex flex-col items-center flex-1 px-4 py-12">
        <div className="w-full max-w-2xl">
          {/* Title */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white tracking-tight mb-2">
              My Shared{" "}
              <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
                Files
              </span>
            </h1>
            <p className="text-zinc-500 text-sm">
              {loading ? "Loading..." : shares.length === 0 ? "No files shared yet" : `${shares.length} file${shares.length !== 1 ? "s" : ""} shared`}
            </p>
          </div>

          {/* Content */}
          {loading ? (
            <div className="flex flex-col gap-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-20 bg-white/5 rounded-xl animate-pulse" />
              ))}
            </div>
          ) : shares.length === 0 ? (
            /* Empty state */
            <div className="relative">
              <div className="absolute -inset-[1px] bg-gradient-to-br from-violet-500/20 via-transparent to-indigo-500/20 rounded-2xl" />
              <div className="relative bg-[#0f0f18]/95 backdrop-blur-xl rounded-2xl p-16 flex flex-col items-center text-center shadow-2xl">
                <div className="w-16 h-16 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mb-4">
                  <HiOutlineFolder className="w-8 h-8 text-violet-400" />
                </div>
                <h2 className="text-white font-semibold text-lg mb-2">No shared files yet</h2>
                <p className="text-zinc-500 text-sm mb-6">Upload a file to start sharing with others</p>
                <button
                  onClick={() => navigate("/send")}
                  className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold py-2.5 px-6 rounded-xl text-sm transition-all duration-200 shadow-lg shadow-violet-500/25"
                >
                  Send a File
                </button>
              </div>
            </div>
          ) : (
            /* Shares list */
            <div className="flex flex-col gap-3">
              {shares.map((share) => (
                <div key={share.id} className="relative group">
                  <div className="absolute -inset-[1px] bg-gradient-to-r from-violet-500/10 via-transparent to-indigo-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative bg-white/5 hover:bg-white/8 border border-white/10 hover:border-white/15 rounded-xl px-5 py-4 flex items-center gap-4 transition-all duration-200">
                    {/* File icon */}
                    <div className="w-10 h-10 rounded-lg bg-violet-500/15 flex items-center justify-center shrink-0">
                      <FaFileAlt className="w-4 h-4 text-violet-400" />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium truncate">{share.original_name}</p>
                      <p className="text-zinc-600 text-xs mt-0.5">
                        {new Date(share.created_at).toLocaleString()}
                      </p>
                    </div>

                    {/* Code badge */}
                    <div className="shrink-0 hidden sm:flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-lg px-3 py-1.5">
                      <span className="text-zinc-300 text-xs font-mono tracking-widest">{share.code}</span>
                    </div>

                    {/* Actions */}
                    <div className="shrink-0 flex items-center gap-2">
                      <button
                        onClick={() => handleCopy(share.code, share.id)}
                        title="Copy code"
                        className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-all duration-200 text-zinc-400 hover:text-white"
                      >
                        {copiedId === share.id
                          ? <LuCheck className="w-3.5 h-3.5 text-violet-400" />
                          : <LuCopy className="w-3.5 h-3.5" />
                        }
                      </button>
                      <button
                        onClick={() => window.open(`${import.meta.env.VITE_FRONTEND_PORT}/download/${share.code}`)}
                        title="Download"
                        className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 flex items-center justify-center transition-all duration-200 shadow-sm shadow-violet-500/20"
                      >
                        <LuDownload className="w-3.5 h-3.5 text-white" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}