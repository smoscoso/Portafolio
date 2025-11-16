export default function Footer() {
  return (
    <footer className="border-t border-border bg-card/50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4">Sergio Leonardo Moscoso Ramirez</h3>
            <p className="text-foreground/60 text-sm">
              Ingeniero en Sistemas y Computación especializado en desarrollo Full Stack e Inteligencia Artificial.
            </p>
          </div>

          <div>
            <h3 className="font-bold mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className="text-foreground/60 hover:text-foreground transition-colors">
                  Perfil
                </a>
              </li>
              <li>
                <a href="#projects" className="text-foreground/60 hover:text-foreground transition-colors">
                  Proyectos
                </a>
              </li>
              <li>
                <a href="#skills" className="text-foreground/60 hover:text-foreground transition-colors">
                  Habilidades
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4">Proyecto de Grado</h3>
            <p className="text-foreground/60 text-sm">
              Aplicación web con IA para identificar y mejorar dificultades lectoras en niños con dislexia.
            </p>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center text-sm text-foreground/60">
          <p>
            © 2025 Sergio Leonardo Moscoso Ramirez. Todos los derechos reservados.
          </p>
          <p className="mt-2">
            Diseñado y desarrollado por {' '}
            <a href="#" className="text-blue-600 hover:text-blue-700 transition-colors">
              Sergio Moscoso
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
