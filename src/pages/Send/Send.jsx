import { useApi } from "../../context/ApiContext";
import SendFile from "../components/SendFile/SendFile";
import { LuSend, LuCopy, LuCheck, LuX } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Send() {
  const {
    code,
    handleFileInput,
    handleSubmit,
    clearData,
    formData,
    name,
    handleCopy,
  } = useApi();

  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const hasFile = formData.file !== null;
  const hasCode = code !== null && code !== "";

  const onCopy = () => {
    handleCopy();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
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
            <LuSend className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="text-white font-semibold text-sm">Send File</span>
        </div>

        <div className="w-16" />
      </header>

      {/* Main */}
      <main className="relative z-10 flex flex-col items-center justify-center flex-1 px-4 py-12">
        <div className="w-full max-w-lg">
          {/* Title */}
          {!hasCode && (
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-white tracking-tight mb-2">
                Send a{" "}
                <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
                  File
                </span>
              </h1>
              <p className="text-zinc-500 text-sm">Upload your file and get a shareable code</p>
            </div>
          )}

          {/* Card */}
          <div className="relative">
            <div className="absolute -inset-[1px] bg-gradient-to-br from-violet-500/30 via-transparent to-indigo-500/30 rounded-2xl" />
            <div className="relative bg-[#0f0f18]/95 backdrop-blur-xl rounded-2xl p-8 shadow-2xl">

              {!hasCode ? (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <SendFile handleFileInput={handleFileInput} name={name} />

                  <button
                    type="submit"
                    disabled={!hasFile}
                    className="w-full mt-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl text-sm transition-all duration-200 shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 flex items-center justify-center gap-2"
                  >
                    <LuSend className="w-4 h-4" />
                    Upload & Generate Code
                  </button>

                  {hasFile && (
                    <button
                      type="button"
                      onClick={clearData}
                      className="w-full flex items-center justify-center gap-2 py-2.5 text-sm text-zinc-500 hover:text-zinc-300 border border-white/10 hover:border-white/20 rounded-xl transition-all duration-200"
                    >
                      <LuX className="w-4 h-4" />
                      Clear
                    </button>
                  )}
                </form>
              ) : (
                <div className="flex flex-col items-center text-center gap-6">
                  {/* Success icon */}
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500/20 to-indigo-500/20 border border-violet-500/30 flex items-center justify-center">
                    <svg className="w-8 h-8 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-white mb-1">File Uploaded!</h2>
                    <p className="text-zinc-500 text-sm">Share the code below with the recipient</p>
                  </div>

                  {/* Code box */}
                  <div className="w-full">
                    <div
                      onClick={onCopy}
                      title="Click to copy"
                      className="group relative w-full cursor-pointer bg-white/5 border border-white/10 hover:border-violet-500/40 rounded-xl px-6 py-5 transition-all duration-200"
                    >
                      <p className="text-3xl font-bold tracking-[0.3em] text-white text-center font-mono">
                        {code}
                      </p>
                      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        {copied
                          ? <LuCheck className="w-4 h-4 text-violet-400" />
                          : <LuCopy className="w-4 h-4 text-zinc-500" />
                        }
                      </div>
                    </div>
                    <p className="text-xs text-zinc-600 mt-2 text-center">
                      {copied ? "✓ Copied to clipboard!" : "Click to copy"}
                    </p>
                  </div>

                  <button
                    onClick={clearData}
                    className="w-full flex items-center justify-center gap-2 py-3 text-sm text-zinc-400 hover:text-white border border-white/10 hover:border-white/20 rounded-xl transition-all duration-200"
                  >
                    Upload Another File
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