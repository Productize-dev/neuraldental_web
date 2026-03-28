"use client"

import { X, Check } from "lucide-react"
import { FadeIn } from "@/components/fade-in"
import { ToothSVG, MolarSVG, ShineSVG, ToothbrushSVG, PlusSVG } from "@/components/tooth-pattern"

const painPoints = [
  "Tu agenda depende del boca a boca y no sabes cuando llegara el proximo paciente",
  "Gastas en anuncios genericos que atraen curiosos, no pacientes para implantes u ortodoncia",
  "Un paciente interesado te escribe, tu equipo tarda en responder y ya se fue con la competencia",
  "Tienes capacidad para atender más pacientes pero tus sillas siguen vacías ciertos días",
  "No puedes crecer porque todo depende de ti: si no estas, el consultorio no funciona",
]

const solutions = [
  "Un flujo predecible de 10 - 20 pacientes nuevos al mes, listos para agendar",
  "Anuncios específicos para implantes, ortodoncia, blanqueamiento y más servicios dentales",
  "Tu IA responde en segundos, califica al paciente y agenda la cita mientras atiendes",
  "El sistema trabaja 24/7: lunes en la mañana, sábado por la noche, festivos",
  "Escala sin contratar más personal: la tecnología hace el trabajo operativo por ti",
]

export function PainPointsSection() {
  return (
    <section id="problema" className="relative overflow-hidden bg-background px-6 py-24 md:py-32">
      {/* Dental decorations */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <MolarSVG className="absolute -top-8 right-6 rotate-[14deg] text-primary opacity-[0.06]" size={140} />
        <ToothbrushSVG className="absolute bottom-4 right-12 rotate-[8deg] text-foreground opacity-[0.05]" size={100} />
        <ToothSVG className="absolute bottom-10 left-0 -translate-x-1/3 rotate-[-10deg] text-primary opacity-[0.06]" size={120} />
        <ShineSVG className="absolute top-16 left-1/4 text-primary opacity-[0.10]" size={24} />
        <ShineSVG className="absolute bottom-20 right-1/3 text-primary opacity-[0.08]" size={18} />
        <PlusSVG className="absolute top-1/2 right-8 text-primary opacity-[0.09]" size={18} />
        <PlusSVG className="absolute top-20 left-8 text-muted-foreground opacity-[0.08]" size={14} />
      </div>

      <div className="absolute inset-x-0 top-0 h-px bg-border" />

      <div className="mx-auto max-w-7xl">
        <FadeIn>
          <div className="mb-16 text-center">
            <span className="inline-block rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary">
              Doctor, seamos honestos...
            </span>
            <h2 className="mt-6 font-mono text-3xl font-extrabold tracking-tight text-foreground md:text-5xl text-balance">
              Estudiaste Años Para Ser Dentista,{" "}
              <br className="hidden md:block" />
              No Para Preocuparte Por Llenar Tu Agenda
            </h2>
          </div>
        </FadeIn>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Pain side */}
          <FadeIn direction="left" delay={200}>
            <div className="relative h-full overflow-hidden rounded-2xl border border-border bg-card p-8 md:p-10">
              <div className="pointer-events-none absolute -bottom-8 -right-8 text-destructive opacity-[0.06]" aria-hidden="true">
                <ToothSVG size={140} />
              </div>
              <div className="mb-6 flex items-center gap-3 border-b border-border pb-5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-destructive/10">
                  <X className="h-4 w-4 text-destructive" />
                </span>
                <h3 className="font-mono text-xl font-bold text-foreground">
                  Te suena familiar?
                </h3>
              </div>
              <div className="flex flex-col gap-5">
                {painPoints.map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-destructive/10">
                      <X className="h-3 w-3 text-destructive" />
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground md:text-base">{point}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Solution side */}
          <FadeIn direction="right" delay={400}>
            <div className="relative h-full overflow-hidden rounded-2xl border-2 border-primary/20 bg-primary/[0.03] p-8 md:p-10">
              <div className="pointer-events-none absolute -bottom-8 -right-8 text-primary opacity-[0.08]" aria-hidden="true">
                <ToothSVG size={140} />
              </div>
              <div className="mb-6 flex items-center gap-3 border-b border-primary/15 pb-5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                  <Check className="h-4 w-4 text-primary" />
                </span>
                <h3 className="font-mono text-xl font-bold text-foreground">
                  Como te sentirias si pudieras tener...
                </h3>
              </div>
              <div className="flex flex-col gap-5">
                {solutions.map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10">
                      <Check className="h-3 w-3 text-primary" />
                    </div>
                    <p className="text-sm font-medium leading-relaxed text-foreground md:text-base">{point}</p>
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
