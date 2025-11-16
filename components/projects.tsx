'use client'

import { ExternalLink, Github } from 'lucide-react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'

export default function Projects() {
  const projects = [
    {
      title: 'DixyApp - Plataforma Educativa con IA',
      description: 'Plataforma interactiva para apoyar a niños con dislexia mediante actividades de reconocimiento de letras, dibujo y lectura. Implementé redes neuronales en JavaScript/TypeScript para clasificar letras con backpropagation progresivo.',
      tech: ['React', 'TypeScript', 'Neural Networks', 'JavaScript'],
      github: 'https://github.com/smoscoso/DixyApp.git',
      image: '/projects/dixyapp.jpg',
      highlights: [
        'Redes neuronales en JavaScript/TypeScript',
        'Clasificación de letras en matrices de bits',
        'Análisis de matriz de confusión para optimización',
      ],
      year: '2025',
      role: 'Desarrollador Full Stack',
    },
    {
      title: 'Algoritmo Genético para Optimización',
      description: 'Sistema de optimización de rutas y distribución de productos usando algoritmos genéticos con funciones de aptitud, cruce y mutación personalizadas. Reducción de costos de transporte hasta 35%.',
      tech: ['Python', 'Genetic Algorithms', 'Optimization'],
      github: 'https://github.com/smoscoso/Algoritmo-Genetico-Distribucion-Productos.git',
      image: '/projects/algoritmo-genetico.jpg',
      highlights: [
        'Funciones de aptitud y mutación personalizadas',
        'Reducción de costos hasta 35%',
        'Visualización de convergencia y análisis de generaciones',
      ],
      year: '2025',
      role: 'Desarrollador',
    },
    {
      title: 'Clasificación de Mariposas con ML',
      description: 'Sistema de visión por computadora para clasificación de especies de mariposas. Modelos de Regresión Logística y SVM con extracción de características (HOG, PCA). Precisión de 92% en validación cruzada.',
      tech: ['Python', 'Scikit-learn', 'Computer Vision', 'HOG', 'PCA'],
      github: 'https://github.com/smoscoso/Clasificaci-n-de-Mariposas.git',
      image: '/projects/clasificacion-mariposas.jpg',
      highlights: [
        '92% de precisión en validación cruzada',
        'Técnicas de extracción de características (HOG, PCA)',
        'Optimización de hiperparámetros',
      ],
      year: '2024',
      role: 'Investigador',
    },
    {
      title: 'Perceptrón y Adaline',
      description: 'Implementación desde cero de modelos Perceptrón y Adaline en Python para tareas de clasificación binaria. Optimización de reglas de aprendizaje y análisis de convergencia.',
      tech: ['Python', 'Machine Learning', 'Neural Networks'],
      github: 'https://github.com/smoscoso/Perceptron.git',
      image: '/projects/perceptron-adaline.jpg',
      highlights: [
        'Implementación manual desde cero',
        'Visualización de fronteras de decisión',
        'Análisis de curvas de error',
      ],
      year: '2024',
      role: 'Desarrollador Personal/Académico',
    },
    {
      title: 'ChatBot con PLN',
      description: 'Chatbot web con procesamiento de lenguaje natural y clasificación de intenciones. Interfaz responsiva con motor de respuestas basado en patrones semánticos y tokenización avanzada.',
      tech: ['React', 'NLP', 'JavaScript', 'Semantic Processing'],
      github: 'https://github.com/smoscoso/ChatBot-PLN.git',
      image: '/projects/chatbot-pln.jpg',
      highlights: [
        'Clasificación de intenciones NLP',
        'Interfaz web responsiva',
        'Procesamiento de tokenización y stemming',
      ],
      year: '2024',
      role: 'Desarrollador',
    },
  ]

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12">Proyectos Destacados</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group h-full border border-border rounded-lg bg-background hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg flex flex-col overflow-hidden"
            >
              <div className="relative h-48 w-full overflow-hidden bg-foreground/5">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="inline-block px-3 py-1 text-xs font-semibold bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full mb-3">
                      {project.year} • {project.role}
                    </span>
                    <h3 className="text-xl font-bold group-hover:text-blue-600 transition-colors">
                      {project.title}
                    </h3>
                  </div>
                </div>

                <p className="text-foreground/70 mb-4 flex-grow">{project.description}</p>

                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-semibold text-foreground/60 mb-2">Puntos Destacados:</p>
                    <ul className="text-sm text-foreground/70 space-y-1">
                      {project.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-blue-600 mt-1">•</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs bg-foreground/5 text-foreground/70 rounded border border-border/50"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <Button
                    asChild
                    size="sm"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white mt-4 gap-2"
                  >
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github size={16} />
                      Ver en GitHub
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
