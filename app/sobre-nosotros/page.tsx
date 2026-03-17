import type { Metadata } from "next"
import Image from "next/image"
import {
  Handshake,
  ShieldCheck,
  GraduationCap,
  Target,
  Eye,
  Heart,
  MapPin,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CONTACT } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Sobre Nosotros | Estudio Contable Morales & Asociados",
  description:
    "Conozca al Estudio Contable Morales & Asociados, fundado por Alexandro Morales en 1993. Mas de 32 años brindando soluciones inteligentes a Pymes desde Ramos Mejia.",
}

const pillars = [
  {
    icon: Target,
    title: "Mision",
    description:
      "Somos un estudio contable impositivo-contable-laboral orientado a empresas unipersonales, SRL, SA, SAS, asociaciones sin fines de lucro, fideicomisos y constructoras. Brindamos soluciones contables, impositivas, administrativas y laborales.",
  },
  {
    icon: Eye,
    title: "Vision",
    description:
      "Ser un estudio contable reconocido por su responsabilidad en el manejo empresario y en la entrega permanente a los emprendedores que han confiado en nuestro trabajo. Siempre buscando entregar un valor agregado mas alla de nuestro compromiso profesional.",
  },
  {
    icon: Heart,
    title: "Valores",
    description:
      "Apostamos al trabajo en equipo y a la capacitacion permanente. Atencion personalizada con concepto de trabajo 360, cubriendo todas las areas de la empresa. Vamos mas alla de las funciones historicas de un contador publico.",
  },
]

const coverageAreas = [
  "Ramos Mejia",
  "Haedo",
  "Moron",
  "Caseros",
  "San Martin",
  "San Justo",
  "Ituzaingo",
  "Padua",
  "Merlo",
  "Moreno",
  "Quilmes",
  "Bernal",
  "Lomas de Zamora",
  "La Plata",
  "Capital Federal",
]

export default function SobreNosotrosPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-ice py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Sobre Nosotros
          </p>
          <h1 className="mt-2 text-4xl font-bold text-foreground sm:text-5xl">
            Nuestro Estudio
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Fundado en 1993, con mas de 32 años brindando soluciones
            inteligentes a Pymes y emprendimientos en CABA y el Gran Buenos
            Aires.
          </p>
        </div>
      </section>

      {/* History + founder info */}
      <section className="bg-cool-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div className="space-y-5">
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
              Nuestra Historia
            </h2>
            <div className="flex items-center gap-4 rounded-xl border border-border/50 bg-card px-5 py-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <span className="font-heading text-lg font-bold">AM</span>
              </div>
              <div>
                <p className="font-heading font-semibold text-foreground">
                  {CONTACT.name}
                </p>
                <p className="text-sm text-primary">{CONTACT.title}</p>
                <p className="text-xs text-muted-foreground">
                  {CONTACT.university}
                </p>
              </div>
            </div>
            <p className="leading-relaxed text-muted-foreground">
              En 1993, Alexandro fundo el Estudio Contable Morales &amp;
              Asociados dedicado a proveer soluciones integrales a Pymes y
              nuevos emprendimientos. Hoy somos referentes en zona oeste,
              reconocidos no solo por conocimientos y experiencia, sino por
              utilizar lo ultimo en herramientas informaticas para brindar un
              servicio de excelencia.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Desde Ramos Mejia llevamos nuestros servicios a Capital Federal,
              Haedo, Moron, Caseros, San Martin, Quilmes, Lomas de Zamora, La
              Plata y toda la provincia de Buenos Aires. Atendemos online via
              WhatsApp o Meet, y en oficinas con cita programada.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="/images/office-workspace.jpg"
              alt="Oficina del Estudio Contable Morales & Asociados"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="bg-ice py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
              Mision, Vision y Valores
            </h2>
            <p className="mt-3 text-lg text-muted-foreground">
              Los pilares que guian cada decision y cada gestion.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {pillars.map((pillar) => {
              const Icon = pillar.icon
              return (
                <div key={pillar.title} className="text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-cool">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">
                    {pillar.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Coverage area */}
      <section className="bg-cool-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
              Cobertura
            </h2>
            <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
              Desde Ramos Mejia llevamos nuestros servicios a toda la region.
              Atendemos presencial y online.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {coverageAreas.map((area) => (
              <span
                key={area}
                className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Office */}
      <section className="bg-ice py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
              Nuestra Oficina
            </h2>
            <p className="mt-3 text-lg text-muted-foreground">
              {CONTACT.hours}. {CONTACT.appointmentNote}
            </p>
          </div>
          <div className="mx-auto max-w-md">
            {CONTACT.offices.map((office) => (
              <Card key={office.name} className="border-border/50">
                <CardContent className="flex items-start gap-4 p-6">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-cool">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      {office.name}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {office.address}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary-foreground sm:text-4xl">
            Su consulta es sin cargo
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80">
            Envienos un WhatsApp y lo conectamos con un asesor impositivo.
          </p>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="mt-8 border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
          >
            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Escribanos por WhatsApp
            </a>
          </Button>
        </div>
      </section>
    </>
  )
}
