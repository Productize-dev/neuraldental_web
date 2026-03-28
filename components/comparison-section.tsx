"use client"

import { X, Check } from "lucide-react"
import { FadeIn } from "@/components/fade-in"
import { ToothSVG, MolarSVG, ShineSVG, CrosshairSVG, ToothbrushSVG } from "@/components/tooth-pattern"

const agencyProblems = [
  "Fees mensuales altos sin garantia de pacientes",
  "Anuncios genericos que no hablan de odontologia",
  "Creativos virales o trends que suman vistas pero no convierten en citas",
  "Te piden 3 meses para ver resultados",
  "Gestionan 50 clientes de distintos rubros al mismo tiempo",
  "Sin seguimiento: el lead llega frio y se pierde",
  "No entienden el precio promedio de un tratamiento dental",
  "Reportes incomprensibles, sin metricas reales",
]

const neuralFlowBenefits = [
  "Sistema pago por resultado: si no llegan pacientes, no cobras",
  "Anuncios para implantes, ortodoncia, blanqueamiento y mas",
  "IA entrenada exclusivamente en el nicho dental",
  "Primeros pacientes en los primeros 30 días",
  "Nos especializamos SÓLO en clínicas dentales",
  "Bot llama al lead en segundos antes de que se enfrie",
  "Entendemos el valor de los servicios que ofrecen y lo comunicamos bien",
  "Hasta 3 clínicas por ciudad: mientras la tuya esté con nosotros, tu competencia local no accede al sistema",
]

export function ComparisonSection() {
  return (
    <section id="comparacion" className="relative overflow-hidden bg-background px-6 py-24 md:py-32">
      {/* Dental decorations */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <ToothSVG className="absolute -right-16 bottom-0 translate-y-1/3 rotate-[-6deg] text-primary opacity-[0.06]" size={300} />
        <ToothbrushSVG className="absolute top-8 left-4 rotate-[10deg] text-foreground opacity-[0.05]" size={120} />
        <MolarSVG className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 rotate-[15deg] text-primary opacity-[0.04]" size={180} />
        <CrosshairSVG className="absolute top-16 right-16 text-primary opacity-[0.08]" size={26} />
        <ShineSVG className="absolute bottom-20 left-1/4 text-primary opacity-[0.09]" size={20} />
        <ShineSVG className="absolute top-1/3 right-1/3 text-primary opacity-[0.07]" size={16} />
      </div>

      <div className="absolute inset-x-0 top-0 h-px bg-border" />

      <div className="mx-auto max-w-7xl">
        <FadeIn>
          <div className="mb-16 text-center">
            <span className="inline-block rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary">
              Por que somos diferentes
            </span>
            <h2 className="mt-6 font-mono text-3xl font-extrabold tracking-tight text-foreground md:text-5xl text-balance">
              Agencia Tradicional vs NeuralDental
            </h2>
          </div>
        </FadeIn>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Agency column */}
          <FadeIn direction="left" delay={200}>
            <div className="h-full rounded-2xl border border-border bg-card p-8 md:p-10">
              <div className="mb-7 flex items-center gap-3 border-b border-border pb-5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-destructive/10">
                  <X className="h-3.5 w-3.5 text-destructive" />
                </span>
                <h3 className="font-mono text-xl font-bold text-foreground">Agencia de Marketing</h3>
              </div>
              <div className="flex flex-col gap-4">
                {agencyProblems.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-destructive/10">
                      <X className="h-3 w-3 text-destructive" />
                    </div>
                    <span className="text-sm leading-relaxed text-muted-foreground md:text-base">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* NeuralDental column */}
          <FadeIn direction="right" delay={400}>
            <div className="relative h-full overflow-hidden rounded-2xl border-2 border-primary/25 bg-primary/[0.03] p-8 md:p-10">
              <div className="pointer-events-none absolute -bottom-10 -right-10 text-primary opacity-[0.08]" aria-hidden="true">
                <MolarSVG size={160} />
              </div>
              <div className="mb-7 flex items-center gap-3 border-b border-primary/15 pb-5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10">
                  <Check className="h-3.5 w-3.5 text-primary" />
                </span>
                <h3 className="font-mono text-xl font-bold text-primary">NeuralDental</h3>
              </div>
              <div className="flex flex-col gap-4">
                {neuralFlowBenefits.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10">
                      <Check className="h-3 w-3 text-primary" />
                    </div>
                    <span className="text-sm font-medium leading-relaxed text-foreground md:text-base">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
