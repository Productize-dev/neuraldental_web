"use client"

import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FadeIn } from "@/components/fade-in"
import { ToothPattern, ToothSVG, MolarSVG, ShineSVG, DentalMirrorSVG, ToothbrushSVG } from "@/components/tooth-pattern"

const specialties = [
  "Implantes Dentales",
  "Ortodoncia",
  "Blanqueamiento",
  "Carillas",
  "Endodoncia",
  "Limpieza Dental",
]

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-6 pt-24 pb-16">

      {/* Full scattered dental background */}
      <ToothPattern opacity={0.055} />

      {/* Large featured tooth — top right corner */}
      <div
        className="pointer-events-none absolute -top-8 right-0 translate-x-1/4 rotate-12 text-primary opacity-[0.07]"
        aria-hidden="true"
      >
        <MolarSVG size={340} />
      </div>

      {/* Large toothbrush — bottom left */}
      <div
        className="pointer-events-none absolute bottom-0 -left-4 -rotate-12 text-primary opacity-[0.06]"
        aria-hidden="true"
      >
        <ToothbrushSVG size={180} />
      </div>

      {/* Dental mirror — bottom right */}
      <div
        className="pointer-events-none absolute bottom-8 right-16 rotate-[20deg] text-foreground opacity-[0.05]"
        aria-hidden="true"
      >
        <DentalMirrorSVG size={120} />
      </div>

      {/* Sparkles */}
      <ShineSVG className="pointer-events-none absolute top-32 left-1/4 text-primary opacity-[0.12]" size={28} />
      <ShineSVG className="pointer-events-none absolute bottom-40 right-1/4 text-primary opacity-[0.10]" size={20} />

      {/* Dot grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `radial-gradient(circle, #111318 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <FadeIn delay={100}>
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-2.5">
            <ToothSVG size={14} className="shrink-0 text-primary" />
            <span className="flex flex-col items-start gap-0.5 text-left leading-tight text-primary sm:items-center sm:text-center">
              <span className="font-mono text-sm font-extrabold tracking-tight md:text-base">100% Dental</span>
              <span className="text-xs font-semibold text-primary/90 md:text-sm">Hecho solo para clínicas</span>
            </span>
          </div>
        </FadeIn>

        <FadeIn delay={200}>
          <h1 className="font-mono text-4xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl text-balance">
            Agrega{" "}
            <span className="relative inline-block">
              <span className="relative z-10 text-primary">10 - 20 pacientes</span>
              <svg className="absolute -bottom-2 left-0 w-full" height="6" viewBox="0 0 200 6" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 4 C40 0, 80 6, 120 2 C160 -2, 180 5, 200 3" stroke="#ff6b35" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              </svg>
            </span>{" "}
            Nuevos a Tu Clínica Dental Cada Mes{" "}
            <span className="text-muted-foreground">O No Pagas.</span>
          </h1>
        </FadeIn>

        <FadeIn delay={400}>
          <p className="mx-auto mt-10 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            El sistema de captación diseñado específicamente para dentistas alrededor del mundo.
            Meta Ads con IA, bot de llamadas y seguimiento automático para que tu silla siempre
            este ocupada.
          </p>
        </FadeIn>

        {/* Specialty pills */}
        <FadeIn delay={500}>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {specialties.map((s) => (
              <span
                key={s}
                className="rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground"
              >
                {s}
              </span>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={600}>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-base px-8 py-6 rounded-2xl shadow-lg shadow-primary/20"
            >
              <a 
                href="#agendar" 
                className="flex items-center gap-2"
                data-cal-link="manuel-vargas-lganje/neuraldental-meeting"
                data-cal-namespace="neuraldental-meeting"
                data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
              >
                Agenda Tu Sesion de Crecimiento
                <ArrowRight className="h-5 w-5" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-border bg-background text-foreground hover:bg-secondary font-medium text-base px-8 py-6 rounded-2xl"
            >
              <a href="#video">Ver Como Funciona</a>
            </Button>
          </div>
        </FadeIn>

        {/* Stats row */}
        <FadeIn delay={700}>
          <div className="mx-auto mt-20 grid max-w-3xl grid-cols-3 divide-x divide-border overflow-hidden rounded-2xl border border-border bg-card">
            {[
              { value: "100% Dental", label: "Hecho solo para clínicas" },
              { value: "30 días", label: "Para ver pacientes nuevos" },
              { value: "24/7", label: "IA agendando citas" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-1 px-4 py-6">
                <span className="font-mono text-2xl font-extrabold text-primary md:text-3xl">
                  {stat.value}
                </span>
                <span className="text-center text-xs leading-tight text-muted-foreground">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
