"use client";

import React, { useState, useEffect, useRef } from "react";
import { CheckCircle2, Loader2, Send, UploadCloud, FileText, X } from "lucide-react";
import { JobPosting } from "@/lib/types";

interface JobApplicationFormProps {
  job: JobPosting;
}

const MAX_CV_BYTES = 3 * 1024 * 1024; // 3 MB raw limit (stays under Vercel's ~4.5 MB request body cap after base64)
const FALLBACK_EMAIL = "hr@thegrowthic.com";

export default function JobApplicationForm({ job }: JobApplicationFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    bio: "",
    privacy: false,
  });

  const [fileData, setFileData] = useState<{
    name: string;
    base64: string;
    sizeFormatted: string;
  } | null>(null);

  const [fileError, setFileError] = useState("");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const formLoadedAtRef = useRef<number>(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    formLoadedAtRef.current = Date.now();
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError("");
    setSubmitError(null);
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const validExtensions = [".pdf", ".doc", ".docx"];
      const dotIdx = file.name.lastIndexOf(".");
      const fileExt = dotIdx >= 0 ? file.name.slice(dotIdx).toLowerCase() : "";

      if (!validExtensions.includes(fileExt)) {
        setFileError("Invalid file format. Please upload .pdf, .doc, or .docx.");
        if (fileInputRef.current) fileInputRef.current.value = "";
        return;
      }

      if (file.size > MAX_CV_BYTES) {
        setFileError("File size exceeds the 3 MB limit. Please upload a smaller file.");
        if (fileInputRef.current) fileInputRef.current.value = "";
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        const sizeKB = (file.size / 1024).toFixed(0);
        const sizeFormatted = file.size > 1024 * 1024 ? `${(file.size / (1024 * 1024)).toFixed(1)} MB` : `${sizeKB} KB`;

        setFileData({
          name: file.name,
          base64: reader.result as string,
          sizeFormatted,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveFile = () => {
    setFileData(null);
    setFileError("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!fileData) {
      setFileError("Please upload your CV / Resume before submitting.");
      return;
    }

    if (!formData.privacy) {
      setSubmitError("Please agree to the data handling terms to proceed.");
      return;
    }

    setLoading(true);

    try {
      const elapsedMs = formLoadedAtRef.current
        ? Date.now() - formLoadedAtRef.current
        : 0;
      const res = await fetch("/api/career/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          bio: formData.bio,
          resume_filename: fileData.name,
          resume_file_base64: fileData.base64,
          portfolio: fileData.name,
          job_id: job.id,
          job_slug: job.id,
          job_title: job.title,
          _hp: honeypot,
          _elapsed_ms: elapsedMs,
        }),
      });

      const rawText = await res.text().catch(() => "");
      let data: { success?: boolean; message?: string } = {};
      try {
        data = rawText ? JSON.parse(rawText) : {};
      } catch {
        data = {};
      }

      if (!res.ok || data.success === false) {
        if (res.status === 413) {
          setSubmitError(
            data.message ||
              "Your uploaded CV exceeds the 3 MB limit. Please upload a compressed file and try again."
          );
        } else {
          setSubmitError(
            data.message ||
              `We could not submit your application right now (HTTP ${res.status}). Please retry or email your CV directly.`
          );
        }
        return;
      }

      setSubmitted(true);
    } catch (err) {
      console.warn("Application submit notice:", err);
      setSubmitError(
        "Network error while submitting your application. Your entries are preserved so you can retry or email your CV directly."
      );
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-[#f0fdf4] border border-[#bbf7d0] rounded-2xl p-6 sm:p-8 text-center">
        <CheckCircle2 className="w-12 h-12 text-[#16a34a] mx-auto mb-3" />
        <h3 className="text-xl font-semibold text-[#14532d]">
          Application Received!
        </h3>
        <p className="text-sm text-[#166534] mt-2 leading-relaxed">
          Thank you for applying for <strong>{job.title}</strong>. Your resume has been delivered to our recruiting team.
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setFormData({ name: "", email: "", phone: "", bio: "", privacy: false });
            setFileData(null);
          }}
          className="mt-5 px-6 py-3 min-h-[44px] rounded-full bg-[#16a34a] text-white text-[14.5px] sm:text-[15px] font-medium hover:bg-[#15803d] transition-colors cursor-pointer"
        >
          Submit another response
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white border border-black/[0.08] rounded-2xl p-6 sm:p-7 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
      <div className="mb-5 pb-4 border-b border-black/[0.06]">
        <h3 className="text-xl font-semibold text-[#040404] tracking-tight">
          Apply for this position
        </h3>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4.5">
        {/* Honeypot field (hidden from assistive tech, keyboard focus, and password managers) */}
        <div aria-hidden="true" className="sr-only">
          <label htmlFor="career_notes_hp">Additional Reference</label>
          <input
            id="career_notes_hp"
            name="career_notes_hp"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            data-1p-ignore
            data-lpignore="true"
            data-bwignore
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        {/* Full Name */}
        <div>
          <label className="block text-xs font-medium text-neutral-800 mb-1.5">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Enter your full name"
            className="w-full h-11 px-3.5 rounded-lg bg-[#f9fafb] border border-black/10 focus:border-[#2E5EF0] focus:bg-white text-sm text-[#040404] outline-none transition-colors"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-xs font-medium text-neutral-800 mb-1.5">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="yourname@example.com"
            className="w-full h-11 px-3.5 rounded-lg bg-[#f9fafb] border border-black/10 focus:border-[#2E5EF0] focus:bg-white text-sm text-[#040404] outline-none transition-colors"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block text-xs font-medium text-neutral-800 mb-1.5">
            Phone <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+91 98765 43210"
            className="w-full h-11 px-3.5 rounded-lg bg-[#f9fafb] border border-black/10 focus:border-[#2E5EF0] focus:bg-white text-sm text-[#040404] outline-none transition-colors"
          />
        </div>

        {/* Bio */}
        <div>
          <label className="block text-xs font-medium text-neutral-800 mb-1.5">
            Bio <span className="text-red-500">*</span>
          </label>
          <textarea
            required
            rows={4}
            value={formData.bio}
            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
            placeholder="Share a brief overview of your background, achievements, and why you're a great fit..."
            className="w-full p-3 rounded-lg bg-[#f9fafb] border border-black/10 focus:border-[#2E5EF0] focus:bg-white text-sm text-[#040404] outline-none transition-colors resize-none"
          />
        </div>

        {/* Upload CV/Resume */}
        <div>
          <label className="block text-xs font-medium text-neutral-800 mb-1.5">
            Upload CV/Resume <span className="text-red-500">*</span>
          </label>

          <input
            ref={fileInputRef}
            type="file"
            id="cv-upload-input"
            accept=".pdf,.doc,.docx"
            onChange={handleFileChange}
            className="hidden"
          />

          {!fileData ? (
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-neutral-300 hover:border-[#2E5EF0] bg-[#fafafa] hover:bg-[#f0f6ff] rounded-xl p-4 sm:p-5 text-center cursor-pointer transition-colors group"
            >
              <UploadCloud className="w-7 h-7 text-neutral-400 group-hover:text-[#2E5EF0] mx-auto mb-2 transition-colors" />
              <p className="text-xs font-medium text-neutral-800">
                <span className="text-[#2E5EF0] underline">Click to choose file</span> or drag & drop
              </p>
              <p className="text-[11px] text-neutral-500 mt-1">
                Allowed Type(s): .pdf, .doc, .docx (Max 3 MB)
              </p>
            </div>
          ) : (
            <div className="flex items-center justify-between p-3 bg-[#f0f6ff] border border-[#bfdbfe] rounded-xl">
              <div className="flex items-center gap-2.5 overflow-hidden">
                <FileText className="w-5 h-5 text-[#2E5EF0] shrink-0" />
                <div className="truncate">
                  <p className="text-xs font-medium text-neutral-900 truncate">
                    {fileData.name}
                  </p>
                  <p className="text-[11px] text-neutral-500">
                    {fileData.sizeFormatted}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleRemoveFile}
                className="p-1 rounded-full text-neutral-400 hover:text-red-600 hover:bg-white transition-colors"
                title="Remove file"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {fileError && (
            <p className="text-xs text-red-500 mt-1.5">{fileError}</p>
          )}
        </div>

        {/* Privacy Policy Checkbox */}
        <div className="pt-1">
          <label className="flex items-start gap-2.5 cursor-pointer text-xs text-neutral-600 leading-snug">
            <input
              type="checkbox"
              required
              checked={formData.privacy}
              onChange={(e) => setFormData({ ...formData, privacy: e.target.checked })}
              className="mt-0.5 w-4 h-4 rounded border-neutral-300 text-[#2E5EF0] focus:ring-[#2E5EF0] cursor-pointer"
            />
            <span>
              By using this form you agree with the storage and handling of your data by this website. <span className="text-red-500">*</span>
            </span>
          </label>
        </div>

        {submitError && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-xs text-red-700 leading-relaxed"
          >
            <p>{submitError}</p>
            <p className="mt-1 font-medium">
              Need a hand? Email your CV directly to{" "}
              <a
                href={`mailto:${FALLBACK_EMAIL}?subject=${encodeURIComponent(`Application: ${job.title}`)}`}
                className="underline hover:text-red-900"
              >
                {FALLBACK_EMAIL}
              </a>
              .
            </p>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="mt-2 w-full h-12 rounded-xl bg-[#2E5EF0] hover:bg-[#204ad0] text-white text-[15.5px] font-medium flex items-center justify-center gap-2 transition-colors disabled:opacity-70 cursor-pointer shadow-sm"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Submitting Application...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Submit</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
