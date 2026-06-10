import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative pt-20 lg:pt-24 bg-background overflow-hidden">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-16 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-container/10 rounded-full">
              <span className="w-2 h-2 bg-inverse-primary rounded-full animate-pulse" />
              <span className="text-label-sm text-primary">
                Urgencias 24/7 Disponibles
              </span>
            </div>

            <h1 className="text-display-lg-mobile lg:text-display-lg text-on-surface">
              Cuidado Compasivo para tus{" "}
              <span className="text-primary">Mascotas Queridas</span>
            </h1>

            <p className="text-body-lg text-on-surface-variant max-w-lg">
              Nuestro equipo de veterinarios experimentados brinda atención
              médica de clase mundial con tecnología de vanguardia y
              compasión genuina. Porque tus mascotas merecen solo lo mejor.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-primary text-on-primary font-display font-medium rounded-lg hover:bg-primary-container transition-all hover:shadow-stripe-hover"
              >
                Agendar una Cita
              </Link>
              <Link
                href="#services"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-on-surface border border-outline-variant font-display font-medium rounded-lg hover:bg-surface-container-low transition-all"
              >
                Nuestros Servicios
              </Link>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div>
                <p className="text-headline-md text-on-surface">5+</p>
                <p className="text-label-sm text-on-surface-variant">
                  Años de Experiencia
                </p>
              </div>
              <div className="w-px h-12 bg-outline-variant" />
              <div>
                <p className="text-headline-md text-on-surface">10k+</p>
                <p className="text-label-sm text-on-surface-variant">
                  Mascotas Felices
                </p>
              </div>
              <div className="w-px h-12 bg-outline-variant" />
              <div>
                <p className="text-headline-md text-on-surface">24/7</p>
                <p className="text-label-sm text-on-surface-variant">
                  Emergencias
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-stripe">
              <Image
                src="/images/hero-pets.png"
                alt="Golden retriever y gato siames felices"
                width={800}
                height={600}
                className="w-full h-auto object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
