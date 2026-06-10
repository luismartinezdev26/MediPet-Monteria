const testimonials = [
  {
    name: "Carolina Gómez",
    pet: "Max (Golden Retriever)",
    rating: 5,
    text: "MediPet Montería ha sido increíble para Max. El equipo es muy compasivo y profesional. Le salvaron la vida durante una emergencia y no tenemos palabras para agradecerles.",
  },
  {
    name: "Andrés Felipe Herrera",
    pet: "Luna (Gato Siamés)",
    rating: 5,
    text: "El cuidado dental que recibió Luna fue excepcional. El personal explicó todo con claridad y nos siguieron para asegurar que se estuviera recuperando bien.",
  },
  {
    name: "Valentina Ospina",
    pet: "Oliver y Bella",
    rating: 5,
    text: "Llevamos años trayendo nuestras mascotas aquí. Las instalaciones siempre están limpias, el personal es amable y la atención siempre es de primera.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-16">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-label-sm text-primary mb-4 block">
            Testimonios
          </span>
          <h2 className="text-display-lg-mobile lg:text-display-lg text-on-surface mb-4">
            Lo Que Dicen Nuestros Clientes
          </h2>
          <p className="text-body-lg text-on-surface-variant">
            Escucha a los dueños de mascotas que confían en MediPet Montería para el
            bienestar de sus compañeros.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="bg-white rounded-xl p-8 shadow-stripe"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    viewBox="0 0 24 24"
                    className="w-5 h-5 text-amber-400"
                    fill="currentColor"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <p className="text-body-lg text-on-surface-variant mb-6">
                &ldquo;{testimonial.text}&rdquo;
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary-container/10 rounded-full flex items-center justify-center">
                  <span className="text-primary font-display font-semibold">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-body-md text-on-surface font-medium">
                    {testimonial.name}
                  </p>
                  <p className="text-label-sm text-on-surface-variant">
                    {testimonial.pet}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
