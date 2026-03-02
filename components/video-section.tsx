"use client"

import { Play } from "lucide-react"
import { useState } from "react"
import { FadeIn } from "@/components/fade-in"
import { ToothSVG, MolarSVG, ToothbrushSVG, DentalMirrorSVG, ShineSVG, PlusSVG, CrosshairSVG } from "@/components/tooth-pattern"

const steps = [
  { number: "1", label: "Lead desde Meta Ads" },
  { number: "2", label: "IA hace el follow-up" },
  { number: "3", label: "Paciente agenda cita" },
  { number: "4", label: "Clínica atiende y vende" },
]

export function VideoSection() {
  const [playing, setPlaying] = useState(false)

  return (
    <section id="video" className="relative overflow-hidden bg-foreground px-6 py-24 md:py-32">

      {/* Rich dental art on dark background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden text-white" aria-hidden="true">
        {/* Large molar right */}
        <MolarSVG className="absolute -right-16 top-1/2 -translate-y-1/2 rotate-[8deg] opacity-[0.06]" size={360} />
        {/* Tooth top left */}
        <ToothSVG className="absolute -top-12 -left-8 rotate-[-15deg] opacity-[0.07]" size={220} />
        {/* Toothbrush bottom left */}
        <ToothbrushSVG className="absolute bottom-4 left-8 rotate-[-10deg] opacity-[0.06]" size={140} />
        {/* Mirror mid right */}
        <DentalMirrorSVG className="absolute bottom-8 right-20 rotate-[18deg] opacity-[0.05]" size={100} />
        {/* Small scattered */}
        <ShineSVG className="absolute top-12 right-1/3 opacity-[0.12] text-primary" size={24} />
        <ShineSVG className="absolute bottom-16 left-1/3 opacity-[0.10] text-primary" size={18} />
        <CrosshairSVG className="absolute top-8 right-16 opacity-[0.09] text-primary" size={28} />
        <PlusSVG className="absolute bottom-10 right-40 opacity-[0.08]" size={16} />
        <PlusSVG className="absolute top-1/2 left-6 opacity-[0.07]" size={14} />
        {/* Small tooth bottom center */}
        <ToothSVG className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/3 rotate-[5deg] opacity-[0.05]" size={160} />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl">
        <FadeIn>
          <div className="mb-10 text-center">
            <span className="inline-block rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
              Ve como funciona
            </span>
            <h2 className="mt-6 font-mono text-3xl font-bold tracking-tight text-white md:text-4xl text-balance">
              Mira Como Tu Clínica Dental Consigue Pacientes en Automático
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/70">
              Un sistema que trabaja las 24 horas mientras tu te enfocas en dar
              la mejor atención dental a tus pacientes.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={200}>
          {/* Video placeholder */}
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-2xl">
            <div className="relative aspect-video w-full">
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent" />

              {/* Inner dental watermark art */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.04] text-white" aria-hidden="true">
                <MolarSVG size={260} />
              </div>

              {/* Play button */}
              <button
                onClick={() => setPlaying(true)}
                className="absolute inset-0 flex flex-col items-center justify-center gap-4 transition-all hover:bg-white/[0.04] group"
                aria-label="Reproducir video"
              >
                <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-white/30 bg-white/10 backdrop-blur-sm transition-all group-hover:scale-110 group-hover:border-primary group-hover:bg-primary/20">
                  <Play className="ml-1 h-8 w-8 fill-white text-white" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                  Reproducir video explicativo
                </span>
              </button>

              {/* Top left label */}
              <div className="absolute left-4 top-4 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 backdrop-blur-sm">
                <span className="text-xs font-medium text-white/70 tracking-wide">NeuralDental — Sistema Dental</span>
              </div>
              {/* Top right live badge */}
              <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-lg border border-primary/40 bg-primary/10 px-3 py-1.5">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
                <span className="text-xs font-bold text-primary">EN VIVO 24/7</span>
              </div>
              {/* Bottom left hint */}
              <div className="absolute bottom-4 left-4">
                <span className="text-xs text-white/50">Activa el sonido para mejor experiencia</span>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Flow steps */}
        <FadeIn delay={400}>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {steps.map((step, i) => (
              <div
                key={step.number}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/20 font-mono text-sm font-bold text-primary">
                  {step.number}
                </span>
                <span className="text-xs font-medium leading-tight text-white/80">{step.label}</span>
                {i < steps.length - 1 && (
                  <span className="ml-auto hidden text-white/25 sm:block">→</span>
                )}
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
