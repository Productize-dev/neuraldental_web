"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-xl border-b border-border">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <a href="#" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 border border-primary/20 p-1.5">
            <div className="relative h-full w-full">
              <Image
                src="/logoNeuralDental.png"
                alt="Neural Dental Logo"
                fill
                className="object-contain rounded-full"
              />
            </div>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-mono text-[17px] font-bold tracking-tight text-foreground">
              Neural Dental
            </span>
            <span className="text-[9px] text-primary tracking-[0.2em] uppercase font-semibold">
              Para Dentistas
            </span>
          </div>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {[
            { href: "#problema", label: "El Problema" },
            { href: "#solucion", label: "La Solución" },
            { href: "#como-funciona", label: "Como Funciona" },
            { href: "#comparacion", label: "Por Que Nosotros" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground font-medium"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <Button
            asChild
            className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold rounded-xl"
          >
            <a 
              href="#agendar"
              data-cal-link="manuel-vargas-lganje/neuraldental-meeting"
              data-cal-namespace="neuraldental-meeting"
              data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
            >
              Agendar Llamada
            </a>
          </Button>
        </div>

        <button
          className="md:hidden text-foreground"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Cerrar menu" : "Abrir menu"}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-border bg-background md:hidden">
          <div className="flex flex-col gap-4 px-6 py-6">
            {[
              { href: "#problema", label: "El Problema" },
              { href: "#solucion", label: "La Solución" },
              { href: "#como-funciona", label: "Como Funciona" },
              { href: "#comparacion", label: "Por Que Nosotros" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground font-medium"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <Button
              asChild
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold w-full rounded-xl"
            >
              <a 
              href="#agendar"
              data-cal-link="manuel-vargas-lganje/neuraldental-meeting"
              data-cal-namespace="neuraldental-meeting"
              data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
            >
              Agendar Llamada
            </a>
            </Button>
          </div>
        </div>
      )}
    </nav>
  )
}
