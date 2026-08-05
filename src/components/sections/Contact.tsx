"use client";

import { useState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";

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
    } catch (err) {
      setStatus("error");
      setMessage("An unexpected error occurred. Please try again.");
    }
  };

  return (
    <section id="contact" className="relative border-t-2 border-border bg-transparent py-16 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-12">
          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="flex flex-col justify-between"
          >
            <div>
              <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FE7F2D]">
                get in touch
              </p>

              <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-black lowercase tracking-tight text-black">
                let&apos;s work together
              </h2>

              <p className="mt-4 sm:mt-6 max-w-xl text-base sm:text-lg font-medium leading-relaxed text-muted-foreground">
                have a project in mind, an opportunity to discuss, or just want to say hi? fill out the form and i will get back to you as soon as possible.
              </p>
            </div>

            <div className="mt-6 sm:mt-8 border-2 border-black bg-[#233D4D] p-5 sm:p-6 shadow-flat text-white hidden lg:block">
              <h3 className="text-lg sm:text-xl font-black lowercase">availability</h3>
              <p className="mt-2 text-xs sm:text-sm font-semibold text-[#EAECF0]">
                currently open to freelance opportunities, remote collaborations, and full-time engineering roles.
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="border-2 border-black dark:border-[#EAECF0] bg-card text-card-foreground p-4 sm:p-8 shadow-flat"
          >
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs sm:text-sm font-black lowercase tracking-wider text-black dark:text-white"
                >
                  name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="your name"
                  className="mt-1.5 block w-full border-2 border-black dark:border-[#EAECF0] bg-[#EAECF0]/30 dark:bg-[#233D4D]/50 px-3 py-2 sm:px-4 sm:py-3 text-sm font-medium text-black dark:text-white placeholder:text-muted-foreground focus:bg-white dark:focus:bg-black focus:outline-none focus:ring-2 focus:ring-[#FE7F2D] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs sm:text-sm font-black lowercase tracking-wider text-black dark:text-white"
                >
                  email
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="you@example.com"
                  className="mt-1.5 block w-full border-2 border-black dark:border-[#EAECF0] bg-[#EAECF0]/30 dark:bg-[#233D4D]/50 px-3 py-2 sm:px-4 sm:py-3 text-sm font-medium text-black dark:text-white placeholder:text-muted-foreground focus:bg-white dark:focus:bg-black focus:outline-none focus:ring-2 focus:ring-[#FE7F2D] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs sm:text-sm font-black lowercase tracking-wider text-black dark:text-white"
                >
                  message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="tell me about your project..."
                  className="mt-1.5 block w-full border-2 border-black dark:border-[#EAECF0] bg-[#EAECF0]/30 dark:bg-[#233D4D]/50 px-3 py-2 sm:px-4 sm:py-3 text-sm font-medium text-black dark:text-white placeholder:text-muted-foreground focus:bg-white dark:focus:bg-black focus:outline-none focus:ring-2 focus:ring-[#FE7F2D] transition-colors resize-none"
                />
              </div>

              {status === "success" && (
                <div className="flex items-center gap-2 border-2 border-green-600 bg-green-50 dark:bg-green-950/20 p-3 sm:p-4 text-green-800 dark:text-green-200 font-bold">
                  <CheckCircle2 className="size-4 sm:size-5 shrink-0 text-green-600 dark:text-green-400" />
                  <p className="text-xs sm:text-sm">{message}</p>
                </div>
              )}

              {status === "error" && (
                <div className="flex items-center gap-2 border-2 border-red-600 bg-red-50 dark:bg-red-950/20 p-3 sm:p-4 text-red-800 dark:text-red-200 font-bold">
                  <AlertCircle className="size-4 sm:size-5 shrink-0 text-red-600 dark:text-red-400" />
                  <p className="text-xs sm:text-sm">{message}</p>
                </div>
              )}

              <Button
                type="submit"
                disabled={status === "loading"}
                className="w-full text-center h-10 text-xs sm:text-sm sm:h-12 border-2 border-black dark:border-white"
              >
                {status === "loading" ? "sending..." : "send message"}
                <Send className="size-3.5 sm:size-4 ml-2" />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}