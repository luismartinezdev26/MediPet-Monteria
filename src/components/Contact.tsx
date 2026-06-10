export default function Contact() {
  return (
    <section id="contact" className="bg-surface py-16 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <div className="space-y-8">
            <div>
              <span className="text-label-sm text-primary mb-4 block">
                Contáctanos
              </span>
              <h2 className="text-display-lg-mobile lg:text-display-lg text-on-surface mb-4">
                Agenda la Cita de tu Mascota Hoy
              </h2>
              <p className="text-body-lg text-on-surface-variant">
                ¿Listo para brindarle a tu mascota la atención que merece?
                Contáctanos para agendar una cita o conocer más sobre
                nuestros servicios.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-container/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-6 h-6 text-primary"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-body-md text-on-surface font-medium">
                    Visítanos
                  </h4>
                  <p className="text-body-md text-on-surface-variant">
                    Carrera 12 #5-30, Barrio Montería
                    <br />
                    Montería, Córdoba, Colombia
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-container/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-6 h-6 text-primary"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-body-md text-on-surface font-medium">
                    Llámanos
                  </h4>
                  <p className="text-body-md text-on-surface-variant">
                    +57 300 123 4567
                    <br />
                    Línea de emergencias 24/7 disponible
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-container/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-6 h-6 text-primary"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-body-md text-on-surface font-medium">
                    Horario
                  </h4>
                  <p className="text-body-md text-on-surface-variant">
                    Lunes a Viernes: 8am - 7pm
                    <br />
                    Sábados y Domingos: 9am - 5pm
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-container/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-6 h-6 text-primary"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-body-md text-on-surface font-medium">
                    Email
                  </h4>
                  <p className="text-body-md text-on-surface-variant">
                    info@medipet.com.co
                    <br />
                    urgentes@medipet.com.co
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-stripe">
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="name"
                    className="text-label-sm text-on-surface-variant block mb-2"
                  >
                    Tu Nombre
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant rounded-lg text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary/30 focus:border-secondary"
                    placeholder="Juan Pérez"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="text-label-sm text-on-surface-variant block mb-2"
                  >
                    Correo Electrónico
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant rounded-lg text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary/30 focus:border-secondary"
                    placeholder="juan@ejemplo.com"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="text-label-sm text-on-surface-variant block mb-2"
                >
                  Teléfono
                </label>
                <input
                  type="tel"
                  id="phone"
                  className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant rounded-lg text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary/30 focus:border-secondary"
                  placeholder="+57 300 123 4567"
                />
              </div>

              <div>
                <label
                  htmlFor="service"
                  className="text-label-sm text-on-surface-variant block mb-2"
                >
                  Servicio
                </label>
                <select
                  id="service"
                  className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant rounded-lg text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary/30 focus:border-secondary"
                >
                  <option value="">Selecciona un servicio</option>
                  <option value="consulta">Consulta General</option>
                  <option value="cirugia">Cirugía</option>
                  <option value="dental">Odontología</option>
                  <option value="urgencia">Urgencia</option>
                  <option value="vacunacion">Vacunación</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="text-label-sm text-on-surface-variant block mb-2"
                >
                  Mensaje
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant rounded-lg text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary/30 focus:border-secondary resize-none"
                  placeholder="Cuéntanos sobre las necesidades de tu mascota..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-primary text-on-primary font-display font-medium rounded-lg hover:bg-primary-container transition-colors"
              >
                Agendar Cita
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
