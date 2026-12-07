"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, CheckCircle2, AlertCircle, Send, Mail, Copy, Check } from "lucide-react";

const WEB3FORMS_ACCESS_KEY = "ff3a96b5-ad7f-4304-bec0-9ea6ccd31df8";
const DIRECT_EMAIL = "ayushvishvakarma956@gmail.com";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string; general?: string }>({});
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    if (copyTimeoutRef.current) {
      clearTimeout(copyTimeoutRef.current);
    }

    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(DIRECT_EMAIL);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      const previousFocus = document.activeElement as HTMLElement | null;
      const field = document.createElement("textarea");
      field.value = DIRECT_EMAIL;
      field.setAttribute("readonly", "");
      field.style.cssText = "position:fixed;inset-block-start:0;opacity:0";
      document.body.append(field);
      field.select();
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      } finally {
        field.remove();
        previousFocus?.focus({ preventScroll: true });
      }
    }

    if (!isMountedRef.current) return;

    setCopyState(copied ? "copied" : "error");
    copyTimeoutRef.current = setTimeout(() => {
      if (isMountedRef.current) {
        setCopyState("idle");
      }
    }, 2000);
  };

  const validate = () => {
    const newErrors: typeof errors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    
    if (Object.keys(newErrors).length > 0) {
      newErrors.general = "Please fill in all required fields.";
      setErrors(newErrors);
      return false;
    }
    
    setErrors({});
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    
    setStatus("loading");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `Portfolio message from ${formData.name}`,
          from_name: "Ayush Portfolio",
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else throw new Error();
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section id="contact" className="cv-section py-20 sm:py-24 relative border-t border-white/[0.06]">
      {/* Ambient Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] max-w-full h-[300px] bg-[radial-gradient(closest-side,rgba(255,255,255,0.035),transparent)] pointer-events-none -z-10" />

      <div className="max-w-3xl mx-auto px-5 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-neutral-400 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
            <span>Direct Inquiry</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-white mb-3">
            Let&apos;s Build <span className="text-gradient">Together</span>
          </h2>
          <p className="text-sm text-neutral-400 font-light leading-relaxed">
            Have a project in mind or want to discuss opportunities? Send me a message below.
          </p>
        </div>

        <div className="flex flex-col gap-6">

          {/* Direct Email Option */}
          <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl px-4 py-3 sm:px-6 sm:py-3.5 flex flex-wrap items-center justify-between gap-3">
            <a
              href={`mailto:${DIRECT_EMAIL}`}
              className="inline-flex items-center gap-2.5 min-w-0 max-w-full text-neutral-300 hover:text-white transition-colors rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <span className="w-8 h-8 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center shrink-0 text-neutral-300">
                <Mail size={14} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-[10px] font-mono uppercase tracking-wider text-neutral-400 leading-none mb-1">
                  Direct Email
                </span>
                <span className="block truncate text-xs sm:text-sm font-mono text-white">
                  {DIRECT_EMAIL}
                </span>
              </span>
            </a>

            <div className="flex items-center ml-auto shrink-0">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-1.5 min-h-[34px] px-3.5 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] hover:border-white/20 text-xs font-medium text-neutral-300 hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {copyState === "copied" ? (
                  <>
                    <Check size={13} className="text-emerald-400" aria-hidden="true" />
                    <span className="text-white">Copied</span>
                  </>
                ) : copyState === "error" ? (
                  <span className="text-rose-400">Copy failed</span>
                ) : (
                  <>
                    <Copy size={13} aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
              <span role="status" className="sr-only">
                {copyState === "copied"
                  ? "Email copied to clipboard"
                  : copyState === "error"
                    ? "Unable to copy email address"
                    : ""}
              </span>
            </div>
          </div>

          {/* Centered Wide Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white/[0.03] border border-white/[0.08] rounded-3xl p-6 sm:p-8 shadow-sm relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent pointer-events-none" />
            
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5 relative z-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between items-center ml-1">
                    <label htmlFor="name" className="text-[11px] font-mono uppercase tracking-wider text-neutral-400">Your Name</label>
                    {errors.name && <span className="text-[10px] text-rose-400 font-medium">{errors.name}</span>}
                  </div>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined, general: undefined });
                    }}
                    className={`w-full bg-[#050505] border ${errors.name ? 'border-rose-500/50' : 'border-white/[0.08]'} rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 focus:bg-white/[0.03] transition-all`}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between items-center ml-1">
                    <label htmlFor="email" className="text-[11px] font-mono uppercase tracking-wider text-neutral-400">Your Email</label>
                    {errors.email && <span className="text-[10px] text-rose-400 font-medium">{errors.email}</span>}
                  </div>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined, general: undefined });
                    }}
                    className={`w-full bg-[#050505] border ${errors.email ? 'border-rose-500/50' : 'border-white/[0.08]'} rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 focus:bg-white/[0.03] transition-all`}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center ml-1">
                  <label htmlFor="message" className="text-[11px] font-mono uppercase tracking-wider text-neutral-400">Project Details</label>
                  {errors.message && <span className="text-[10px] text-rose-400 font-medium">{errors.message}</span>}
                </div>
                <textarea
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => {
                    setFormData({ ...formData, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined, general: undefined });
                  }}
                  className={`w-full bg-[#050505] border ${errors.message ? 'border-rose-500/50' : 'border-white/[0.08]'} rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 focus:bg-white/[0.03] transition-all resize-none`}
                />
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="relative w-full mt-2 h-12 rounded-xl p-[1.5px] overflow-hidden group cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/40 active:scale-[0.99] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed shadow-[0_4px_20px_rgba(255,255,255,0.15)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)]"
              >
                {/* Rotating Luminous Border Beam */}
                <span className="absolute left-1/2 top-1/2 w-[180%] aspect-square -translate-x-1/2 -translate-y-1/2 animate-[spin_4s_linear_infinite] motion-reduce:animate-none bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,rgba(59,130,246,0.8)_35%,#60a5fa_50%,rgba(59,130,246,0.8)_65%,transparent_100%)] opacity-90 group-hover:opacity-100 group-hover:animate-[spin_2.5s_linear_infinite] transition-opacity" />

                {/* Button Inner Surface - High Contrast: White in Dark Mode, Black in Light Mode */}
                <span className="relative flex h-full w-full items-center justify-center gap-2.5 rounded-[10.5px] bg-white hover:bg-neutral-100 px-6 text-sm font-semibold text-neutral-950 transition-all duration-300 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),inset_0_-1px_2px_rgba(0,0,0,0.1)]">
                  {/* Subtle shimmer sweep on hover */}
                  <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-black/[0.06] to-transparent pointer-events-none rounded-[10.5px]" />

                  {status === "loading" ? (
                    <>
                      <Loader2 size={16} className="animate-spin text-neutral-800" />
                      <span className="text-neutral-800">Sending message...</span>
                    </>
                  ) : (
                    <>
                      <span className="tracking-wide">Send Message</span>
                      <Send size={14} className="stroke-[2.5] text-neutral-800 group-hover:text-neutral-950 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                    </>
                  )}
                </span>
              </button>

              <AnimatePresence>
                {errors.general && (
                  <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} className="flex items-center justify-center gap-1.5 text-rose-400 text-xs font-medium pt-2">
                    <AlertCircle size={15} /> {errors.general}
                  </motion.div>
                )}
                {status === "success" && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center justify-center gap-1.5 text-emerald-400 text-xs font-medium pt-2">
                    <CheckCircle2 size={15} /> Message sent successfully! I will respond shortly.
                  </motion.div>
                )}
                {status === "error" && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-wrap items-center justify-center gap-1.5 text-rose-400 text-xs font-medium pt-2 text-center">
                    <AlertCircle size={15} className="shrink-0" aria-hidden="true" />
                    <span>
                      Failed to send message. Please reach out via{" "}
                      <a
                        href={`mailto:${DIRECT_EMAIL}`}
                        className="underline underline-offset-2 text-white hover:text-neutral-200 transition-colors rounded-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        email
                      </a>
                      .
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
