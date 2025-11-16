import { Mail, Phone, MapPin, Github, Linkedin } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Ponte en Contacto</h2>
          <p className="text-lg text-foreground/70">
            ¿Tienes un proyecto en mente? Me encantaría colaborar contigo.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="space-y-6">
            <div className="flex gap-4 items-start">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg h-fit">
                <Mail className="text-blue-600" size={24} />
              </div>
              <div>
                <h3 className="font-bold mb-1">Email</h3>
                <a
                  href="mailto:sergiomoscoso1022@hotmail.com"
                  className="text-blue-600 hover:text-blue-700 transition-colors"
                >
                  sergiomoscoso1022@hotmail.com
                </a>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg h-fit">
                <Phone className="text-blue-600" size={24} />
              </div>
              <div>
                <h3 className="font-bold mb-1">Teléfono</h3>
                <a
                  href="tel:+573118613395"
                  className="text-blue-600 hover:text-blue-700 transition-colors"
                >
                  +57 3118613395
                </a>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg h-fit">
                <MapPin className="text-blue-600" size={24} />
              </div>
              <div>
                <h3 className="font-bold mb-1">Ubicación</h3>
                <p className="text-foreground/70">Facatativá, Colombia</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="font-bold text-lg">Sígueme en Redes</h3>
            <div className="space-y-3">
              <Button
                asChild
                variant="outline"
                className="w-full justify-start gap-3"
              >
                <a href="https://github.com/smoscoso" target="_blank" rel="noopener noreferrer">
                  <Github size={20} />
                  GitHub
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="w-full justify-start gap-3"
              >
                <a
                  href="https://linkedin.com/in/sergio-leonardo-moscoso-ramirez-997b56255"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin size={20} />
                  LinkedIn
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className="p-6 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-lg border border-blue-500/20 text-center">
          <p className="text-foreground/70 mb-4">
            ¿Listo para colaborar? Contáctame directamente:
          </p>
          <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
            <a href="mailto:sergiomoscoso1022@hotmail.com">
              Enviar Email
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
