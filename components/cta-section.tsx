"use client"

import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FadeIn } from "@/components/fade-in"
import { ToothSVG, MolarSVG, ToothbrushSVG, DentalMirrorSVG, ShineSVG, PlusSVG, CrosshairSVG } from "@/components/tooth-pattern"

export function CTASection() {
  return (
    <section id="agendar" className="relative overflow-hidden bg-foreground px-6 py-24 md:py-36">
      {/* Rich dental art on dark background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden text-white" aria-hidden="true">
        {/* Large molar left */}
        <MolarSVG className="absolute -left-16 top-1/2 -translate-y-1/2 rotate-[-12deg] opacity-[0.07]" size={300} />
        {/* Large tooth right */}
        <ToothSVG className="absolute -right-12 bottom-0 translate-y-1/4 rotate-[8deg] opacity-[0.07]" size={280} />
        {/* Toothbrush top right */}
        <ToothbrushSVG className="absolute right-8 top-8 rotate-[20deg] opacity-[0.06]" size={130} />
        {/* Mirror bottom left */}
        <DentalMirrorSVG className="absolute bottom-8 left-20 rotate-[-10deg] opacity-[0.06]" size={100} />
        {/* Giant centered tooth watermark */}
        <ToothSVG className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03]" size={520} />
        {/* Small accents */}
        <ShineSVG className="absolute top-10 left-1/3 opacity-[0.14] text-primary" size={26} />
        <ShineSVG className="absolute bottom-14 right-1/4 opacity-[0.12] text-primary" size={20} />
        <CrosshairSVG className="absolute top-14 right-1/3 opacity-[0.09] text-primary" size={28} />
        <PlusSVG className="absolute bottom-16 left-1/4 opacity-[0.09]" size={18} />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <FadeIn>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-2">
            <ToothSVG size={14} className="text-primary" />
            <span className="text-sm font-semibold text-primary">
              Solo 3 clínicas dentales por ciudad
            </span>
          </div>
        </FadeIn>

        <FadeIn delay={200}>
          <h2 className="font-mono text-3xl font-extrabold tracking-tight text-white md:text-5xl lg:text-6xl text-balance">
            Listo Para Tener Tu Clínica Dental Llena Cada Semana?
          </h2>
        </FadeIn>

        <FadeIn delay={400}>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/75">
            Agenda una sesion de estrategia gratuita de 30 minutos. Analizaremos
            tu clínica, tus tratamientos y tu zona para mostrarte exactamente
            cuántos pacientes nuevos puedes generar en los primeros 30 días.
          </p>
        </FadeIn>

        <FadeIn delay={600}>
          <div className="mt-10">
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-base px-10 py-7 rounded-2xl shadow-2xl shadow-primary/30"
            >
              <a
                href="#agendar"
                className="flex items-center gap-2"
                data-cal-link="manuel-vargas-lganje/neuraldental-meeting"
                data-cal-namespace="neuraldental-meeting"
                data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
              >
                Agenda Tu Consulta Gratis
                <ArrowRight className="h-5 w-5" />
              </a>
            </Button>
          </div>
          <p className="mt-5 text-sm text-white/60">
            Sin compromiso. Sin costo. Solo resultados.
          </p>
        </FadeIn>
      </div>
    </section>
  )
}
