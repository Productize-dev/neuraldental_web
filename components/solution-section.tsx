"use client"

import { Megaphone, Bot, CalendarCheck, BarChart3 } from "lucide-react"
import { FadeIn } from "@/components/fade-in"
import { ToothSVG, MolarSVG, DentalMirrorSVG, ShineSVG, CrosshairSVG, PlusSVG } from "@/components/tooth-pattern"

const features = [
  {
    icon: Megaphone,
    title: "Anuncios Dentales con IA",
    tag: "Meta Ads",
    description:
      "Creamos anuncios UGC con inteligencia artificial para tus servicios: implantes, ortodoncia, blanqueamiento, carillas y más. Estrategias probadas que atraen pacientes listos para tratarse, no sólo curiosos.",
  },
  {
    icon: Bot,
    title: "Bot de Llamadas y Mensajes 24/7",
    tag: "IA Conversacional",
    description:
      "Nuestra IA llama y escribe a cada lead en segundos. Responde preguntas sobre precios, seguros y tratamientos dentales. Agenda la cita sin que tu equipo levante el telefono.",
  },
  {
    icon: CalendarCheck,
    title: "Tu Silla Siempre Ocupada",
    tag: "Agendamiento Auto",
    description:
      "El sistema agenda directamente en tu software dental. Los pacientes llegan confirmados con recordatorios por WhatsApp para eliminar los no-shows.",
  },
  {
    icon: BarChart3,
    title: "Control Total de Tu Clínica",
    tag: "Dashboard",
    description:
      "Ve en tiempo real cuántos leads entran, cuántas citas se agendan y cuánto factura cada tratamiento. Escala los servicios de mayor rentabilidad.",
  },
]

export function SolutionSection() {
  return (
    <section id="solucion" className="relative overflow-hidden bg-secondary px-6 py-24 md:py-32">
      {/* Dental decorations */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <MolarSVG className="absolute -top-10 right-1/4 rotate-[-8deg] text-primary opacity-[0.06]" size={160} />
        <DentalMirrorSVG className="absolute bottom-6 left-6 rotate-[12deg] text-primary opacity-[0.06]" size={110} />
        <ToothSVG className="absolute top-1/2 right-2 translate-x-1/3 -translate-y-1/2 rotate-[10deg] text-foreground opacity-[0.05]" size={180} />
        <CrosshairSVG className="absolute top-12 left-14 text-primary opacity-[0.08]" size={28} />
        <ShineSVG className="absolute bottom-20 right-24 text-primary opacity-[0.10]" size={22} />
        <PlusSVG className="absolute top-1/3 right-10 text-muted-foreground opacity-[0.07]" size={16} />
      </div>

      <div className="absolute inset-x-0 top-0 h-px bg-border" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <FadeIn>
          <div className="mb-16 text-center">
            <span className="inline-block rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary">
              La solución
            </span>
            <h2 className="mt-6 font-mono text-3xl font-extrabold tracking-tight text-foreground md:text-5xl text-balance">
              El Único Sistema de Marketing Construido para Clínicas Dentales
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-muted-foreground">
              No es una agencia generica. Cada herramienta, cada mensaje y cada anuncio esta pensado
              exclusivamente para el nicho dental en Latinoamerica.
            </p>
          </div>
        </FadeIn>

        <div className="grid gap-5 sm:grid-cols-2">
          {features.map((feature, i) => (
            <FadeIn key={feature.title} delay={i * 120}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-background p-8 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 md:p-10">
                {/* Tooth watermark on hover */}
                <div className="pointer-events-none absolute -bottom-4 -right-4 text-primary opacity-0 transition-opacity group-hover:opacity-[0.07]" aria-hidden="true">
                  <MolarSVG size={90} />
                </div>

                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/5 transition-colors group-hover:bg-primary/10">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <span className="rounded-full border border-border bg-secondary px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    {feature.tag}
                  </span>
                </div>
                <h3 className="font-mono text-lg font-bold text-foreground md:text-xl">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                  {feature.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
