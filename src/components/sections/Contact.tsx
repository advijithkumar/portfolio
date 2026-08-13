"use client";

import { useState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { GSAPSectionWrapper } from "@/components/sections/GSAPSectionWrapper";
import { Magnetic } from "@/components/common/Magnetic";
import { SvgDrawLine } from "@/components/common/SvgDrawLine";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        setMessage(data.message);
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
        setMessage(data.error || "Failed to send message.");
      }
    } catch {
      setStatus("error");
      setMessage("An unexpected error occurred. Please try again.");
    }
  };

  return (
    <GSAPSectionWrapper id="contact" className="relative border-t-2 border-border bg-transparent py-16 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-12">
          {/* Call to Action */}
          <div className="flex flex-col justify-between gsap-reveal">
            <div>
              <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FE7F2D]">
                GET IN TOUCH
              </p>

              <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-black capitalize tracking-tight text-black dark:text-[#DEDFE0]">
                Let&apos;s Work Together
              </h2>

              <SvgDrawLine className="my-2 max-w-xs opacity-60" strokeColor="#233D4D" />

              <p className="mt-4 sm:mt-6 max-w-xl text-base sm:text-lg font-medium leading-relaxed text-muted-foreground">
                Have a project in mind, an engineering opportunity to discuss, or just want to say hi? Fill out the form and I will get back to you as soon as possible.
              </p>
            </div>

            <motion.div
              whileHover={{ y: -4 }}
              className="mt-6 sm:mt-8 border-2 border-black dark:border-[#DEDFE0] bg-[#233D4D] p-5 sm:p-6 shadow-flat text-white hidden lg:block"
            >
              <h3 className="text-lg sm:text-xl font-black capitalize text-[#FE7F2D]">Availability</h3>
              <p className="mt-2 text-xs sm:text-sm font-semibold text-[#EAECF0]">
                Currently open to freelance opportunities, remote collaborations, and full-time software engineering roles.
              </p>
            </motion.div>
          </div>

          {/* Form */}
          <div className="gsap-reveal border-2 border-black dark:border-[#EAECF0] bg-card text-card-foreground p-4 sm:p-8 shadow-flat">
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs sm:text-sm font-black capitalize tracking-wider text-black dark:text-white"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your Name"
                  className="interactive mt-1.5 block w-full border-2 border-black dark:border-[#EAECF0] bg-[#EAECF0]/30 dark:bg-[#233D4D]/50 px-3 py-2 sm:px-4 sm:py-3 text-sm font-medium text-black dark:text-white placeholder:text-muted-foreground focus:bg-white dark:focus:bg-black focus:outline-none focus:ring-2 focus:ring-[#FE7F2D] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs sm:text-sm font-black capitalize tracking-wider text-black dark:text-white"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="you@example.com"
                  className="interactive mt-1.5 block w-full border-2 border-black dark:border-[#EAECF0] bg-[#EAECF0]/30 dark:bg-[#233D4D]/50 px-3 py-2 sm:px-4 sm:py-3 text-sm font-medium text-black dark:text-white placeholder:text-muted-foreground focus:bg-white dark:focus:bg-black focus:outline-none focus:ring-2 focus:ring-[#FE7F2D] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs sm:text-sm font-black capitalize tracking-wider text-black dark:text-white"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your project..."
                  className="interactive mt-1.5 block w-full border-2 border-black dark:border-[#EAECF0] bg-[#EAECF0]/30 dark:bg-[#233D4D]/50 px-3 py-2 sm:px-4 sm:py-3 text-sm font-medium text-black dark:text-white placeholder:text-muted-foreground focus:bg-white dark:focus:bg-black focus:outline-none focus:ring-2 focus:ring-[#FE7F2D] transition-colors resize-none"
                />
              </div>

              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 border-2 border-green-600 bg-green-50 dark:bg-green-950/20 p-3 sm:p-4 text-green-800 dark:text-green-200 font-bold"
                >
                  <CheckCircle2 className="size-4 sm:size-5 shrink-0 text-green-600 dark:text-green-400" />
                  <p className="text-xs sm:text-sm">{message}</p>
                </motion.div>
              )}

              {status === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 border-2 border-red-600 bg-red-50 dark:bg-red-950/20 p-3 sm:p-4 text-red-800 dark:text-red-200 font-bold"
                >
                  <AlertCircle className="size-4 sm:size-5 shrink-0 text-red-600 dark:text-red-400" />
                  <p className="text-xs sm:text-sm">{message}</p>
                </motion.div>
              )}

              <Magnetic className="w-full">
                <Button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full text-center h-10 text-xs sm:text-sm sm:h-12 border-2 border-black dark:border-white font-bold shadow-flat hover:shadow-flat-hover transition-all capitalize"
                >
                  {status === "loading" ? "Sending..." : "Send Message"}
                  <Send className="size-3.5 sm:size-4 ml-2" />
                </Button>
              </Magnetic>
            </form>
          </div>
        </div>
      </div>
    </GSAPSectionWrapper>
  );
}