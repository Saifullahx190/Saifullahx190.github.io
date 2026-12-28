import React, { useState } from "react";
import { Maximize2, X } from "lucide-react";

const Certificate = ({ ImgSertif }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="w-full">
      <div
        onClick={() => setOpen(true)}
        className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 cursor-pointer shadow-lg transition-transform duration-300 hover:-translate-y-1"
      >
        <img
          src={ImgSertif}
          alt="Certificate"
          loading="lazy"
          className="w-full aspect-[16/11] object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 text-white">
          <Maximize2 className="w-7 h-7" />
          <span className="text-sm font-semibold">View Certificate</span>
        </div>
      </div>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[110] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div className="relative max-w-4xl max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setOpen(false)}
              className="absolute -top-11 right-0 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white"
              aria-label="Close certificate preview"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={ImgSertif}
              alt="Certificate Full View"
              className="max-w-full max-h-[85vh] rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Certificate;
