import Link from "next/link";

export default function CTA() {
  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-16">
        <div className="relative bg-inverse-surface rounded-2xl overflow-hidden">
          <div className="relative px-8 py-16 lg:px-16 lg:py-20 text-center">
            <h2 className="text-display-lg-mobile lg:text-display-lg text-inverse-on-surface mb-4">
              Tu Mascota Merece el Mejor Cuidado
            </h2>
            <p className="text-body-lg text-inverse-on-surface/70 max-w-2xl mx-auto mb-8">
              Únete a miles de dueños de mascotas que confían en MediPet Montería para
              el bienestar y la salud de sus compañeros. Agenda tu primera
              visita hoy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-inverse-primary text-inverse-surface font-display font-medium rounded-lg hover:opacity-90 transition-opacity"
              >
                Agendar Cita
              </Link>
              <a
                href="tel:+573001234567"
                className="inline-flex items-center justify-center px-8 py-4 bg-inverse-on-surface/10 text-inverse-on-surface font-display font-medium rounded-lg hover:bg-inverse-on-surface/20 transition-colors"
              >
                Llamar +57 300 123 4567
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
