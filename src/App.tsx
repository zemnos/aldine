import { useEffect, useRef } from 'react'

const HEADLINE_LINES = ['Letters carry', 'weight.']

const NAV_LINKS = ['Typefaces', 'In Use', 'Journal', 'Licensing']

const SPECIMEN =
  'Aa Gg Qq Rr & ¶ § @ fi ffl 1470 — Aldine Grotesk · Aldine Text · Aldine Poster · '

const GRAVITY_RADIUS = 320

export default function App() {
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([])
  const mouse = useRef({ x: -9999, y: -9999 })

  // Cursor gravity: every letter's variable-font weight eases toward a
  // target derived from its distance to the pointer.
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX
      mouse.current.y = e.clientY
    }
    window.addEventListener('mousemove', onMove)

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const weights: number[] = []
    let raf = 0

    const tick = () => {
      lettersRef.current.forEach((el, i) => {
        if (!el) return
        const rect = el.getBoundingClientRect()
        const cx = rect.left + rect.width / 2
        const cy = rect.top + rect.height / 2
        const dist = Math.hypot(mouse.current.x - cx, mouse.current.y - cy)
        const t = Math.max(0, 1 - dist / GRAVITY_RADIUS)
        const eased = t * t * (3 - 2 * t)
        const target = 200 + eased * 700
        const current = weights[i] ?? 200
        const next = current + (target - current) * 0.16
        weights[i] = next
        el.style.fontVariationSettings = `'opsz' 144, 'wght' ${next.toFixed(0)}, 'SOFT' ${(eased * 60).toFixed(0)}, 'WONK' 0`
      })
      raf = requestAnimationFrame(tick)
    }

    if (!reduced) raf = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  let letterIndex = -1

  return (
    <div className="flex min-h-screen flex-col overflow-hidden bg-paper text-ink">
      <nav className="flex items-center justify-between px-6 py-5 sm:px-10">
        <a href="#" className="font-fraunces text-2xl italic" style={{ fontVariationSettings: "'opsz' 144, 'wght' 500" }}>
          Aldine<sup className="text-xs not-italic">®</sup>
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href="#"
              className="text-sm text-ink/60 transition-colors hover:text-ink"
            >
              {link}
            </a>
          ))}
        </div>
        <button className="rounded-full bg-ink px-6 py-2.5 text-sm font-medium text-paper transition-transform hover:scale-[1.03]">
          Get trial fonts
        </button>
      </nav>

      <main className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <p className="anim-rise text-[11px] uppercase tracking-[4px] text-vermilion">
          Independent type foundry — est. 2019, Istanbul
        </p>

        <h1
          className="anim-rise-1 mt-8 select-none leading-[0.92]"
          aria-label={HEADLINE_LINES.join(' ')}
        >
          {HEADLINE_LINES.map((line, lineIdx) => (
            <span key={lineIdx} className="block whitespace-nowrap">
              {line.split('').map((char, i) => {
                letterIndex += 1
                const idx = letterIndex
                return (
                  <span
                    key={`${lineIdx}-${i}`}
                    ref={(el) => {
                      lettersRef.current[idx] = el
                    }}
                    className="font-fraunces inline-block text-[15vw] sm:text-[13vw] md:text-[11vw]"
                    aria-hidden="true"
                  >
                    {char === ' ' ? ' ' : char}
                  </span>
                )
              })}
            </span>
          ))}
        </h1>

        <p className="anim-rise-2 mt-8 max-w-md text-sm leading-relaxed text-ink/60 sm:text-base">
          Every glyph in our catalogue lives on a weight axis from hairline to
          black. Move your cursor across the words above — type is not static,
          and neither are we.
        </p>

        <div className="anim-rise-2 mt-10 flex items-center gap-4">
          <button className="rounded-full bg-vermilion px-8 py-3.5 text-sm font-medium text-paper transition-transform hover:scale-[1.03]">
            Browse the catalogue
          </button>
          <a href="#" className="text-sm text-ink/60 underline underline-offset-4 transition-colors hover:text-ink">
            Read our story
          </a>
        </div>
      </main>

      <footer className="border-t border-ink/10 py-5">
        <div className="overflow-hidden whitespace-nowrap">
          <div className="animate-marquee inline-flex w-max">
            {[0, 1].map((copy) => (
              <span
                key={copy}
                className="font-fraunces pr-4 text-2xl italic text-ink/40"
                style={{ fontVariationSettings: "'opsz' 60, 'wght' 350" }}
                aria-hidden={copy === 1}
              >
                {SPECIMEN.repeat(3)}
              </span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}
