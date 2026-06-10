import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-stripe">
              <Image
                src="/images/clinic-interior.png"
                alt="Interior moderno de la clínica veterinaria MediPet Montería"
                width={800}
                height={600}
                className="w-full h-auto object-cover"
                loading="eager"
              />
            </div>
            <div className="absolute -top-6 -right-6 bg-white rounded-xl p-4 shadow-stripe hidden lg:block">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-secondary-container/10 rounded-full flex items-center justify-center">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-6 h-6 text-secondary"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                  </svg>
                </div>
                <div>
                  <p className="text-label-sm text-on-surface">Tecnología</p>
                  <p className="text-body-md text-on-surface-variant">
                    Médica Avanzada
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <span className="text-label-sm text-primary">Sobre MediPet Montería</span>
            <h2 className="text-display-lg-mobile lg:text-display-lg text-on-surface">
              Donde la Precisión Clínica se Encuentra con el Cuidado Compasivo
            </h2>
            <p className="text-body-lg text-on-surface-variant">
              Fundada en 2021 en Montería, Córdoba, MediPet Montería Veterinaria ha
              estado a la vanguardia de la medicina veterinaria, combinando
              tecnología de vanguardia con atención genuinamente compasiva.
              Nuestras instalaciones de última generación están diseñadas para
              brindar el más alto estándar de tratamiento médico mientras
              aseguramos la comodidad tanto de las mascotas como de sus dueños.
            </p>
            <p className="text-body-lg text-on-surface-variant">
              Nuestro equipo de veterinarios y personal especializado aporta
              décadas de experiencia combinada en todas las disciplinas de la
              medicina veterinaria, asegurando que tu mascota reciba la mejor
              atención posible.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-on-primary-container/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-5 h-5 text-primary"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-body-md text-on-surface font-medium">
                    Instalaciones Modernas
                  </h4>
                  <p className="text-body-md text-on-surface-variant">
                    Última Generación
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-on-primary-container/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-5 h-5 text-primary"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-body-md text-on-surface font-medium">
                    Emergencias 24/7
                  </h4>
                  <p className="text-body-md text-on-surface-variant">
                    Siempre Disponible
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-on-primary-container/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-5 h-5 text-primary"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-body-md text-on-surface font-medium">
                    Compromiso Total
                  </h4>
                  <p className="text-body-md text-on-surface-variant">
                    Enfoque en Mascotas
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
