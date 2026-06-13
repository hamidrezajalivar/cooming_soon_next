"use client"

import type React from "react"
import { useEffect, useMemo, useState } from "react"
import Image from "next/image"
import { Sparkles, AtSign, Send, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ComingSoon() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
  }

  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-background px-6 py-12 text-foreground">
      {/* Decorative animated glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-primary/15 blur-3xl animate-glow-pulse" />
        <div
          className="absolute bottom-0 right-0 h-[360px] w-[360px] rounded-full bg-rose/15 blur-3xl animate-glow-pulse"
          style={{ animationDelay: "1.5s" }}
        />
        <div
          className="absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-primary/10 blur-3xl animate-glow-pulse"
          style={{ animationDelay: "3s" }}
        />
      </div>

      {/* Floating sparkle particles */}
      <Particles />

      {/* Thin gold frame */}
      <div className="pointer-events-none absolute inset-4 rounded-3xl border border-primary/20 md:inset-8" />
      <div className="pointer-events-none absolute inset-4 rounded-3xl border border-primary/10 blur-[2px] md:inset-8" />

      <section className="relative z-10 flex w-full max-w-xl flex-col items-center text-center">
        {/* Logo with rotating gold ring */}
        <div className="relative mb-8 animate-rise-in animate-float-bob">
          <div className="absolute inset-0 -z-10 rounded-full bg-primary/20 blur-2xl animate-glow-pulse" />
          {/* rotating conic ring */}
          <div
            className="absolute -inset-3 -z-[5] rounded-[2rem] animate-slow-spin opacity-70"
            style={{
              background:
                "conic-gradient(from 0deg, transparent 0deg, var(--gold) 60deg, transparent 140deg, var(--rose) 220deg, transparent 300deg, var(--gold) 360deg)",
              maskImage:
                "radial-gradient(closest-side, transparent 78%, black 80%)",
              WebkitMaskImage:
                "radial-gradient(closest-side, transparent 78%, black 80%)",
            }}
          />
          <div className="overflow-hidden rounded-3xl border border-primary/30 shadow-2xl shadow-black/50">
            <Image
              src="/images/logo.png"
              alt="لوگوی حسن زیبایی"
              width={180}
              height={180}
              priority
              className="h-40 w-40 object-cover md:h-44 md:w-44"
            />
          </div>
        </div>

        {/* Badge */}
        <div
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-5 py-2 text-xs font-semibold tracking-wide text-primary animate-rise-in"
          style={{ animationDelay: "0.1s" }}
        >
          <Sparkles className="h-3.5 w-3.5 animate-glow-pulse" />
          به‌زودی
        </div>

        {/* Title with shimmer */}
        <h1
          className="animate-rise-in animate-shimmer-text bg-clip-text text-4xl font-black leading-tight text-transparent md:text-6xl"
          style={{
            animationDelay: "0.2s",
            backgroundImage:
              "linear-gradient(110deg, var(--rose), var(--gold), oklch(0.96 0.04 90), var(--gold), var(--rose))",
          }}
        >
          حسن زیبایی
        </h1>

        {/* Description */}
        <p
          className="mt-5 max-w-md text-pretty text-base leading-8 text-muted-foreground md:text-lg animate-rise-in"
          style={{ animationDelay: "0.3s" }}
        >
          در حال آماده‌سازی تجربه‌ای تازه از دنیای زیبایی هستیم. به‌زودی با ظاهری
          جدید و امکاناتی ویژه برمی‌گردیم.
        </p>

        {/* Countdown */}
        {/* <div
          className="mt-9 animate-rise-in"
          style={{ animationDelay: "0.4s" }}
        >
          <Countdown />
        </div> */}

        {/* Notify form */}
        {submitted ? (
          <div
            className="mt-10 flex items-center gap-3 rounded-2xl border border-primary/30 bg-primary/10 px-6 py-4 text-sm font-medium text-primary animate-rise-in"
          >
            <Sparkles className="h-4 w-4 animate-glow-pulse" />
            ممنون! به‌محض آماده شدن به شما اطلاع می‌دهیم.
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-10 flex w-full max-w-md flex-col gap-3 sm:flex-row animate-rise-in"
            style={{ animationDelay: "0.5s" }}
          >
            <div className="group relative flex-1">
              <Mail className="absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ایمیل شما"
                className="h-12 w-full rounded-xl border border-border bg-card/60 pr-11 pl-4 text-sm text-foreground outline-none transition-all duration-300 placeholder:text-muted-foreground focus:border-primary/60 focus:bg-card focus:ring-2 focus:ring-primary/30"
              />
            </div>
            <Button
              type="submit"
              className="group h-12 rounded-xl bg-primary px-6 font-semibold text-primary-foreground transition-all duration-300 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/30"
            >
              اطلاع بده
              <Send className="mr-1 h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            </Button>
          </form>
        )}

        {/* Social */}
        <div
          className="mt-12 flex items-center gap-4 animate-rise-in"
          style={{ animationDelay: "0.6s" }}
        >
          <SocialLink href="#" label="اینستاگرام">
            <AtSign className="h-5 w-5" />
          </SocialLink>
          <SocialLink href="#" label="تلگرام">
            <Send className="h-5 w-5" />
          </SocialLink>
        </div>

        <p
          className="mt-8 text-xs text-muted-foreground animate-rise-in"
          style={{ animationDelay: "0.7s" }}
        >
          © {new Date().getFullYear()} حسن زیبایی — تمامی حقوق محفوظ است.
        </p>
      </section>
    </main>
  )
}

function Countdown() {
  // Target: 30 days from first mount
  const target = useMemo(() => Date.now() + 30 * 24 * 60 * 60 * 1000, [])
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    setNow(Date.now())
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  const diff = Math.max(0, target - (now ?? target))
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const seconds = Math.floor((diff / 1000) % 60)

  const items = [
    { label: "روز", value: days },
    { label: "ساعت", value: hours },
    { label: "دقیقه", value: minutes },
    { label: "ثانیه", value: seconds },
  ]

  return (
    <div className="flex items-center justify-center gap-3 sm:gap-4" dir="ltr">
      {items.map((it) => (
        <div
          key={it.label}
          className="flex h-16 w-16 flex-col items-center justify-center rounded-2xl border border-primary/25 bg-card/50 backdrop-blur-sm sm:h-20 sm:w-20"
        >
          <span className="bg-gradient-to-b from-primary to-rose bg-clip-text text-xl font-black tabular-nums text-transparent sm:text-2xl">
            {String(it.value).padStart(2, "0")}
          </span>
          <span className="mt-0.5 text-[10px] font-medium text-muted-foreground sm:text-xs">
            {it.label}
          </span>
        </div>
      ))}
    </div>
  )
}

function Particles() {
  // Deterministic positions to avoid hydration mismatch
  const dots = useMemo(
    () =>
      Array.from({ length: 18 }).map((_, i) => {
        const seed = (i * 9301 + 49297) % 233280
        const rand = seed / 233280
        const rand2 = ((i * 4099 + 7919) % 100) / 100
        return {
          left: `${Math.round(rand * 100)}%`,
          size: 3 + Math.round(rand2 * 5),
          delay: `${(rand2 * 8).toFixed(2)}s`,
          duration: `${(7 + rand * 8).toFixed(2)}s`,
          gold: i % 3 !== 0,
        }
      }),
    [],
  )

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map((d, i) => (
        <span
          key={i}
          className="absolute bottom-0 rounded-full"
          style={{
            left: d.left,
            width: d.size,
            height: d.size,
            background: d.gold ? "var(--gold)" : "var(--rose)",
            boxShadow: `0 0 ${d.size * 2}px ${d.gold ? "var(--gold)" : "var(--rose)"}`,
            animation: `float-up ${d.duration} ease-in ${d.delay} infinite`,
          }}
        />
      ))}
    </div>
  )
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string
  label: string
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/25 bg-card/50 text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:text-primary hover:shadow-lg hover:shadow-primary/20"
    >
      {children}
    </a>
  )
}
