import Link from "next/link";

const footerLinks = {
  servicios: [
    { label: "Consulta General", href: "#services" },
    { label: "Cirugía", href: "#services" },
    { label: "Odontología", href: "#services" },
    { label: "Urgencias", href: "#services" },
    { label: "Vacunación", href: "#services" },
  ],
  empresa: [
    { label: "Nosotros", href: "#about" },
    { label: "Testimonios", href: "#testimonials" },
    { label: "Empleo", href: "#" },
    { label: "Blog", href: "#" },
  ],
  soporte: [
    { label: "Contacto", href: "#contact" },
    { label: "Preguntas Frecuentes", href: "#" },
    { label: "Recursos para Mascotas", href: "#" },
    { label: "Pólizas Veterinarias", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-inverse-surface text-inverse-on-surface">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-16 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-inverse-primary rounded-lg flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5 text-inverse-surface"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path d="M12 21C12 21 3 13.5 3 8.5C3 5.42 5.42 3 8.5 3C10.24 3 11.91 3.81 12 5C12.09 3.81 13.76 3 15.5 3C18.58 3 21 5.42 21 8.5C21 13.5 12 21 12 21Z" />
                </svg>
              </div>
              <span className="font-display font-semibold text-xl">MediPet Montería</span>
            </Link>
            <p className="text-body-md text-inverse-on-surface/70 mb-6">
              Atención veterinaria de excelencia con precisión clínica y
              trato compasivo para tus mascotas queridas.
            </p>
            <div className="flex gap-4">
              {[
                { name: "facebook", icon: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" },
                { name: "instagram", icon: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01" },
                { name: "whatsapp", icon: "M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" },
              ].map((social) => (
                <a
                  key={social.name}
                  href={`#${social.name}`}
                  className="w-10 h-10 rounded-lg bg-inverse-on-surface/10 flex items-center justify-center hover:bg-inverse-on-surface/20 transition-colors"
                >
                  <span className="sr-only">{social.name}</span>
                  <svg
                    viewBox="0 0 24 24"
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={social.icon} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-label-sm text-inverse-on-surface/50 mb-4">
              Servicios
            </h3>
            <ul className="space-y-3">
              {footerLinks.servicios.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-body-md text-inverse-on-surface/70 hover:text-inverse-on-surface transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-label-sm text-inverse-on-surface/50 mb-4">
              Empresa
            </h3>
            <ul className="space-y-3">
              {footerLinks.empresa.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-body-md text-inverse-on-surface/70 hover:text-inverse-on-surface transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-label-sm text-inverse-on-surface/50 mb-4">
              Soporte
            </h3>
            <ul className="space-y-3">
              {footerLinks.soporte.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-body-md text-inverse-on-surface/70 hover:text-inverse-on-surface transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-inverse-on-surface/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-body-md text-inverse-on-surface/50">
              &copy; {new Date().getFullYear()} MediPet Montería Veterinaria. Todos los
              derechos reservados.
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-body-md text-inverse-on-surface/50 hover:text-inverse-on-surface transition-colors"
              >
                Política de Privacidad
              </a>
              <a
                href="#"
                className="text-body-md text-inverse-on-surface/50 hover:text-inverse-on-surface transition-colors"
              >
                Términos de Servicio
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
