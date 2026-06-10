const services = [
  {
    title: "Consulta General",
    description:
      "Exámenes de salud integrales para mantener a tu mascota sana y detectar problemas a tiempo.",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2}>
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
  },
  {
    title: "Cirugía",
    description:
      "Instalaciones quirúrgicas de última generación con cirujanos experimentados y monitoreo avanzado.",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2}>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
  },
  {
    title: "Odontología",
    description:
      "Limpieza dental profesional, extracciones y mantenimiento de la salud oral.",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2}>
        <path d="M12 2C8 2 6 4 6 6c0 2 1 3 2 5 1 2 1 4 1 6 0 2 1 3 3 3s3-1 3-3c0-2 0-4 1-6 1-2 2-3 2-5 0-2-2-4-6-4z" />
      </svg>
    ),
  },
  {
    title: "Urgencias 24/7",
    description:
      "Servicios de emergencia las 24 horas con respuesta rápida y capacidades de cuidado crítico.",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2}>
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
  {
    title: "Vacunación",
    description:
      "Programas de vacunación completos adaptados al estilo de vida y necesidades de tu mascota.",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2}>
        <path d="M7 21h10" />
        <rect x="10" y="9" width="4" height="12" rx="2" />
        <path d="M12 3v6" />
        <path d="M8 5h8" />
      </svg>
    ),
  },
  {
    title: "Diagnóstico",
    description:
      "Servicios de laboratorio e imagenología avanzados para un diagnóstico preciso.",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2}>
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-surface py-16 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-16">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-label-sm text-primary mb-4 block">
            Lo Que Ofrecemos
          </span>
          <h2 className="text-display-lg-mobile lg:text-display-lg text-on-surface mb-4">
            Servicios Veterinarios Integrales
          </h2>
          <p className="text-body-lg text-on-surface-variant">
            Desde chequeos de rutina hasta cirugías complejas, brindamos una
            gama completa de servicios veterinarios con los más altos
            estándares de calidad.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="group bg-white rounded-xl p-8 shadow-stripe hover:shadow-stripe-hover transition-all hover:-translate-y-1"
            >
              <div className="w-12 h-12 bg-primary-container/10 rounded-lg flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-on-primary transition-colors">
                {service.icon}
              </div>
              <h3 className="text-headline-md text-on-surface mb-3">
                {service.title}
              </h3>
              <p className="text-body-md text-on-surface-variant">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
