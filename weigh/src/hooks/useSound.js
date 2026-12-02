import { useCallback, useRef } from 'react'

/** Tiny synthesized sound effects (Web Audio API) — no audio files needed. */
export default function useSound(enabled) {
  const ctxRef = useRef(null)

  const getCtx = () => {
    if (!ctxRef.current) ctxRef.current = new (window.AudioContext || window.webkitAudioContext)()
    return ctxRef.current
  }

  const tone = useCallback(
    (from, to, duration, type = 'sine', volume = 0.5, delay = 0) => {
      if (!enabled) return
      try {
        const ctx = getCtx()
        const t = ctx.currentTime + delay
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = type
        osc.frequency.setValueAtTime(from, t)
        osc.frequency.exponentialRampToValueAtTime(to, t + duration)
        gain.gain.setValueAtTime(volume, t)
        gain.gain.exponentialRampToValueAtTime(0.001, t + duration)
        osc.connect(gain).connect(ctx.destination)
        osc.start(t)
        osc.stop(t + duration)
      } catch {
        /* audio not available */
      }
    },
    [enabled]
  )

  const gavel = useCallback(() => {
    tone(180, 40, 0.25, 'triangle', 0.9)
    tone(2400, 300, 0.05, 'square', 0.15)
  }, [tone])

  const objection = useCallback(() => {
    tone(520, 880, 0.12, 'square', 0.25)
    tone(880, 660, 0.18, 'square', 0.25, 0.12)
  }, [tone])

  const pop = useCallback(() => tone(600, 1200, 0.08, 'sine', 0.3), [tone])
  const fail = useCallback(() => tone(300, 90, 0.4, 'sawtooth', 0.25), [tone])
  const fanfare = useCallback(() => {
    ;[523, 659, 784, 1046].forEach((f, i) => tone(f, f, 0.18, 'triangle', 0.3, i * 0.11))
  }, [tone])

  return { gavel, objection, pop, fail, fanfare }
}
