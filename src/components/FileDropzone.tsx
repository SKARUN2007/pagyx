"use client";

import { useRef, useState } from "react";
import { UploadCloud, Lock } from "lucide-react";

interface FileDropzoneProps {
  accept: string;
  multiple?: boolean;
  label: string;
  sublabel?: string;
  onFilesSelected: (files: File[]) => void;
}

export function FileDropzone({
  accept,
  multiple = false,
  label,
  sublabel = "Your files are processed 100% locally in your browser and never uploaded.",
  onFilesSelected,
}: FileDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const files = Array.from(fileList);
    onFilesSelected(multiple ? files : [files[0]]);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        handleFiles(e.dataTransfer.files);
      }}
      onClick={() => inputRef.current?.click()}
      className={`cursor-pointer rounded-2xl border-2 border-dashed p-8 sm:p-12 text-center transition-all ${
        dragging
          ? "border-emerald-500 bg-emerald-50/70 scale-[1.01]"
          : "border-slate-300 bg-slate-50/70 hover:border-slate-400 hover:bg-slate-100/60"
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={(e) => handleFiles(e.target.files)}
        className="hidden"
      />
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
        <UploadCloud className="h-7 w-7 text-slate-700" />
      </div>
      <p className="text-base font-semibold text-slate-900">{label}</p>
      <p className="mt-1.5 text-sm text-slate-500">
        Drag &amp; drop here, or <span className="font-semibold text-emerald-700 underline underline-offset-2">browse your device</span>
      </p>
      <p className="mt-3 text-xs text-slate-500">{sublabel}</p>
    </div>
  );
}
