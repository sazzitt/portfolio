"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import emailjs from "@emailjs/browser";
import { ArrowDownLeft, Check, Loader2 } from "lucide-react";
import { usePageTransition } from "@/components/layout/TransitionContext";
import Magnetic from "@/components/ui/Magnetic";
import MagneticButton from "@/components/ui/MagneticButton";

const CONTACT_SOCIALS = [
  { label: "Certificates", href: "/certificates", internal: true },
  {
    label: "Instagram",
    href: "https://www.instagram.com/sazzitt?hvrq=MXQyNXNkMmFrejNzcQ==",
    internal: false,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sajit-thakur-46a229385/",
    internal: false,
  },
  { label: "GitHub", href: "https://github.com/sazzitt/", internal: false },
];

export default function ContactPage() {
  const { navigateWithTransition } = usePageTransition();
  const pageRef = useRef<HTMLElement>(null);
  const [localTime, setLocalTime] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    organization: "",
    services: "",
    message: "",
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-contact-rise]",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.06,
          ease: "power3.out",
        }
      );
    }, pageRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const updateClock = () => {
      setLocalTime(
        new Date().toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (status === "sending") return;

    // Basic spam protection via honeypot
    if (honeypot.trim().length > 0) return;

    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      setStatus("error");
      setFeedback("Please fill in your name, email, and message.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus("error");
      setFeedback(
        "Email service is not configured yet. Please add your EmailJS keys in .env.local."
      );
      return;
    }

    setStatus("sending");
    setFeedback("");

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          name,
          email,
          organization: form.organization.trim() || "Not specified",
          services: form.services.trim() || "Not specified",
          message,
          reply_to: email,
        },
        { publicKey }
      );

      setStatus("success");
      setFeedback("Message sent! I will get back to you soon.");
      setForm({
        name: "",
        email: "",
        organization: "",
        services: "",
        message: "",
      });
    } catch (err) {
      setStatus("error");
      const errorText =
        err instanceof Error && err.message
          ? err.message
          : "Something went wrong while sending. Please try again or email directly.";
      setFeedback(errorText);
    }
  };

  return (
    <main
      ref={pageRef}
      className="theme-dark min-h-screen w-full bg-[#1C1D20] text-white overflow-x-clip"
    >
      {/* Top Header */}
      <header className="flex items-center justify-between px-6 py-7 md:px-14">
        <Magnetic strength={20} strengthText={10}>
          <button
            type="button"
            onClick={() => navigateWithTransition("/", "Home")}
            className="group flex items-center gap-2 text-sm md:text-[17px] font-normal tracking-tight cursor-pointer"
          >
            <span className="inline-block transition-transform duration-500 ease-out group-hover:rotate-[360deg]">
              ©
            </span>
            <span className="relative inline-block overflow-hidden h-[1.35em] w-[10.5ch] text-left">
              <span className="flex whitespace-nowrap transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.3,1)] group-hover:-translate-x-[6.2ch]">
                <span className="pr-[0.45ch]">Code by</span>
                <span>Sajit</span>
                <span className="pl-[1ch]">Thakur</span>
              </span>
            </span>
          </button>
        </Magnetic>

        <nav className="flex items-center gap-7 md:gap-10 text-sm md:text-[17px] font-normal">
          <Magnetic strength={20} strengthText={10}>
            <button
              type="button"
              onClick={() => navigateWithTransition("/work", "Work")}
              className="nav-link-dot cursor-pointer"
            >
              Work
            </button>
          </Magnetic>
          <Magnetic strength={20} strengthText={10}>
            <button
              type="button"
              onClick={() => navigateWithTransition("/about", "About")}
              className="nav-link-dot cursor-pointer"
            >
              About
            </button>
          </Magnetic>
          <Magnetic strength={20} strengthText={10}>
            <span className="relative inline-block cursor-default">
              <span>Contact</span>
              <span className="absolute left-1/2 -bottom-2.5 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-white" />
            </span>
          </Magnetic>
        </nav>
      </header>

      {/* Main Content Split */}
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-20 md:px-14 md:pt-24 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left 8 Columns: Title + Numbered Minimal Form */}
          <div className="lg:col-span-8">
            <h1
              data-contact-rise
              className="text-5xl sm:text-7xl md:text-[5.5rem] font-normal tracking-tight leading-[1.06] mb-16 md:mb-24"
            >
              Let&apos;s start a
              <br />
              project together
            </h1>

            <form onSubmit={handleSubmit} noValidate className="space-y-0">
              {/* Honeypot field for basic spam protection */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>
              {/* 01 Name */}
              <div data-contact-rise className="border-t border-white/20 py-8 md:py-10">
                <div className="flex items-start gap-6 md:gap-10">
                  <span className="text-xs text-white/40 pt-2">01</span>
                  <div className="flex-1">
                    <label
                      htmlFor="contact-name"
                      className="block text-xl md:text-2xl font-normal mb-4"
                    >
                      What&apos;s your name?
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Sajit Thakur *"
                      className="w-full bg-transparent text-lg md:text-xl text-white placeholder:text-white/30 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* 02 Email */}
              <div data-contact-rise className="border-t border-white/20 py-8 md:py-10">
                <div className="flex items-start gap-6 md:gap-10">
                  <span className="text-xs text-white/40 pt-2">02</span>
                  <div className="flex-1">
                    <label
                      htmlFor="contact-email"
                      className="block text-xl md:text-2xl font-normal mb-4"
                    >
                      What&apos;s your email?
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com *"
                      className="w-full bg-transparent text-lg md:text-xl text-white placeholder:text-white/30 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* 03 Organization */}
              <div data-contact-rise className="border-t border-white/20 py-8 md:py-10">
                <div className="flex items-start gap-6 md:gap-10">
                  <span className="text-xs text-white/40 pt-2">03</span>
                  <div className="flex-1">
                    <label
                      htmlFor="contact-org"
                      className="block text-xl md:text-2xl font-normal mb-4"
                    >
                      What&apos;s the name of your organization?
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      value={form.organization}
                      onChange={(e) =>
                        setForm({ ...form, organization: e.target.value })
                      }
                      placeholder="Company or Startup ®"
                      className="w-full bg-transparent text-lg md:text-xl text-white placeholder:text-white/30 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* 04 Services */}
              <div data-contact-rise className="border-t border-white/20 py-8 md:py-10">
                <div className="flex items-start gap-6 md:gap-10">
                  <span className="text-xs text-white/40 pt-2">04</span>
                  <div className="flex-1">
                    <label
                      htmlFor="contact-services"
                      className="block text-xl md:text-2xl font-normal mb-4"
                    >
                      What services are you looking for?
                    </label>
                    <input
                      id="contact-services"
                      type="text"
                      value={form.services}
                      onChange={(e) =>
                        setForm({ ...form, services: e.target.value })
                      }
                      placeholder="AI Systems, Full-Stack Web..."
                      className="w-full bg-transparent text-lg md:text-xl text-white placeholder:text-white/30 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* 05 Message */}
              <div data-contact-rise className="border-t border-white/20 py-8 md:py-10">
                <div className="flex items-start gap-6 md:gap-10">
                  <span className="text-xs text-white/40 pt-2">05</span>
                  <div className="flex-1">
                    <label
                      htmlFor="contact-msg"
                      className="block text-xl md:text-2xl font-normal mb-4"
                    >
                      Your message
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      placeholder="Hello Sajit, can you help me with ... *"
                      className="w-full resize-none bg-transparent text-lg md:text-xl text-white placeholder:text-white/30 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Hairline Divider Straddled by Circular Magnetic "Send it!" */}
              <div className="relative pt-8 pb-24">
                <div className="stripe" />
                {feedback && (
                  <p
                    role="status"
                    className={`mt-6 max-w-md text-sm ${
                      status === "error" ? "text-red-400" : "text-emerald-400"
                    }`}
                  >
                    {feedback}
                  </p>
                )}
                <div className="absolute right-4 md:right-12 top-8 -translate-y-1/2 z-10">
                  <MagneticButton
                    onClick={() => handleSubmit()}
                    strength={65}
                    strengthText={30}
                    fillColor="#334BD3"
                    className={`h-36 w-36 md:h-44 md:w-44 rounded-full bg-[#455CE9] text-sm md:text-base font-normal text-white shadow-2xl ${
                      status === "sending" ? "opacity-80 pointer-events-none" : ""
                    }`}
                  >
                    {status === "sending" ? (
                      <span className="inline-flex items-center gap-2">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending...</span>
                      </span>
                    ) : status === "success" ? (
                      <span className="inline-flex items-center gap-1.5">
                        <Check className="h-4 w-4" />
                        <span>Sent!</span>
                      </span>
                    ) : (
                      "Send it!"
                    )}
                  </MagneticButton>
                </div>
              </div>
            </form>
          </div>

          {/* Right 4 Columns: Avatar, Contact Details, Socials (No Business Details, No Twitter) */}
          <div data-contact-rise className="lg:col-span-4 lg:pl-10 lg:pt-14 space-y-12">
            <div className="flex flex-col items-start gap-8">
              <div className="h-24 w-24 rounded-full overflow-hidden border border-white/15">
                <img
                  src="/images/hero-portrait.jpg"
                  alt="Thakur Sajit Sanjay"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <ArrowDownLeft className="h-5 w-5 text-white/80 stroke-[1.5]" />
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-white/45 mb-4">
                Contact Details
              </p>
              <div className="flex flex-col gap-2.5 text-base">
                <Magnetic strength={16} strengthText={8}>
                  <a
                    href="mailto:thakursajit482@gmail.com"
                    className="nav-link-dot w-fit text-white hover:text-white/80"
                  >
                    thakursajit482@gmail.com
                  </a>
                </Magnetic>
                <Magnetic strength={16} strengthText={8}>
                  <a
                    href="tel:+919372537903"
                    className="nav-link-dot w-fit text-white hover:text-white/80"
                  >
                    +91 9372537903
                  </a>
                </Magnetic>
              </div>
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-white/45 mb-4">
                Socials
              </p>
              <div className="flex flex-col gap-2.5 text-base">
                {CONTACT_SOCIALS.map((social) => (
                  <Magnetic key={social.label} strength={16} strengthText={8}>
                    {social.internal ? (
                      <button
                        type="button"
                        onClick={() =>
                          navigateWithTransition(social.href, social.label)
                        }
                        className="nav-link-dot w-fit text-left text-white hover:text-white/80 cursor-pointer"
                      >
                        {social.label}
                      </button>
                    ) : (
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        className="nav-link-dot w-fit text-white hover:text-white/80"
                      >
                        {social.label}
                      </a>
                    )}
                  </Magnetic>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Meta Bar */}
      <footer className="mx-auto max-w-6xl px-6 pb-10 md:px-14">
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-8 text-sm">
          <div className="flex items-center gap-10">
            <div>
              <span className="block text-[10px] uppercase tracking-[0.18em] text-white/45 mb-2">
                Version
              </span>
              <span className="text-white/90">2026 © Edition</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-[0.18em] text-white/45 mb-2">
                Local Time
              </span>
              <span className="text-white/90 tabular-nums">
                {localTime || "IST"} IST
              </span>
            </div>
          </div>

          <div>
            <span className="block text-[10px] uppercase tracking-[0.18em] text-white/45 mb-2">
              Socials
            </span>
            <div className="flex flex-wrap items-center gap-6">
              {CONTACT_SOCIALS.map((social) => (
                <Magnetic key={social.label} strength={18} strengthText={10}>
                  {social.internal ? (
                    <button
                      type="button"
                      onClick={() =>
                        navigateWithTransition(social.href, social.label)
                      }
                      className="nav-link-dot text-white hover:text-white/80 cursor-pointer"
                    >
                      {social.label}
                    </button>
                  ) : (
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="nav-link-dot text-white hover:text-white/80"
                    >
                      {social.label}
                    </a>
                  )}
                </Magnetic>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
