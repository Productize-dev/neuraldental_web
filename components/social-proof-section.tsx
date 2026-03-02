"use client"

import { TrendingUp, Users, Calendar, DollarSign } from "lucide-react"
import { FadeIn } from "@/components/fade-in"
import { MolarSVG, ToothSVG, ShineSVG, PlusSVG, DentalMirrorSVG } from "@/components/tooth-pattern"

const results = [
  {
    icon: Users,
    metric: "+38",
    label: "Pacientes nuevos por mes para implantes y ortodoncia",
    detail: "Dr. Martinez Ortodoncia, CDMX",
  },
  {
    icon: Calendar,
    metric: "91%",
    label: "Tasa de asistencia a primera consulta dental",
    detail: "Clínica Dental Sonrisa, Bogotá",
  },
  {
    icon: DollarSign,
    metric: "5.8x",
    label: "ROI en campanas de implantes dentales",
    detail: "Centro Dental Elite, Medellin",
  },
  {
    icon: TrendingUp,
    metric: "-68%",
    label: "Costo por paciente nuevo vs publicidad tradicional",
    detail: "Dental Care Plus, Lima",
  },
]

export function SocialProofSection() {
  return (
    <section className="relative overflow-hidden bg-secondary px-6 py-24 md:py-32">
      {/* Dental decorations */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <MolarSVG className="absolute -left-12 top-1/2 -translate-y-1/2 rotate-[-10deg] text-primary opacity-[0.06]" size={220} />
        <ToothSVG className="absolute -right-8 bottom-0 translate-y-1/4 rotate-[8deg] text-foreground opacity-[0.05]" size={160} />
        <DentalMirrorSVG className="absolute right-16 top-8 rotate-[-15deg] text-primary opacity-[0.06]" size={90} />
        <ShineSVG className="absolute top-12 left-1/3 text-primary opacity-[0.10]" size={22} />
        <ShineSVG className="absolute bottom-14 right-1/3 text-primary opacity-[0.08]" size={16} />
        <PlusSVG className="absolute top-20 right-8 text-muted-foreground opacity-[0.08]" size={16} />
      </div>

      <div className="absolute inset-x-0 top-0 h-px bg-border" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <FadeIn>
          <div className="mb-16 text-center">
            <span className="inline-block rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary">
              Resultados reales
            </span>
            <h2 className="mt-6 font-mono text-3xl font-extrabold tracking-tight text-foreground md:text-5xl text-balance">
              Numeros Que Hablan Por Si Solos
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-muted-foreground">
              Resultados reales de dentistas en Mexico, Colombia, Peru y Chile que usan NeuralDental para llenar su agenda mes a mes.
            </p>
          </div>
        </FadeIn>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {results.map((result, i) => (
            <FadeIn key={result.label} delay={i * 120}>
              <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background p-7 transition-all hover:border-primary/30 hover:shadow-md hover:shadow-primary/5">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-primary/20 bg-primary/5">
                  <result.icon className="h-5 w-5 text-primary" />
                </div>
                <span className="font-mono text-4xl font-extrabold text-primary">
                  {result.metric}
                </span>
                <p className="mt-2 text-sm font-semibold leading-snug text-foreground">
                  {result.label}
                </p>
                <p className="mt-auto border-t border-border pt-5 text-xs text-muted-foreground">
                  {result.detail}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
