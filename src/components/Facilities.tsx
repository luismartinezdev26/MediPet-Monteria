const facilities = [
  {
    title: "Sala de Recuperación",
    description: "Espacios tranquilos y cómodos para la recuperación post-tratamiento.",
    image: "/images/recovery-ward.png",
  },
  {
    title: "Quirófano Moderno",
    description: "Equipamiento de última generación para procedimientos precisos.",
    image: "/images/surgical-equipment.png",
  },
  {
    title: "Diagnóstico por Imagen",
    description: "Tecnología avanzada para un diagnóstico preciso.",
    image: "/images/clinic-interior.png",
  },
];

export default function Facilities() {
  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-16">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-label-sm text-primary mb-4 block">
            Nuestras Instalaciones
          </span>
          <h2 className="text-display-lg-mobile lg:text-display-lg text-on-surface mb-4">
            Ambiente Veterinario de Clase Mundial
          </h2>
          <p className="text-body-lg text-on-surface-variant">
            Nuestras instalaciones están diseñadas para brindar el más alto
            estándar de atención en un ambiente cómodo y libre de estrés
            para tus mascotas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {facilities.map((facility) => (
            <div
              key={facility.title}
              className="group relative rounded-2xl overflow-hidden h-80"
            >
              <img
                src={facility.image}
                alt={facility.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-headline-md text-white mb-2">
                  {facility.title}
                </h3>
                <p className="text-body-md text-white/80">
                  {facility.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
