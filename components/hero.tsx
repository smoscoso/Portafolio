import { Button } from '@/components/ui/button'
import { Github, Linkedin, Mail } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-50/50 via-background to-cyan-50/50 dark:from-blue-950/20 dark:via-background dark:to-cyan-950/20" />

      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <p className="text-blue-600 font-semibold text-lg">Bienvenido a mi portafolio</p>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-balance">
            Sergio Leonardo Moscoso Ramirez
          </h1>
          <p className="text-xl sm:text-2xl text-foreground/70 text-balance">
            Ingeniero en Sistemas y Computación | Desarrollador Full Stack | IA & Machine Learning
          </p>
        </div>

        <p className="text-lg text-foreground/60 max-w-2xl mx-auto text-balance leading-relaxed">
          Especializado en desarrollo Back-End, inteligencia artificial y sistemas escalables. Apasionado por crear soluciones innovadoras con enfoque social y sostenible.
        </p>

        <div className="flex gap-4 justify-center flex-wrap">
          <Button
            asChild
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            <a href="#projects">Ver Proyectos</a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="#contact">Contactar</a>
          </Button>
        </div>

        <div className="flex gap-6 justify-center pt-8">
          <a
            href="https://github.com/smoscoso"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-foreground/10 hover:bg-foreground/20 transition-colors"
            aria-label="GitHub"
          >
            <Github size={24} />
          </a>
          <a
            href="https://linkedin.com/in/sergio-leonardo-moscoso-ramirez-997b56255"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-foreground/10 hover:bg-foreground/20 transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={24} />
          </a>
          <a
            href="mailto:sergiomoscoso1022@hotmail.com"
            className="p-3 rounded-full bg-foreground/10 hover:bg-foreground/20 transition-colors"
            aria-label="Email"
          >
            <Mail size={24} />
          </a>
        </div>
      </div>
    </section>
  )
}
