export default function Stats() {
  return (
    <section className="bg-primary py-16 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-display-lg-mobile lg:text-display-lg text-on-primary mb-2">
              5+
            </p>
            <p className="text-label-sm text-on-primary/70">Años de Experiencia</p>
          </div>
          <div>
            <p className="text-display-lg-mobile lg:text-display-lg text-on-primary mb-2">
              10k+
            </p>
            <p className="text-label-sm text-on-primary/70">Mascotas Atendidas</p>
          </div>
          <div>
            <p className="text-display-lg-mobile lg:text-display-lg text-on-primary mb-2">
              24/7
            </p>
            <p className="text-label-sm text-on-primary/70">Emergencias</p>
          </div>
          <div>
            <p className="text-display-lg-mobile lg:text-display-lg text-on-primary mb-2">
              98%
            </p>
            <p className="text-label-sm text-on-primary/70">Clientes Satisfechos</p>
          </div>
        </div>
      </div>
    </section>
  );
}
