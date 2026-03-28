"use client"

import { Sparkles, Megaphone, MessageSquare, Phone, CalendarCheck, DollarSign } from "lucide-react"
import { FadeIn } from "@/components/fade-in"
import { ToothSVG, MolarSVG, ToothbrushSVG, ShineSVG, CrosshairSVG, PlusSVG } from "@/components/tooth-pattern"

const steps = [
  {
    number: "01",
    icon: Sparkles,
    title: "Creativos para Tu Especialidad Dental",
    description:
      "Generamos anuncios UGC con IA específicos para tus tratamientos: implantes, ortodoncia invisible, blanqueamiento en 1 hora. Creativos pensados para pacientes en tu ciudad.",
  },
  {
    number: "02",
    icon: Megaphone,
    title: "Campanas en Meta Ads para Tu Zona",
    description:
      "Lanzamos campanas geolocalizadas en Facebook e Instagram. Tus anuncios llegan a personas a 5-10km de tu consultorio que buscan tratamiento dental ahora mismo.",
  },
  {
    number: "03",
    icon: MessageSquare,
    title: "Lead Interesado Entra al Sistema",
    description:
      "El paciente potencial deja sus datos. En ese mismo segundo, NeuralDental lo captura y activa el protocolo de contacto automático. Ningún lead se pierde.",
  },
  {
    number: "04",
    icon: Phone,
    title: "IA Llama y Agenda en Segundos",
    description:
      "Nuestro bot llama al paciente antes de que cierre el anuncio. Responde preguntas sobre precios, tiempos de tratamiento y disponibilidad. Agenda la primera consulta.",
  },
  {
    number: "05",
    icon: CalendarCheck,
    title: "Cita Confirmada, No-Show Eliminado",
    description:
      "La cita aparece en tu agenda con nombre, tratamiento de interes y datos del paciente. El sistema envia recordatorios por mensaje para reducir inasistencias.",
  },
  {
    number: "06",
    icon: DollarSign,
    title: "El Paciente Esta en Tu Sillon Dental",
    description:
      "Llega informado, con expectativas claras y listo para iniciar su tratamiento. La IA va registrando lo que cuenta sobre su problema y los datos que va dejando —nombre, motivo de consulta, edad del niño si es ortodoncia infantil u otros detalles de la charla— para que llegues al sillón con contexto. Tú cierras la venta del plan dental mientras el sistema ya trae al siguiente.",
  },
]

export function FunnelSection() {
  return (
    <section id="como-funciona" className="relative overflow-hidden bg-background px-6 py-24 md:py-32">
      {/* Rich dental background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <ToothSVG className="absolute right-0 top-1/2 translate-x-2/3 -translate-y-1/2 rotate-[6deg] text-primary opacity-[0.05]" size={420} />
        <ToothbrushSVG className="absolute left-0 bottom-16 -translate-x-1/3 rotate-[-8deg] text-primary opacity-[0.06]" size={160} />
        <MolarSVG className="absolute top-8 left-1/4 rotate-[-12deg] text-foreground opacity-[0.04]" size={80} />
        <CrosshairSVG className="absolute top-16 left-16 text-primary opacity-[0.08]" size={28} />
        <ShineSVG className="absolute top-24 right-24 text-primary opacity-[0.10]" size={24} />
        <PlusSVG className="absolute bottom-24 right-20 text-primary opacity-[0.09]" size={18} />
      </div>

      <div className="absolute inset-x-0 top-0 h-px bg-border" />

      <div className="mx-auto max-w-5xl">
        <FadeIn>
          <div className="mb-16 text-center">
            <span className="inline-block rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary">
              Como funciona
            </span>
            <h2 className="mt-6 font-mono text-3xl font-extrabold tracking-tight text-foreground md:text-5xl text-balance">
              De Desconocido a Paciente en Tu Sillon. Automatizado.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-muted-foreground">
              Seis pasos que convierten personas en tu ciudad en pacientes reales. Todo sucede sin que tu equipo mueva un dedo.
            </p>
          </div>
        </FadeIn>

        <div className="relative flex flex-col gap-0">
          {steps.map((step, index) => (
            <FadeIn key={step.number} delay={index * 80}>
              <div className="group relative flex gap-6">
                {/* Step number + connector line */}
                <div className="flex flex-col items-center">
                  <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-border bg-background font-mono text-sm font-extrabold text-primary transition-all group-hover:border-primary group-hover:bg-primary/5">
                    {step.number}
                  </div>
                  {index < steps.length - 1 && (
                    <div className="my-1 min-h-6 w-px flex-1 bg-border" />
                  )}
                </div>

                {/* Step card */}
                <div className="flex-1 pb-6">
                  <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-6 transition-all group-hover:border-primary/20 group-hover:shadow-sm md:p-7">
                    <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/5 sm:flex">
                      <step.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-mono text-base font-bold text-foreground md:text-lg">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground md:text-base">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
