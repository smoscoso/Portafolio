export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-8">Perfil Profesional</h2>
        <div className="space-y-6">
          <p className="text-lg text-foreground/80 leading-relaxed">
            Soy un Ingeniero en Sistemas en formación con sólida experiencia en desarrollo Back-End y diseño de redes. Mi expertise abarca la programación en Python, C#, Java y JavaScript/TypeScript, así como gestión avanzada de bases de datos con MongoDB y MySQL.
          </p>
          <p className="text-lg text-foreground/80 leading-relaxed">
            Mi especialización incluye inteligencia artificial aplicada, machine learning, visión por computadora y algoritmos genéticos. He liderado proyectos innovadores como clasificación de mariposas mediante redes neuronales y desarrollo de plataformas educativas impulsadas por IA.
          </p>
          <p className="text-lg text-foreground/80 leading-relaxed">
            Me destaca la responsabilidad, creatividad y capacidad para desarrollar soluciones tecnológicas con enfoque innovador y sostenible, trabajando eficazmente en equipos multidisciplinarios.
          </p>
          <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Años de Experiencia', value: '1+' },
              { label: 'Proyectos Completados', value: '8+' },
              { label: 'Tecnologías', value: '10+' },
              { label: 'Localización', value: 'Colombia' },
            ].map((stat) => (
              <div key={stat.label} className="p-4 bg-background rounded-lg border border-border">
                <p className="text-2xl font-bold text-blue-600">{stat.value}</p>
                <p className="text-sm text-foreground/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
