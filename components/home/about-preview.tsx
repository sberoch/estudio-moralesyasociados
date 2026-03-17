import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { CONTACT } from "@/lib/constants"

export function AboutPreview() {
  return (
    <section className="bg-ice py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Image with stats overlay */}
        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="/images/office-workspace.jpg"
              alt="Oficina del Estudio Contable Morales & Asociados"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-primary/80 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="flex gap-8">
                <div>
                  <p className="font-heading text-3xl font-bold text-primary-foreground">
                    32+
                  </p>
                  <p className="text-xs text-primary-foreground/70">
                    Años de trayectoria
                  </p>
                </div>
                <div className="h-12 w-px bg-primary-foreground/20" />
                <div>
                  <p className="font-heading text-3xl font-bold text-primary-foreground">
                    1993
                  </p>
                  <p className="text-xs text-primary-foreground/70">
                    Año de fundacion
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Text */}
        <div className="space-y-5">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Sobre Nosotros
          </p>
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
            Primero el Cliente
          </h2>
          <p className="text-sm font-medium text-muted-foreground">
            Fundado por {CONTACT.name} — {CONTACT.title},{" "}
            {CONTACT.university}
          </p>
          <p className="leading-relaxed text-muted-foreground">
            Somos un estudio contable dedicado a hacer mas facil la vida de
            quienes tienen una empresa o quieren comenzar un emprendimiento. Lo
            asesoramos en impuestos, sueldos, balances, retenciones, sociedades
            y todo lo relacionado con el dia a dia de su empresa.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            Referentes en zona oeste, atendemos clientes en CABA, Haedo, Moron,
            San Martin, Quilmes, Lomas de Zamora, La Plata y toda la provincia
            de Buenos Aires. Concepto de trabajo 360, cubriendo todas las areas
            de la empresa.
          </p>
          <Button asChild variant="outline">
            <Link href="/sobre-nosotros">
              Mas sobre nosotros
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
