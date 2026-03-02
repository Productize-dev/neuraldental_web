import Image from "next/image"

export function Footer() {
  return (
    <footer className="border-t border-border bg-background px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 md:flex-row md:justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 border border-primary/20 p-1.5">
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
            <span className="font-mono text-base font-bold text-foreground">NeuralDental</span>
            <span className="text-[9px] text-primary tracking-[0.2em] uppercase font-semibold">Para Dentistas</span>
          </div>
        </div>

        <div className="flex items-center gap-6">
          {[
            { href: "#problema", label: "El Problema" },
            { href: "#solucion", label: "Solución" },
            { href: "#como-funciona", label: "Proceso" },
            { href: "#agendar", label: "Agendar" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <p className="text-xs text-muted-foreground">
          {new Date().getFullYear()} NeuralDental. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}
