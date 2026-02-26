/* eslint-disable react/prop-types */
import { FaFileAlt } from "react-icons/fa";
import { LuUpload } from "react-icons/lu";

export default function SendFile({ handleFileInput, name }) {
  return (
    <label className="group relative flex flex-col items-center justify-center w-full cursor-pointer">
      {/* Glow border */}
      <div className="absolute -inset-[1px] bg-gradient-to-br from-violet-500/20 via-transparent to-indigo-500/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className={`relative w-full border-2 border-dashed rounded-xl px-6 py-10 flex flex-col items-center gap-4 transition-all duration-300
        ${name
          ? "border-violet-500/40 bg-violet-500/5"
          : "border-white/10 bg-white/5 hover:border-violet-500/30 hover:bg-violet-500/5"
        }`}
      >
        {/* Icon */}
        <div className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300
          ${name
            ? "bg-violet-500/20 text-violet-400"
            : "bg-white/5 text-zinc-500 group-hover:bg-violet-500/10 group-hover:text-violet-400"
          }`}
        >
          {name
            ? <FaFileAlt className="w-6 h-6" />
            : <LuUpload className="w-6 h-6 group-hover:-translate-y-0.5 transition-transform duration-300" />
          }
        </div>

        {/* Text */}
        <div className="text-center">
          {name ? (
            <>
              <p className="text-white font-semibold text-sm truncate max-w-[260px]">{name}</p>
              <p className="text-violet-400 text-xs mt-1">File selected · Click to change</p>
            </>
          ) : (
            <>
              <p className="text-zinc-300 font-medium text-sm">
                Click to upload a file
              </p>
              <p className="text-zinc-600 text-xs mt-1">Any file type supported</p>
            </>
          )}
        </div>
      </div>

      <input type="file" onChange={handleFileInput} className="hidden" />
    </label>
  );
}