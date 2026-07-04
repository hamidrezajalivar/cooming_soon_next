"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

export function ComingSoon() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const tiltRef = useRef<HTMLDivElement>(null)

  // 3D tilt - GPU only
  useEffect(() => {
    const el = tiltRef.current
    if (!el || window.matchMedia("(pointer: coarse)").matches) return
    const stage = el.parentElement!
    let raf = 0
    const onMove = (e: MouseEvent) => {
      const r = stage.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width - 0.5
      const py = (e.clientY - r.top) / r.height - 0.5
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        el.style.transform = `rotateX(${py * -7}deg) rotateY(${px * 9}deg)`
      })
    }
    const onLeave = () => {
      el.style.transition = "transform .5s cubic-bezier(.2,.7,.2,1)"
      el.style.transform = "rotateX(0deg) rotateY(0deg)"
      setTimeout(() => { el.style.transition = "" }, 520)
    }
    stage.addEventListener("mousemove", onMove)
    stage.addEventListener("mouseleave", onLeave)
    return () => {
      stage.removeEventListener("mousemove", onMove)
      stage.removeEventListener("mouseleave", onLeave)
    }
  }, [])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return
    // TODO: POST to your API
    setSubmitted(true)
  }

  return (
    <main dir="rtl" lang="fa" className="relative min-h-dvh overflow-hidden bg-[#110b0f] text-[#f4ece6] antialiased"
      style={{ fontFamily: '"Vazirmatn", system-ui, Tahoma, sans-serif' }}
    >
      {/* Background watermark logo */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center opacity-[0.035]">
        <Image src="/images/logo.png" alt="" width={920} height={1150} className="w-[min(920px,110vw)] h-auto blur-[0.6px] saturate-[0.9]" priority />
      </div>

      {/* Soft glows */}
      <div aria-hidden className="pointer-events-none fixed -top-36 left-1/2 h-[460px] w-[460px] -translate-x-1/2 rounded-full blur-[90px] opacity-100"
        style={{ background: "radial-gradient(circle, rgba(212,168,79,.14), transparent 70%)" }} />
      <div aria-hidden className="pointer-events-none fixed -bottom-20 -right-14 h-[360px] w-[360px] rounded-full blur-[90px]"
        style={{ background: "radial-gradient(circle, rgba(214,90,122,.13), transparent 70%)" }} />
      <div aria-hidden className="pointer-events-none fixed -bottom-16 -left-10 h-[320px] w-[320px] rounded-full blur-[90px]"
        style={{ background: "radial-gradient(circle, rgba(212,168,79,.09), transparent 70%)" }} />

      <Particles />

      <div className="relative z-10 flex min-h-dvh items-center justify-center px-5 py-10">
        <div className="w-full max-w-[680px] text-center">
          
          {/* Logo */}
          <div className="relative flex justify-center" style={{ perspective: "1100px" }}>
            <div aria-hidden className="absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[28px]"
              style={{ background: "radial-gradient(circle, rgba(212,168,79,.20), rgba(214,90,122,.10) 45%, transparent 72%)" }}
            />
            <div
              ref={tiltRef}
              className="relative will-change-transform"
              style={{ transformStyle: "preserve-3d" }}
            >
              <Image
                src="/images/logo.png"
                alt="لوگوی حس زیبایی"
                width={720}
                height={900}
                priority
                className="h-[clamp(260px,42vh,410px)] w-auto max-w-[min(92vw,360px)] object-contain select-none"
                style={{
                  filter: "drop-shadow(0 22px 48px rgba(0,0,0,.55)) drop-shadow(0 0 28px rgba(212,168,79,.14))",
                  transform: "translateZ(28px)",
                  animation: "floatBob 5.5s ease-in-out infinite"
                }}
              />
            </div>
          </div>
          {/* subtle reflection */}
          <div aria-hidden className="mx-auto mt-[-14px] h-12 w-[min(260px,70vw)] blur-[5px] opacity-70"
            style={{
              background: "linear-gradient(to bottom, rgba(255,255,255,.08), transparent)",
              maskImage: "linear-gradient(to bottom, rgba(0,0,0,.45), transparent)"
            }}
          />

          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[rgba(212,168,79,.30)] bg-[rgba(212,168,79,.08)] px-4 py-1.5 text-xs font-bold text-[#f2d28b]">
            <span className="h-[7px] w-[7px] rounded-full bg-[#d4a84f] shadow-[0_0_12px_rgba(212,168,79,.8)] animate-pulse" />
            به‌زودی
          </div>

          <h1 className="mt-4 text-[clamp(34px,6vw,58px)] font-black leading-[1.15]"
            style={{
              background: "linear-gradient(104deg, #f3d291 0%, #d4a84f 22%, #fff3d9 48%, #d4a84f 68%, #d65a7a 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent"
            }}
          >
            حس زیبایی
          </h1>

          <p className="mx-auto mt-3.5 max-w-[500px] text-[clamp(15px,2.2vw,17.5px)] leading-[1.95] text-[#bfaaaa]">
            در حال آماده‌سازی تجربه‌ای تازه از دنیای زیبایی هستیم. به‌زودی با ظاهری جدید و امکاناتی ویژه برمی‌گردیم.
          </p>

          {/* Notify */}
          <div className="mx-auto mt-8 max-w-[500px] rounded-[20px] border border-[rgba(212,168,79,.24)] bg-[linear-gradient(180deg,rgba(255,255,255,.055),rgba(255,255,255,.028))] p-4 shadow-[0_20px_80px_rgba(0,0,0,.55)] backdrop-blur-[10px]">
            {submitted ? (
              <div className="rounded-xl border border-[rgba(212,168,79,.24)] bg-[rgba(212,168,79,.08)] px-4 py-3.5 text-[14.5px] font-semibold text-[#f1d7a4]">
                ممنون! به‌محض آماده شدن به شما اطلاع می‌دهیم.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-wrap gap-2.5">
                <div className="relative min-w-0 flex-1 basis-[240px]">
                  <svg className="pointer-events-none absolute right-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#9c8a88]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 7 9-7"/></svg>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ایمیل شما"
                    className="h-[52px] w-full rounded-xl border border-white/10 bg-[#0c080a]/60 pr-11 pl-3 text-[15px] text-[#f4ece6] placeholder:text-[#8f7d7a] outline-none transition focus:border-[rgba(212,168,79,.55)] focus:ring-[3px] focus:ring-[rgba(212,168,79,.15)]"
                  />
                </div>
                <button
                  type="submit"
                  className="h-[52px] shrink-0 rounded-xl border border-[rgba(212,168,79,.45)] bg-gradient-to-b from-[#dfb56a] to-[#c58a34] px-5 text-[14.8px] font-extrabold text-[#1b1208] shadow-[0_8px_24px_rgba(197,138,52,.22)] transition hover:-translate-y-px hover:brightness-[1.03] active:translate-y-0 max-sm:w-full"
                >
                  اطلاع بده
                </button>
              </form>
            )}
          </div>

          {/* Socials */}
          <div className="mt-7 flex justify-center gap-3">
            <a href="#" aria-label="اینستاگرام" className="flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(212,168,79,.22)] bg-white/[0.035] text-[#d6c0ba] transition hover:-translate-y-0.5 hover:border-[rgba(212,168,79,.55)] hover:bg-[rgba(212,168,79,.07)] hover:text-[#f2d28b]">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/></svg>
            </a>
            <a href="#" aria-label="تلگرام" className="flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(212,168,79,.22)] bg-white/[0.035] text-[#d6c0ba] transition hover:-translate-y-0.5 hover:border-[rgba(212,168,79,.55)] hover:bg-[rgba(212,168,79,.07)] hover:text-[#f2d28b]">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M21 5 3 12l6 2 2 6 3-5 7-10Z"/></svg>
            </a>
          </div>

          <p className="mt-6 text-xs text-[#8f7b78]">
            © {new Date().getFullYear()} حس زیبایی — تمامی حقوق محفوظ است.
          </p>
        </div>
      </div>

      <style>{`
        @keyframes floatBob {
          0%,100% { transform: translateZ(28px) translateY(0px)}
          50% { transform: translateZ(28px) translateY(-10px)}
        }
        @media (prefers-reduced-motion: reduce){
          * { animation: none !important; transition: none !important; }
        }
      `}</style>
    </main>
  )
}

function Particles() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current!
    const ctx = c.getContext("2d", { alpha: true })!
    let w=0,h=0,dpr=1, raf=0
    let particles: {x:number;y:number;r:number;s:number;a:number;gold:boolean}[] = []
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.75)
      w = c.width = window.innerWidth * dpr
      h = c.height = window.innerHeight * dpr
      c.style.width = window.innerWidth + "px"
      c.style.height = window.innerHeight + "px"
      const count = window.innerWidth < 640 ? 14 : 30
      particles = Array.from({ length: count }, (_, i) => ({
        x: Math.random()*w, y: Math.random()*h,
        r: (Math.random()*1.7 + 0.6) * dpr,
        s: (Math.random()*0.22 + 0.08) * dpr,
        a: Math.random()*Math.PI*2,
        gold: i % 3 !== 0
      }))
    }
    resize()
    window.addEventListener("resize", resize)

    if (reduce) return () => window.removeEventListener("resize", resize)

    const tick = () => {
      ctx.clearRect(0,0,w,h)
      for (const p of particles) {
        p.y -= p.s
        p.x += Math.sin(p.a += 0.012) * 0.14
        if (p.y < -10) { p.y = h + 10; p.x = Math.random()*w }
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI*2)
        ctx.fillStyle = p.gold ? "rgba(212,168,79,0.78)" : "rgba(214,90,122,0.72)"
        ctx.fill()
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize) }
  }, [])
  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-[1] opacity-90" aria-hidden />
}
