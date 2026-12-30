import { useCallback, useEffect, useRef } from 'react'

/**
 * Car accelerator engine sound synthesized with Web Audio API.
 * Simulates RPM rising through virtual gears based on live typing speed (WPM).
 */
export function useRaceAudio(enabled) {
  const ctxRef = useRef(null)
  const nodesRef = useRef(null)

  const ensureContext = useCallback(() => {
    if (!ctxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (!AudioCtx) return null
      ctxRef.current = new AudioCtx()
    }
    if (ctxRef.current.state === 'suspended') {
      ctxRef.current.resume().catch(() => {})
    }
    return ctxRef.current
  }, [])

  const stop = useCallback(() => {
    const nodes = nodesRef.current
    const ctx = ctxRef.current
    if (!nodes || !ctx) return

    nodesRef.current = null
    try {
      nodes.masterGain.gain.cancelScheduledValues(ctx.currentTime)
      nodes.masterGain.gain.setTargetAtTime(0, ctx.currentTime, 0.08)
      window.setTimeout(() => {
        try {
          nodes.engineOsc.stop()
          nodes.subOsc.stop()
          nodes.lfo.stop()
          nodes.noise.stop()
        } catch {
          // ignore
        }
      }, 180)
    } catch {
      // ignore
    }
  }, [])

  const createEngineNodes = useCallback((ctx) => {
    // Primary engine oscillator (throaty sawtooth)
    const engineOsc = ctx.createOscillator()
    engineOsc.type = 'sawtooth'
    engineOsc.frequency.value = 65

    // Sub-octave rumble
    const subOsc = ctx.createOscillator()
    subOsc.type = 'triangle'
    subOsc.frequency.value = 32.5

    // Cylinder pulse LFO for realistic engine throb
    const lfo = ctx.createOscillator()
    lfo.type = 'sine'
    lfo.frequency.value = 14
    const lfoGain = ctx.createGain()
    lfoGain.gain.value = 0.25

    // Subtle exhaust air noise buffer
    const bufferSize = ctx.sampleRate * 1.5
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = noiseBuffer.getChannelData(0)
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = Math.random() * 2 - 1
    }
    const noise = ctx.createBufferSource()
    noise.buffer = noiseBuffer
    noise.loop = true

    const noiseFilter = ctx.createBiquadFilter()
    noiseFilter.type = 'bandpass'
    noiseFilter.frequency.value = 420
    noiseFilter.Q.value = 1.4
    const noiseGain = ctx.createGain()
    noiseGain.gain.value = 0.015

    // Main low-pass exhaust filter
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 360
    filter.Q.value = 2.2

    // Master output gain
    const masterGain = ctx.createGain()
    masterGain.gain.value = 0

    // Pulse modulation gain node
    const pulseGain = ctx.createGain()
    pulseGain.gain.value = 0.85

    lfo.connect(lfoGain)
    lfoGain.connect(pulseGain.gain)

    engineOsc.connect(pulseGain)
    subOsc.connect(pulseGain)
    pulseGain.connect(filter)

    noise.connect(noiseFilter)
    noiseFilter.connect(noiseGain)
    noiseGain.connect(masterGain)

    filter.connect(masterGain)
    masterGain.connect(ctx.destination)

    engineOsc.start()
    subOsc.start()
    lfo.start()
    noise.start()

    return { engineOsc, subOsc, lfo, filter, noiseFilter, noiseGain, masterGain }
  }, [])

  const updateSpeed = useCallback(
    (wpm) => {
      if (!enabled) return
      const ctx = ensureContext()
      if (!ctx) return

      if (wpm <= 0) {
        if (nodesRef.current) {
          nodesRef.current.masterGain.gain.setTargetAtTime(0, ctx.currentTime, 0.14)
        }
        return
      }

      try {
        if (!nodesRef.current) {
          nodesRef.current = createEngineNodes(ctx)
        }

        const { engineOsc, subOsc, lfo, filter, noiseFilter, noiseGain, masterGain } =
          nodesRef.current

        const clamped = Math.min(140, Math.max(0, wpm))
        // Simulate shifting through 4 virtual gears as WPM rises
        const gearSpeed = 35
        const gearIndex = Math.min(3, Math.floor(clamped / gearSpeed))
        const rpmInGear = (clamped % gearSpeed) / gearSpeed
        const rpm = Math.min(1, 0.25 + rpmInGear * 0.75 + gearIndex * 0.08)

        const baseFreq = 62 + rpm * 145
        const filterCutoff = 320 + rpm * 780
        const pulseRate = 13 + rpm * 24
        const targetGain = 0.08 + (clamped / 140) * 0.12

        const now = ctx.currentTime
        engineOsc.frequency.setTargetAtTime(baseFreq, now, 0.14)
        subOsc.frequency.setTargetAtTime(baseFreq * 0.5, now, 0.14)
        lfo.frequency.setTargetAtTime(pulseRate, now, 0.14)
        filter.frequency.setTargetAtTime(filterCutoff, now, 0.14)
        noiseFilter.frequency.setTargetAtTime(380 + rpm * 900, now, 0.14)
        noiseGain.gain.setTargetAtTime(0.01 + (clamped / 140) * 0.035, now, 0.14)
        masterGain.gain.setTargetAtTime(targetGain, now, 0.12)
      } catch {
        // ignore audio errors
      }
    },
    [enabled, ensureContext, createEngineNodes]
  )

  useEffect(() => {
    if (enabled) {
      ensureContext()
    } else {
      stop()
    }
    return () => stop()
  }, [enabled, ensureContext, stop])

  return { updateSpeed, stop }
}
