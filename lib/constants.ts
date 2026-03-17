export const SITE_NAME = "Estudio Contable Morales & Asociados"

export const CONTACT = {
  name: "Alexandro Morales",
  title: "Contador Publico",
  university: "Universidad de Buenos Aires (UBA)",
  email: "info@moralesyasociados.com.ar",
  phone: "11-4492-2027",
  whatsappUrl:
    "https://wa.me/541144922027?text=Me%20contacto%20de%20su%20sitio%20web",
  instagram: "estudiomya",
  instagramUrl: "https://www.instagram.com/estudiomya/",
  facebookUrl: "https://www.facebook.com/estudiomya/",
  linkedinUrl: "https://www.linkedin.com/company/31407405/",
  twitterUrl: "https://twitter.com/estudiomya",
  offices: [
    {
      name: "Ramos Mejia, Buenos Aires",
      address: "Av. de Mayo 1201, 1er Piso - Ramos Mejia, Buenos Aires",
    },
  ],
  hours: "Lunes a viernes de 9 a 17 hs",
  appointmentNote: "Atencion online via WhatsApp o Meet. Oficinas con cita programada.",
}

export const NAV_LINKS = [
  { label: "Inicio", href: "/" },
  { label: "Servicios", href: "/servicios" },
  { label: "Sobre Nosotros", href: "/sobre-nosotros" },
  { label: "Contacto", href: "/contacto" },
]

export const SERVICES = [
  {
    slug: "impuestos",
    title: "Impuestos y Planificacion Fiscal",
    icon: "Receipt" as const,
    shortDescription:
      "Especialistas en impuestos nacionales y provinciales. Chequeo mes a mes de su nivel impositivo para evitar sorpresas al cierre.",
    longDescription:
      "Como estudio contable abocado al asesoramiento en impuestos de Pymes, brindamos un tratamiento personalizado a cada empresa. Gestionamos la interaccion con ARCA (ex AFIP), ARBA, AGIP y municipios del Gran Buenos Aires con un tablero de control para cada cliente.",
    bullets: [
      "Chequeo mes a mes de su nivel de impuesto a las ganancias, anualizando ingresos y egresos",
      "Liquidacion de IVA, Ingresos Brutos, Convenio Multilateral, Ganancias y Participaciones Societarias",
      "Monotributo: altas, recategorizaciones y seguimiento permanente",
      "Bienes Personales y responsable sustituto",
      "Nuevo Libro de IVA Digital y registracion de operaciones",
      "Generacion de VEP, boletas de pago y planes de facilidades",
      "Atencion a los abogados del fisco para destrabar embargos e inhibiciones",
      "Asesoramiento y asistencia en inspecciones fiscales",
      "Realizamos pagos y tramites por usted",
      "Novedades permanentes via WhatsApp a nuestros clientes",
    ],
  },
  {
    slug: "sueldos",
    title: "Sueldos y Jornales",
    icon: "Users" as const,
    shortDescription:
      "Manejo integral de recursos humanos. Liquidacion mensual y quincenal con foco en eficiencia del gasto laboral.",
    longDescription:
      "Lo principal para nosotros es conocer a fondo las necesidades de la empresa en relacion con su personal y las circunstancias economicas del contexto. Trabajamos juntos para lograr mayor eficiencia del gasto mensual. Manejamos mas de 50 convenios colectivos.",
    bullets: [
      "Liquidacion mensual y quincenal de sueldos y jornales",
      "Confeccion de cargas sociales (F 931) y Libro de Sueldos Digital",
      "Revision de liquidaciones anteriores y auditorias laborales",
      "Servicio de pagos bancarios sindicales y boletas de federaciones",
      "Busqueda de la ART mas conveniente para bajar costos",
      "Especialistas en empresas constructoras: IERIC y fondo de cese laboral",
      "Simulacion de liquidaciones finales y analisis de costos para presupuestos",
      "Gestiones ante el Ministerio de Trabajo: fiscalizaciones y rubrica de hojas moviles",
      "Contratos laborales vigentes adaptables a su empresa",
      "Altas, bajas y certificados de servicios",
    ],
  },
  {
    slug: "sociedades",
    title: "Sociedades y Balances",
    icon: "BookOpen" as const,
    shortDescription:
      "Constitucion de sociedades, balances y estados contables. Honorarios especiales para SRL al inicio de actividad.",
    longDescription:
      "Asesoramiento integral en temas societarios: constitucion, rubrica de libros, asambleas, actas y tramites ante IGJ. Preparamos estados contables, balances anuales y certificaciones con seguimiento de libros contables rubricados.",
    bullets: [
      "Constitucion de SRL, SAS y SA",
      "Honorarios con descuento para SRL al inicio de su actividad",
      "Balance anual y seguimiento de libros contables rubricados",
      "Preparacion de estados contables y certificaciones",
      "Rubrica de libros societarios y contables",
      "Tramites ante IGJ: asambleas, actas, modificaciones estatutarias",
      "Organizacion contable integral del ente",
      "Auditoria de estados contables",
    ],
  },
  {
    slug: "comercio-exterior",
    title: "Comercio Exterior y E-commerce",
    icon: "Globe" as const,
    shortDescription:
      "Especialistas en Mercado Libre, Convenio Multilateral y operaciones de importacion y exportacion.",
    longDescription:
      "Somos especialistas en la problematica de ventas por Mercado Libre y su implicancia en la liquidacion correcta de Convenio Multilateral. Manejo aduanero junto al despachante de la empresa. Partner de Deal Cargo para comercio exterior.",
    bullets: [
      "Asesoramiento integral para vendedores de Mercado Libre",
      "Liquidacion de Convenio Multilateral para e-commerce",
      "Manejo de retenciones y comisiones de plataformas digitales",
      "Manejo aduanero junto al despachante de la empresa",
      "Partner de Deal Cargo para operaciones de comercio exterior",
      "Operaciones de importacion: regimenes aduaneros y tributarios",
      "Operaciones de exportacion: beneficios fiscales y reintegros",
      "Encuadre impositivo y facturacion electronica para ventas online",
    ],
  },
]

export const STATS = [
  { value: "32+", label: "Años de trayectoria" },
  { value: "50+", label: "Convenios colectivos" },
  { value: "1993", label: "Fundado en" },
  { value: "CABA + GBA", label: "Cobertura" },
]

export const TESTIMONIALS = [
  {
    name: "Acosta Lidia",
    role: "Directora",
    quote:
      "Hemos encontrado en el estudio contable Morales & Asociados la ayuda que necesitabamos con los vencimientos de nuestros impuestos. El area laboral es impecable y siempre atentos a nuestros requerimientos respecto a nuestros empleados.",
  },
  {
    name: "Daniel Ceccarelli",
    role: "Gerente - Servicio de anodizado de aluminio",
    quote:
      "Desde 1998 que trabajamos con el Estudio Contable Morales. Nos dedicamos al servicio de anodizado de aluminio desde hace mas de 60 años y ellos se encargan de todo lo societario. Trabajamos tranquilos, sabemos que siempre contamos con ellos.",
  },
  {
    name: "Arq. Dario Misson",
    role: "Jefe de Operaciones - Indubom",
    quote:
      "Nos decidimos a cambiar de estudio contable y descubrimos muchos temas que se estaban haciendo en forma incorrecta. Con Morales & Asociados logramos bajar nuestros costos laborales y un ordenamiento administrativo y societario.",
  },
  {
    name: "Milton Chieza",
    role: "Gerente de Logistica - Importadora Nueva Hera SRL",
    quote:
      "Desde que iniciamos nuestras operaciones trabajamos con el estudio contable Morales & Asociados y nos han ayudado en todos los detalles de esta dificil operatoria. Tenemos todo al dia y organizado. Nos ayuda mucho el servicio de novedades por WhatsApp.",
  },
]
