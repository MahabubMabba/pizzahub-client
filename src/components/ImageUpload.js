"use client";
import { useRef, useState } from "react";
import { uploadImage } from "../lib/api";
import { useToast } from "./Providers";

export default function ImageUpload({ value, onChange, label = "Profile image (optional)" }) {
  const [busy, setBusy] = useState(false);
  const [preview, setPreview] = useState(value || "");
  const inputRef = useRef(null);
  const toast = useToast();
  async function handle(file) {
    if (!file) return;
    if (!file.type.startsWith("image/")) return toast("Please choose an image file", "error");
    if (file.size > 5 * 1024 * 1024) return toast("Image must be under 5 MB", "error");
    setPreview(URL.createObjectURL(file)); setBusy(true);
    try { const url = await uploadImage(file); onChange(url); setPreview(url); toast("Image uploaded"); }
    catch (e) { toast(e.message, "error"); setPreview(value || ""); }
    finally { setBusy(false); }
  }
  return (
    <div>
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      <div className="flex items-center gap-3">
        {preview ? <img src={preview} alt="" className="h-16 w-16 rounded-2xl object-cover ring-2 ring-red-600/30" /> : <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-zinc-100 font-display text-xs font-bold text-zinc-400 dark:bg-zinc-800">IMG</div>}
        <div className="flex flex-wrap gap-2">
          <button type="button" disabled={busy} onClick={() => inputRef.current?.click()} className="rounded-full border border-zinc-300 px-4 py-2 text-sm font-medium hover:border-red-600 disabled:opacity-50 dark:border-zinc-700">{busy ? "Uploading…" : preview ? "Change image" : "Upload image"}</button>
          {preview && <button type="button" onClick={() => { onChange(""); setPreview(""); }} className="rounded-full px-3 py-2 text-sm text-red-600 hover:underline">Remove</button>}
        </div>
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => handle(e.target.files?.[0])} />
      </div>
    </div>
  );
}
