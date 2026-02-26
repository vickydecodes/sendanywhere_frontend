import { useApi } from "../../context/ApiContext";
import { useNavigate } from "react-router-dom";
import { LuDownload, LuFileDown } from "react-icons/lu";
import { RiFolderReceivedFill } from "react-icons/ri";
import { FaFileAlt } from "react-icons/fa";

export default function Receive() {
  const { file, handleInput, handleDownload, handleReceiveFile } = useApi();
  const navigate = useNavigate();

  const hasFile = file.fileUrl !== "";

  return (
    <div className="min-h-screen bg-[#0a0a0f] relative overflow-hidden flex flex-col">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-60 -right-60 w-[500px] h-[500px] bg-indigo-600/15 rounded-full blur-3xl" />
        <div className="absolute -bottom-60 -left-60 w-[500px] h-[500px] bg-blue-600/15 rounded-full blur-3xl" />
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
          onClick={() => navigate("/app")}
          className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors duration-200 group"
        >
          <svg className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          <span className="text-sm font-medium">Back</span>
        </button>

        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-gradient-to-br from-violet-500 to-indigo-500 rounded-lg flex items-center justify-center">
            <RiFolderReceivedFill className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="text-white font-semibold text-sm">Receive File</span>
        </div>

        <div className="w-16" />
      </header>

      {/* Main */}
      <main className="relative z-10 flex flex-col items-center justify-center flex-1 px-4 py-12">
        <div className="w-full max-w-md">
          {!hasFile && (
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-white tracking-tight mb-2">
                Receive a{" "}
                <span className="bg-gradient-to-r from-violet-500 to-indigo-500 bg-clip-text text-transparent">
                  File
                </span>
              </h1>
              <p className="text-zinc-500 text-sm">Enter the code shared with you to download</p>
            </div>
          )}

          {/* Card */}
          <div className="relative">
            <div className="absolute -inset-[1px] bg-gradient-to-br from-violet-500/30 via-transparent to-indigo-500/30 rounded-2xl" />
            <div className="relative bg-[#0f0f18]/95 backdrop-blur-xl rounded-2xl p-8 shadow-2xl">

              {!hasFile ? (
                <form onSubmit={handleReceiveFile} className="flex flex-col gap-4">
                  {/* Code input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
                      File Code
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none">
                        <LuFileDown className="w-4 h-4 text-zinc-600" />
                      </div>
                      <input
                        type="text"
                        name="code"
                        onChange={handleInput}
                        placeholder="e.g. A1B2C3"
                        required
                        className="w-full bg-white/5 border border-white/10 text-white placeholder-zinc-600 rounded-xl pl-10 pr-4 py-3 text-sm font-mono tracking-widest focus:outline-none focus:border-indigo-500/50 focus:bg-white/8 transition-all duration-200"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-1 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold py-3 rounded-xl text-sm transition-all duration-200 shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 flex items-center justify-center gap-2"
                  >
                    <RiFolderReceivedFill className="w-4 h-4" />
                    Receive File
                  </button>
                </form>
              ) : (
                <div className="flex flex-col items-center text-center gap-6">
                  {/* Success icon */}
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500/20 to-indigo-500/20 border border-violet-500/30 flex items-center justify-center">
                    <FaFileAlt className="w-7 h-7 text-violet-400" />
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-white mb-1">File Ready!</h2>
                    <p className="text-zinc-500 text-sm">Your file is ready to download</p>
                  </div>

                  {/* File info */}
                  <div className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-violet-500/20 flex items-center justify-center shrink-0">
                      <FaFileAlt className="w-4 h-4 text-violet-400" />
                    </div>
                    <div className="text-left min-w-0">
                      <p className="text-white text-sm font-medium truncate">{file.originalName}</p>
                      <p className="text-zinc-500 text-xs mt-0.5">Ready to download</p>
                    </div>
                    <div className="ml-auto">
                      <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    </div>
                  </div>

                  <button
                    onClick={handleDownload}
                    className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold py-3 rounded-xl text-sm transition-all duration-200 shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 flex items-center justify-center gap-2"
                  >
                    <LuDownload className="w-4 h-4" />
                    Download File
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}