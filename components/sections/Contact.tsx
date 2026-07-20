"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import Reveal from "@/components/Reveal";
import { fromLeft, fromRight } from "@/lib/motion";
import Button from "@/components/Button";
import SocialLink from "@/components/SocialLink";

type Status = "idle" | "pending" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");

    setStatus("pending");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,
          subject: `Project inquiry from ${name}`,
          name,
          email: data.get("email"),
          message: data.get("message"),
          botcheck: data.get("botcheck"),
        }),
      });
      const result = await res.json();

      if (result.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-panel py-16 md:py-24">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-3xl"
        animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container-1200 relative grid grid-cols-1 gap-16 md:grid-cols-2">
        <Reveal variants={fromLeft} className="w-full max-w-[512px] rounded-2xl bg-page p-8 md:p-10">
          <p className="text-h3 mb-6 text-ink">Have a project in mind?</p>
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
            <label className="text-body-14 flex flex-col gap-2 text-body">
              Your Name *
              <input
                required
                name="name"
                type="text"
                className="rounded-lg border border-hairline px-4 py-3 text-ink outline-none focus:border-accent"
              />
            </label>
            <label className="text-body-14 flex flex-col gap-2 text-body">
              Email Address *
              <input
                required
                name="email"
                type="email"
                className="rounded-lg border border-hairline px-4 py-3 text-ink outline-none focus:border-accent"
              />
            </label>
            <label className="text-body-14 flex flex-col gap-2 text-body">
              Message *
              <textarea
                required
                name="message"
                rows={5}
                className="resize-y rounded-lg border border-hairline px-4 py-3 text-ink outline-none focus:border-accent"
              />
            </label>
            <Button type="submit" className="w-full" disabled={status === "pending"}>
              {status === "pending"
                ? "Sending..."
                : status === "success"
                  ? "Message sent ✓"
                  : status === "error"
                    ? "Something went wrong — try again"
                    : "Submit"}
            </Button>
          </form>
        </Reveal>

        <Reveal variants={fromRight} delay={0.15} className="text-white">
          <p className="text-h3b">Get In Touch</p>
          <a
            href="tel:+971582821447"
            data-cursor-hover
            className="text-h4 mt-8 block text-white transition hover:text-accent"
          >
            +971 58 282 1447
          </a>
          <a
            href="mailto:Sareefmiya1717@gmail.com"
            data-cursor-hover
            className="text-h4 mt-2 block text-white transition hover:text-accent"
          >
            Sareefmiya1717@gmail.com
          </a>
          <div className="mt-8 flex flex-wrap gap-3">
            <SocialLink href="https://www.linkedin.com/in/sareef-miya-25305a2a7/" label="LinkedIn" />
            <SocialLink href="https://www.instagram.com/sareefz.17" label="Instagram" />
            <SocialLink href="https://api.whatsapp.com/send?phone=971582821447" label="WhatsApp" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
