import { Code2, Database, Brain, Zap } from 'lucide-react'

export default function Skills() {
  const skillCategories = [
    {
      icon: Code2,
      title: 'Lenguajes de Programación',
      skills: ['Python', 'JavaScript/TypeScript', 'React', 'Node.js', 'C#', 'Java', 'C'],
    },
    {
      icon: Zap,
      title: 'Desarrollo Web y Back-End',
      skills: ['FastAPI', 'React.js', 'Node.js', 'RESTful APIs', 'Express'],
    },
    {
      icon: Brain,
      title: 'Inteligencia Artificial',
      skills: [
        'Machine Learning',
        'Clasificación de Imágenes',
        'Algoritmos Genéticos',
        'Visión por Computadora',
        'PLN/Chatbots',
        'Redes Neuronales',
      ],
    },
    {
      icon: Database,
      title: 'Bases de Datos',
      skills: ['MongoDB', 'MySQL', 'APIs', 'Data Management'],
    },
  ]

  const otherSkills = [
    'Git/GitHub',
    'Linux (Kali)',
    'Windows',
    'Sistemas Operativos',
    'Análisis de Logs',
    'Soporte Técnico',
    'Mantenimiento de Equipos',
  ]

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12">Habilidades Técnicas</h2>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {skillCategories.map((category, idx) => {
            const Icon = category.icon
            return (
              <div key={idx} className="p-6 border border-border rounded-lg bg-card hover:border-blue-500/50 transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    <Icon className="text-blue-600" size={24} />
                  </div>
                  <h3 className="text-lg font-bold">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 text-sm bg-blue-600/10 text-blue-700 dark:text-blue-400 rounded-full border border-blue-200 dark:border-blue-900/50"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        <div className="p-6 border border-border rounded-lg bg-card/50">
          <h3 className="text-lg font-bold mb-4">Otras Habilidades</h3>
          <div className="flex flex-wrap gap-2">
            {otherSkills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 text-sm bg-foreground/5 text-foreground/70 rounded-full border border-border"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-12 p-6 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-lg border border-blue-500/20">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 text-center">
            {[
              { label: 'Idioma', value: 'Español (Nativo)' },
              { label: 'Inglés', value: 'B1 (En mejora)' },
              { label: 'Nivel', value: 'Ingeniero en Formación' },
            ].map((item) => (
              <div key={item.label}>
                <p className="text-sm text-foreground/60">{item.label}</p>
                <p className="font-semibold text-foreground">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
