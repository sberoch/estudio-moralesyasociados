import Image from "next/image"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CONTACT } from "@/lib/constants"

export function HeroSection() {
  return (
    <section className="bg-ice">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
        {/* Text content */}
        <div className="space-y-6">
          <Badge
            variant="secondary"
            className="border-primary/20 bg-primary/10 text-primary"
          >
            Estudio Contable - Ramos Mejia, Buenos Aires
          </Badge>
          <h1 className="text-4xl leading-tight font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Soluciones inteligentes para Pymes
          </h1>
          <p className="max-w-lg text-lg leading-relaxed text-muted-foreground">
            Mas de 32 años asesorando emprendedores y empresas en impuestos,
            sueldos, sociedades y comercio exterior. Desde Ramos Mejia
            atendemos CABA y todo el Gran Buenos Aires.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <a
                href={CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Consulta sin cargo
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/servicios">Conoce nuestros servicios</Link>
            </Button>
          </div>
        </div>

        {/* Image */}
        <div className="relative">
          <div className="relative overflow-hidden rounded-2xl lg:aspect-video">
            <Image
              src="/images/accounting-desk.jpg"
              alt="Estudio Contable Morales & Asociados"
              className="aspect-video object-cover"
              width={1920}
              height={1080}
              priority
            />
          </div>
          <div className="absolute -bottom-4 -left-4 -z-10 h-full w-full rounded-2xl bg-primary/10" />
        </div>
      </div>
    </section>
  )
}
