import { BookOpen, Award } from 'lucide-react'

export default function Education() {
  const education = [
    {
      degree: 'Ingeniería en Sistemas y Computación',
      institution: 'Universidad de Cundinamarca',
      period: '2021 – 2026 (En curso)',
      location: 'Facatativá, Colombia',
      details: 'Noveno Semestre | Promedio: 4.0 | Graduación esperada: Marzo 2026',
      description: 'Proyecto de grado: Desarrollo de aplicación web impulsada por IA para identificar y mejorar dificultades lectoras en niños con dislexia.',
      icon: BookOpen,
    },
    {
      degree: 'Tecnólogo en Mantenimiento de Equipos de Cómputo Diseño e Instalación de Cableado Estructurado',
      institution: 'SENA',
      period: '2018 – 2020',
      location: 'Villeta, Colombia',
      details: 'Promedio: 4.2 | Graduación: Septiembre 2020',
      description: 'Especialización en diseño e instalación de cableado estructurado',
      icon: Award,
    },
    {
      degree: 'Técnico en Asistencia Administrativa',
      institution: 'SENA',
      period: '2016 – 2017',
      location: 'Villeta, Colombia',
      details: 'Promedio: 3.9 | Graduación: Diciembre 2017',
      description: 'Formación en administración y gestión empresarial',
      icon: Award,
    },
  ]

  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12">Educación</h2>
        <div className="space-y-6">
          {education.map((edu, idx) => {
            const Icon = edu.icon
            return (
              <div key={idx} className="p-6 border border-border rounded-lg bg-card hover:border-blue-500/50 transition-colors">
                <div className="flex gap-4">
                  <div className="p-3 h-fit bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    <Icon className="text-blue-600" size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold">{edu.degree}</h3>
                    <p className="text-blue-600 font-semibold">{edu.institution}</p>
                    <p className="text-sm text-foreground/60">{edu.period} • {edu.location}</p>
                    <p className="text-sm text-foreground/70 mt-2">{edu.details}</p>
                    <p className="text-foreground/70 mt-3">{edu.description}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
