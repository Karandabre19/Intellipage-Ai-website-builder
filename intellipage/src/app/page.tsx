"use client";
import { HoleBackground } from "@/components/animate-ui/components/backgrounds/hole";
import { SectionHeading, SectionLabel } from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FEATURES, PLACEHOLDERS, STEPS, SUGGESTIONS } from "@/lib/data";
import { cn } from "@/lib/utils";
import { SignInButton, useAuth } from "@clerk/nextjs";
import { ArrowRight, Icon } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";

export default function Home() {
  const { isSignedIn } = useAuth();
  const router = useRouter();
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [prompt, setPrompt] = useState("");
  const [isFocus, setIsFocus] = useState<boolean>(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = () => {
    if (!prompt.trim() || !isSignedIn) return;
    router.push(`/workspace?prompt=${encodeURIComponent(prompt.trim())}`);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleSuggestion = (s: string) => {
    setPrompt(s);
    textareaRef.current?.focus();
  };

  useEffect(() => {
    if (isFocus || prompt) return;
    const t = setInterval(() => {
      setPlaceholderIndex((i) => (i + 1) % PLACEHOLDERS.length);
    }, 2000);
    return () => clearInterval(t);
  }, [isFocus, prompt]);

  const mockFiles = [
    "app/page.tsx",
    "components/Hero.tsx",
    "components/CTA.tsx",
    "lib/data.ts",
    "styles/globals.css",
  ];

  const mockMessages = [
    {
      sender: "assistant",
      text: "I built a polished landing page with a hero section, pricing, and CTA blocks.",
    },
    {
      sender: "user",
      text: "Create a SaaS website for a startup that helps teams plan product launches.",
    },
    {
      sender: "assistant",
      text: "I will update the layout to match a modern AI product landing page with strong conversion copy.",
    },
  ];

  return (
    <main className="min-h-screen pt-16">
      <section className="relative flex flex-col items-center px-4 pb-24 text-center">
        <HoleBackground className="pointer-events-none absolute inset-0 z-0 h-full w-full blur-lg" />
        <Badge
          variant={"outline"}
          className="relative z-10 flex cursor-auto gap-2 p-5 mt-20 text-md"
        >
          <div className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400"></div>
          <span> Powered by Gemini 3.5 flash</span>
        </Badge>
        <h1 className="relative z-10 mx-auto max-w-3xl text-balance font-serif leading-tight tracking-tight">
          <SectionHeading gray="Forge your dream" blue="From a single prompt" />
        </h1>
        <p className="relative z-10 mx-auto mt-6 max-w-2xl text-balance leading-relaxed text-white/40">
          describe what you want to build. AI writes the code, picks the
          packages, and renders a live preview all inside your browser
        </p>

        {/* Prompt BOX */}

        <div className="relative z-10 mx-auto mt-12 w-full max-w-2xl">
          <div
            className={cn(
              "overflow-hidden rounded-2xl border border-white/35 bg-slate-550/10 shadow-[0_18px_60px_-18px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-xl transition-all duration-200",
              isFocus
                ? "border-white/60 ring-4 bg-slate-700/80 ring-blue-300/20 shadow-[0_20px_80px_-22px_rgba(96,165,250,0.62)]"
                : "hover:border-white/50",
            )}
          >
            <textarea
              ref={textareaRef}
              value={prompt}
              onFocus={() => setIsFocus(true)}
              onBlur={() => setIsFocus(false)}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={PLACEHOLDERS[placeholderIndex]}
              className="h-full w-full resize-none bg-transparent px-5 pb-4 pt-5 text-sm text-white caret-white placeholder:text-white/65 focus:outline-none sm:text-base"
              rows={1}
            />
            <div className="flex items-center justify-between border-t border-white/6 px-4 py-2.5">
              <span className="text-xs">
                Press Enter to generate | Shift + Enter for new line
              </span>
              {isSignedIn ? (
                <Button
                  onSubmit={() => handleSubmit()}
                  disabled={!prompt.trim()}
                  className={"h-8 rounded-full px-5 font-semibold"}
                  variant={prompt.trim() ? "default" : "secondary"}
                >
                  Generate
                  <ArrowRight />
                </Button>
              ) : (
                <SignInButton mode="modal">
                  <Button>
                    Generate <ArrowRight />
                  </Button>
                </SignInButton>
              )}
            </div>
          </div>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {SUGGESTIONS.map((s) => {
              return (
                <button
                  key={s}
                  onClick={() => handleSuggestion(s)}
                  className="rounded-full border border-white/40 px-4 py-2 text-xs text-white/60 hover:border-white/20 hover:bg-white/8 hover:text-white/70"
                >
                  {s}
                </button>
              );
            })}
          </div>
        </div>
        <p className="relative z-10 mt-10 text-xs text-white/40">
          No Credit Card required | 10 Free generation on sign-Up
        </p>
      </section>

      {/* Browser UI Mock-Up section   */}
      <section className="UI-mockup relative px-4 pb-24">
        <div className="mx-auto max-w-6xl rounded-[30px] border border-white/10 bg-slate-950/70 p-3 shadow-[0_30px_90px_rgba(15,23,42,0.9)] ring-1 ring-white/5 backdrop-blur-xl">
          <div className="grid gap-3 lg:grid-cols-[220px_minmax(0,1fr)_320px]">
            <aside className="rounded-[22px] border border-white/10 bg-slate-900/80 p-3">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/50">
                    Files
                  </span>
                </div>
                <button className="rounded-full border border-white/10 bg-white/5 px-2 py-1 text-[10px] text-white/70">
                  New
                </button>
              </div>

              <div className="space-y-2">
                {mockFiles.map((file, index) => (
                  <div
                    key={file}
                    className={cn(
                      "flex items-center gap-2 rounded-xl px-2.5 py-2 text-sm transition-colors",
                      index === 0
                        ? "bg-blue-500/15 text-blue-200 ring-1 ring-blue-400/30"
                        : "text-white/55 hover:bg-white/5 hover:text-white/80",
                    )}
                  >
                    <div className="h-2.5 w-2.5 rounded-sm bg-slate-400" />
                    {file}
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-2xl border border-dashed border-white/10 bg-black/20 p-3">
                <div className="text-[10px] uppercase tracking-[0.2em] text-white/40">
                  App status
                </div>
                <div className="mt-3 flex items-center gap-2 text-sm text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Live preview
                </div>
              </div>
            </aside>

            <div className="rounded-[22px] border border-white/10 bg-slate-900/80 p-3">
              <div className="mb-3 flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 px-3 py-2">
                <div className="flex items-center gap-2 text-xs text-white/60">
                  <span className="rounded-full bg-white/5 px-2 py-1">
                    AI builder
                  </span>
                  <span>workspace/project</span>
                </div>
                <button className="rounded-full bg-white/5 px-2 py-1 text-[10px] text-white/70">
                  Auto-generate
                </button>
              </div>

              <div className="space-y-3 rounded-[18px] border border-white/10 bg-slate-950/70 p-3">
                {mockMessages.map((message) => (
                  <div
                    key={`${message.sender}-${message.text}`}
                    className={cn(
                      "flex",
                      message.sender === "user"
                        ? "justify-end"
                        : "justify-start",
                    )}
                  >
                    <div
                      className={cn(
                        "max-w-[80%] rounded-2xl px-3 py-2 text-sm leading-relaxed",
                        message.sender === "user"
                          ? "bg-blue-500 text-white"
                          : "border border-white/10 bg-white/5 text-white/75",
                      )}
                    >
                      {message.text}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-2xl border border-white/10 bg-slate-950/80 p-3">
                <div className="mb-2 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-white/45">
                  <span>Prompt</span>
                  <span>v2</span>
                </div>
                <textarea
                  readOnly
                  value="Build a SaaS landing page for our AI workflow startup with a dark theme, strong hero, pricing, and testimonials."
                  className="h-20 w-full resize-none rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/80 outline-none"
                />
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-white/45">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    GPT-4.1
                  </div>
                  <button className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-900">
                    Send
                  </button>
                </div>
              </div>
            </div>

            <aside className="rounded-[22px] border border-white/10 bg-slate-900/80 p-3">
              <div className="mb-3 flex items-center justify-between">
                <div className="text-xs uppercase tracking-[0.2em] text-white/50">
                  Preview
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </div>
              </div>

              <div className="overflow-hidden rounded-[20px] border border-white/10 bg-slate-950">
                <div className="flex items-center justify-between border-b border-white/10 bg-white/5 px-3 py-2 text-[10px] uppercase tracking-[0.2em] text-white/45">
                  <span>launchpad.ai</span>
                  <span>live</span>
                </div>

                <div className="space-y-4 p-3">
                  <div className="rounded-2xl bg-gradient-to-br from-blue-500/20 via-slate-900 to-slate-950 p-4">
                    <div className="mb-3 flex items-center gap-2">
                      <span className="rounded-full bg-emerald-400/20 px-2 py-1 text-[10px] text-emerald-300">
                        New
                      </span>
                      <span className="text-[10px] text-white/45">
                        Product launch
                      </span>
                    </div>
                    <div className="space-y-2">
                      <div className="h-3 w-28 rounded-full bg-white/10" />
                      <div className="h-3 w-44 rounded-full bg-white/15" />
                      <div className="h-3 w-32 rounded-full bg-white/10" />
                    </div>
                    <div className="mt-4 flex gap-2">
                      <div className="h-8 flex-1 rounded-full bg-blue-500" />
                      <div className="h-8 w-20 rounded-full border border-white/10 bg-white/5" />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {[1, 2, 3].map((item) => (
                      <div
                        key={item}
                        className="rounded-xl border border-white/10 bg-white/5 p-2"
                      >
                        <div className="mb-2 h-10 rounded-lg bg-gradient-to-br from-blue-500/30 to-transparent" />
                        <div className="h-2 w-12 rounded-full bg-white/10" />
                        <div className="mt-2 h-2 w-16 rounded-full bg-white/5" />
                      </div>
                    ))}
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                    <div className="mb-2 h-2 w-20 rounded-full bg-white/10" />
                    <div className="space-y-2">
                      <div className="h-2 w-full rounded-full bg-white/10" />
                      <div className="h-2 w-5/6 rounded-full bg-white/10" />
                      <div className="h-2 w-4/6 rounded-full bg-white/10" />
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Feature section to be loaded */}
      <section className="px-4 pb-32">
        <div className="mx-auto mb-14 max-w-5xl text-center">
          <SectionLabel>Everything you need here</SectionLabel>
          <SectionHeading gray="From Prompt" blue="to production" />
        </div>
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/5 bg-white/6  sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, label, desc }) => {
            return (
              <article
                key={label}
                className=" group bg-[#0a0a0a] p-7 hover:bg-[#0f0f0f]"
              >
                <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg border border-white/8 bg-white/4 group-hover:border-white/15 group-hover:bg-white/8">
                  <Icon className="h-4 w-4 text-white/60  group-hover:text-blue-400/70 " />
                </div>
                <p className="mb-2 text-sm font-semibold">{label}</p>
                <p className="text-sm leading-relaxed text-white/40">{desc}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* How it's works */}
      <section className="px-4 pb-32">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <SectionLabel>How it works</SectionLabel>
          <SectionHeading gray="Four steps" blue="to a working app." />
        </div>

        <div className="mx-auto max-w-3xl">
          {STEPS.map((step, i) => (
            <article key={step.number} className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/4">
                  <span className="font-mono text-xs font-semibold text-white/50">
                    {step.number}
                  </span>
                </div>

                {i < STEPS.length - 1 && (
                  <div className="mt-2 h-full w-px bg-white/6" />
                )}
              </div>

              <div className="pb-10 pt-1.5">
                <p className="mb-1.5 text-sm font-semibold sm:text-base">
                  {step.label}
                </p>

                <p className="text-sm leading-relaxed text-white/40">
                  {step.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
