import React, { useRef, useState } from 'react';
import { SpaceType } from '../types';
import { teacherProfileData } from '../data/profile';
import { academicPublicationsData, academicThesesData } from '../data/publications';
import { GraduationCap, Award, ExternalLink, ChevronDown, ChevronUp, BookOpen, Layers, Cpu, Sparkles, FolderCode, Video } from 'lucide-react';

const personalWritings = [
  {
    id: 'nostalgia-de-los-laberintos-matematicos',
    title: 'Nostalgia de los laberintos matemáticos',
    description: 'Un ensayo filosófico personal sobre las matemáticas, la comprensión y el lugar del ser humano en la era de la inteligencia artificial.',
    author: 'Daniel Bustos',
    dateLabel: 'Septiembre–octubre de 2026',
    paragraphs: [
      "Durante mucho tiempo sentí la investigación matemática como una parte esencial de mi vida, porque, desde que me sumergí en el aprendizaje serio de las matemáticas, me atraía profundamente pensar en preguntas y problemas interesantes. Algunas veces podían ser difíciles y otras no tanto. No aspiraba esencialmente a resolver grandes problemas, pero sí a que tuvieran una estructura capaz de cautivarme.",
      "Siempre sentí afinidad por ciertos tipos de problemas. Los topológicos, por ejemplo, me resultaban especialmente atractivos y, al contrario de lo que comúnmente manifiestan los estudiantes de los pregrados en matemáticas, a mí me resultaban una combinación natural entre intuición, estructura y abstracción que me permitía sentir fluidez al abordarlos.",
      "Los problemas algebraicos, en cambio, no siempre me cautivaban del mismo modo, aunque, paradójicamente, muchas veces sentía que tenía una mayor habilidad para resolverlos. Casualmente, para finalizar mi pregrado en matemáticas en la Universidad del Tolima, mi orientador del trabajo de grado, el profesor Arnold Oostra, me propone un tema de estudio que enlaza varias ramas de las matemáticas fundamentadas en lógica, topología y álgebra: los topos de Grothendieck.",
      "Comprender los mundos posibles dotados de una lógica propia, con una matemática interna distinta de la lógica clásica subyacente a la teoría de conjuntos, fue un punto crucial para mi madurez intelectual. Sin duda, en muchas ocasiones se me presentan conceptos en la vida cotidiana en los que evidencio una analogía clara con la teoría de categorías o con ese concepto trascendental y unificador de haz que define los topos de Grothendieck.",
      "Cómo olvidar el video que tenía en mi cabeza con los topos: mi esposa, novia en ese entonces, hizo una representación en madera de un libro, pintada a mano, en cuya carátula decía “Los Topos de Grothendieck” y cuyo contenido no era más que un álbum fotográfico de dos fotografías de nosotros juntos. Sentía que unificaban toda la teoría que había estudiado en el pregrado y que captaban, sintetizaban lo esencial de los conceptos que atravesaban continuamente los problemas en matemáticas.",
      "Posteriormente, me abro paso en un mundo académico donde poco se hablaba de aquellos universos matemáticos de las lógicas no clásicas y, como en esas historias de amores imposibles, tuve que dejarlos atrás, aunque en el fondo nunca llegara a olvidarlos del todo. Así fui encontrándome con nuevas historias, con nuevos amores, importantes al comienzo, pero quizá un poco pasajeros: las álgebras conmutativas y no conmutativas, los módulos, las categorías —presentadas ahora con otro rostro y otro propósito—, la dualidad de Matlis (título de mi tesis de maestría), entre muchos otros.",
      "Y luego estaba mi área de formación doctoral, la geometría diferencial, donde los problemas me parecían intelectualmente muy bellos, pero también considerablemente más exigentes. Allí la sensación era distinta: me interesaban profundamente, pero tenía menos confianza en mi capacidad para avanzar con la misma soltura que sentía en esos universos de mis amores pasados. Y resulta curioso que, aunque intentara ir en otra dirección, muchas veces fuera visto como alguien de geometría diferencial que venía del álgebra y que, de una u otra manera, terminaba regresando siempre a ella. O quizá era yo quien lo percibía así; no lo sé.",
      "Y bien, creo que vale aclarar, para algún lector de este ensayo ajeno al mundo académico de las matemáticas, que se considera que un matemático (por lo menos en la matemática hasta hoy, septiembre-octubre de 2026) pertenece esencialmente a alguna de las grandes áreas (en la que estudia y realiza desarrollos teóricos), como la geometría, el álgebra, la lógica, el análisis, entre muchas otras. Y sí, hay puentes entre las áreas, pero es realmente complejo y profundo pasar de un área a otra, así como comprender los desarrollos recientes de otras áreas a las que no pertenece. Es así como, cuando se establecen estos puentes, se obtienen grandes avances en esa construcción de haz en matemáticas.",
      "Mirando atrás, después de pasar por este recorrido académico, considero que siempre he sentido especial atracción por las dualidades, inclusive las dualidades cotidianas que nos envuelven a todos los seres humanos y, particularmente, las dualidades que se presentan entre dos categorías esencialmente distintas de objetos. Esa posibilidad de desplazarse entre dos lenguajes, de ir hacia los objetos duales y regresar, me parece especialmente estimulante.",
      "No creo que lo que se preserve en mí esté dado solamente por la creación de un teorema nuevo o la demostración de un resultado importante, sino por la comprensión, el disfrute, la frustración y los haces de luz que llegan algunas veces, dados por la claridad de los conceptos. Considero que eso es lo que se preserva a la larga. Esto está muy lejos de cómo se están construyendo los resultados en las últimas semanas por medio de las inteligencias artificiales generativas y es, en esencia, mucho de lo que mencionan varios críticos hoy acerca de cómo se están dando estos avances: lo fundamental no es el resultado, sino el crecimiento y los avances teóricos que se logran para alcanzarlo.",
      "Quisiera entonces hablar un poco más del tema de moda del momento, las inteligencias artificiales generativas y las matemáticas, para lo cual me gustaría ubicarme unos pocos años atrás, cuando ya me encontraba concentrado en la enseñanza de las matemáticas para adolescentes en una institución pública en Colombia (las razones, el transcurrir y demás detalles de esta inmersión y sus experiencias los dejaré para otro escrito que algún día tal vez escriba o que solo escriba en mis pensamientos).",
      "Es importante mencionar este marco porque evidencia que esta posición significa que progresivamente me alejo de la investigación académica tradicional en matemáticas, de los seminarios, de muchas de las conversaciones especializadas y, sobre todo, de ese contacto constante con la teoría que permite mantener vivos ciertos lenguajes matemáticos.",
      "En primera instancia, me indignaba —o me indigna— alejarme de la investigación académica y en algunos momentos intenté regresar. Sentía que había ideas provenientes de mi doctorado y de mi etapa postdoctoral que todavía no había terminado de comprender del todo. Quedaban estructuras, relaciones y problemas que seguían presentes en mi cabeza. Hace poco, en las vacaciones, decidí dedicar una parte importante de mi tiempo a retomarlos.",
      "Pero, aun así, era muy lento avanzar en este proceso. No se trataba solamente de falta de tiempo. La matemática avanzada exige reconstrucción. Así que era necesario volver a leer cartas del pasado para recordar cómo se habían construido estas relaciones, recordar definiciones, recordar resultados y demostraciones.",
      "Particularmente, estaba intentando comprender ciertas relaciones entre estructuras (de geometría diferencial y álgebra) y concluir ciertas ideas que consideraba que terminarían enlazándose en la comprensión de un objeto. El asunto me cautivaba, así que después del trabajo también intentaba continuar, pero sin una rutina constante me resultaba muy difícil. Cada interrupción me obligaba a regresar parcialmente al punto anterior, y ese movimiento de ida y vuelta por la teoría terminaba haciendo el proceso poco eficiente.",
      "Fue en ese contexto cuando comencé a apoyarme en herramientas de inteligencia artificial, creo que esencialmente en ChatGPT, y no puedo saber qué modelo usaba. Antes solamente las había utilizado como herramienta para producir materiales pedagógicos en el aula de clases. Y, para mi sorpresa, sí hacía muchas cosas y desarrollaba teoría: obtenía múltiples resultados que parecían, en esencia, correctos, pero, cuando los miraba más a fondo, me resultaba difícil comprenderlos porque usaba aspectos teóricos que no eran muy familiares para mí. Pero, claro, estaba la misma IA que me ayudaba a comprenderlos. Sin embargo, un aspecto que es realmente molesto es que, al indagar o refutar sus resultados, generalmente me daba la razón y no se mostraba terca, sino totalmente flexible.",
      "En mi caso, considero que algunos saltos en mi comprensión se dan por la inflexibilidad de los textos teóricos y sus autores, puesto que una frase, una ecuación, una solución simplemente dada por una afirmación que “debe” ser cierta por estar contenida en el texto pensado por el autor experto me hacían dar vueltas en la cabeza hasta que llegaba ese rayo de luz fugaz que abría el paisaje teórico y mental.",
      "Actualmente, hemos visto que los modelos de lenguaje de las inteligencias artificiales han evolucionado hasta el punto de avanzar muy rápidamente en los desarrollos teóricos y resolver un problema del milenio como el de las ecuaciones de Navier-Stokes. En este punto, parece que entramos en una nueva era de las matemáticas, una apoyada fundamentalmente por los nuevos modelos o herramientas que aparecerán.",
      "Yo realmente soy muy positivo en cuanto a que los desarrollos teóricos y aplicados se expondrán cada vez más rápido y tendrán una aplicación factible en nuestra vida cotidiana, pero bastante pesimista en muchos otros aspectos, como la concentración cada vez mayor del poder, del conocimiento y del control hasta de nuestras decisiones individuales.",
      "Finalizando este escrito, y hablando de matemáticas puras, es ineludible el cambio en la forma de trabajo (hasta del trabajo en sí, jeje), en la manera de investigar. Creo que este cambio, sin lugar a dudas, quita del centro al ser humano y, como consecuencia, se pierde en gran medida esa capacidad de determinación, perseverancia y creatividad en esos laberintos oscuros para alcanzar la luz. O tal vez, aunque no lo logro ver, logremos tener una sociedad más justa, más libre. Tal vez sea una manera de lograr que, como seres individuales, logremos unificarnos en un haz más estructurado, menos paradójico."
    ],
  },
];

interface AboutViewProps {
  onNavigate: (space: SpaceType) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate }) => {
  const [isEducationExpanded, setIsEducationExpanded] = useState<boolean>(true);
  const emotionsDialogRef = useRef<HTMLDialogElement>(null);

  return (
    <div className="space-y-16 max-w-4xl mx-auto text-left">
      {/* Header */}
      <header className="space-y-3 border-b border-[#E5E5E5] pb-8">
        <span className="text-[10px] uppercase tracking-widest font-bold text-[#888888] font-mono block">
          Espacio Pedagógico • Perfil & Trayectoria
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A] tracking-tight">
          Sobre mí
        </h1>
        <p className="text-base text-[#666666] leading-relaxed font-sans max-w-2xl">
          Docente e investigador en matemáticas. Trayectoria académica orientada al descubrimiento, la experimentación y el aprendizaje activo.
        </p>
      </header>

      {/* Main Narrative - Exact requested text */}
      <div className="space-y-6 text-base sm:text-lg leading-relaxed text-[#333333] font-sans">
        {teacherProfileData.bioParagraphs.map((paragraph, index) => (
          <p key={index} className="leading-relaxed">
            {paragraph}
          </p>
        ))}
      </div>

      {/* Escritos personales */}
      <section id="escritos-personales" aria-labelledby="escritos-personales-title" className="space-y-4 pt-8 border-t border-[#E5E5E5]">
        <h2 id="escritos-personales-title" className="text-2xl font-bold text-[#1A1A1A] tracking-tight">
          Escritos personales
        </h2>
        <div className="border border-[#E5E5E5] bg-white divide-y divide-[#E5E5E5]">
          {personalWritings.map((writing) => (
            <article key={writing.id} id={writing.id}>
              <details className="group">
                <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer p-5 sm:p-6 flex items-start justify-between gap-4 hover:bg-[#F9F9F9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#246b73] transition-colors">
                  <div className="min-w-0 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-mono text-[#666666]">
                      <BookOpen className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                      <span>{writing.dateLabel}</span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-[#1A1A1A]">{writing.title}</h3>
                    <p className="text-sm sm:text-base leading-relaxed text-[#666666]">{writing.description}</p>
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-[#246b73]">
                      <span className="group-open:hidden">Leer ensayo</span>
                      <span className="hidden group-open:inline">Ocultar ensayo</span>
                    </span>
                  </div>
                  <ChevronDown className="w-5 h-5 mt-1 text-[#246b73] flex-shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <div className="border-t border-[#E5E5E5] px-5 py-8 sm:px-10 sm:py-10">
                  <div className="max-w-[68ch] mx-auto space-y-6 text-base sm:text-lg leading-relaxed text-[#333333] font-serif">
                    <p className="font-sans text-sm text-[#666666]">Por {writing.author}</p>
                    {writing.paragraphs.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </details>
            </article>
          ))}
        </div>
      </section>

      {/* Formación Académica Compacta - Sin fechas en la vista principal */}
      <section className="space-y-6 pt-8 border-t border-[#E5E5E5]">
        <div>
          <span className="text-[10px] uppercase tracking-widest font-bold text-[#888888] font-mono block mb-1">
            Trayectoria Académica
          </span>
          <h2 className="text-2xl font-bold text-[#1A1A1A] tracking-tight">
            Formación
          </h2>
        </div>

        <div className="space-y-6">
          {/* Títulos académicos */}
          <div className="space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-[#888888] font-bold">
              Títulos Académicos
            </div>
            <div className="border border-[#E5E5E5] bg-white divide-y divide-[#E5E5E5]">
              {teacherProfileData.degrees.map((item, idx) => (
                <div key={idx} className="p-4 sm:p-5 flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#F9F9F9] border border-[#E5E5E5] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <GraduationCap className="w-4 h-4 text-[#1A1A1A]" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-medium text-[#1A1A1A]">
                      {item.degree}
                    </h3>
                    <p className="text-xs font-mono text-[#666666] mt-0.5">
                      {item.institution}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Distinción clara de la estancia posdoctoral */}
          <div className="space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-[#888888] font-bold">
              Estancia Posdoctoral
            </div>
            <div className="border border-[#E5E5E5] bg-[#FDFDFD] p-4 sm:p-5 flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-[#1A1A1A] text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                <Award className="w-4 h-4 text-white" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-medium text-[#1A1A1A]">
                  {teacherProfileData.postdoc.description}
                </h3>
                <p className="text-xs font-mono text-[#666666] mt-0.5">
                  {teacherProfileData.postdoc.institution}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mis investigaciones y publicaciones científicas */}
      <section className="space-y-10 pt-8 border-t border-[#E5E5E5]">
        <div>
          <span className="text-[10px] uppercase tracking-widest font-bold text-[#888888] font-mono block mb-1">
            Producción Científica
          </span>
          <h2 className="text-2xl font-bold text-[#1A1A1A] tracking-tight">
            Mis investigaciones y publicaciones científicas
          </h2>
        </div>

        {/* 1. Artículos en revistas científicas */}
        <div className="space-y-4">
          <div className="text-base font-bold text-[#1A1A1A] tracking-tight">
            Artículos en Revistas Científicas
          </div>
          <div className="border border-[#E5E5E5] bg-white divide-y divide-[#E5E5E5]">
            {academicPublicationsData.map((pub, idx) => (
              <article key={pub.id} className="p-5 sm:p-6 space-y-3">
                <div className="flex items-start gap-3">
                  <span className="text-xs font-mono font-bold text-[#888888] mt-0.5 flex-shrink-0">
                    [{idx + 1}]
                  </span>
                  <div className="space-y-2 text-sm sm:text-base leading-relaxed text-[#1A1A1A] font-sans">
                    <div>
                      <span className="font-semibold text-[#111111]">{pub.authors}</span> ({pub.year}).{' '}
                      <span className="text-[#1A1A1A]">{pub.title}</span>.{' '}
                      <em className="font-serif italic text-[#222222]">{pub.journal}</em>
                      {pub.details ? `, ${pub.details}` : ''}.
                    </div>

                    {/* Blue DOI Link right in front */}
                    <div className="flex items-center gap-2 pt-0.5 text-xs font-mono">
                      <span className="text-[#777777] font-sans">DOI:</span>
                      <a
                        href={pub.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 underline decoration-blue-300 hover:decoration-blue-800 font-medium inline-flex items-center gap-1 transition-colors"
                      >
                        <span>https://doi.org/{pub.doi}</span>
                        <ExternalLink className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* 2. Sección secundaria: Otras producciones */}
        <div className="space-y-4 pt-4 border-t border-[#EFEFEF]">
          <div className="text-base font-bold text-[#1A1A1A] tracking-tight">
            Otras producciones
          </div>

          <div className="border border-[#E5E5E5] bg-white divide-y divide-[#E5E5E5]">
            {academicThesesData.map((work, idx) => (
              <article key={work.id} className="p-5 sm:p-6 space-y-3">
                <div className="flex items-start gap-3">
                  <span className="text-xs font-mono font-bold text-[#888888] mt-0.5 flex-shrink-0">
                    [{idx + 1}]
                  </span>
                  <div className="space-y-2 text-sm sm:text-base leading-relaxed text-[#1A1A1A] font-sans">
                    <div>
                      <span className="font-semibold text-[#111111]">{work.type}:</span>{' '}
                      <span className="text-[#1A1A1A]">{work.title}</span>.
                    </div>
                    <div className="text-xs sm:text-sm text-[#666666] font-sans">
                      Área: <span className="text-[#333333] font-medium">{work.area}</span>
                    </div>

                    {/* Blue Link in front */}
                    {work.verifiedUrl ? (
                      <div className="flex items-center gap-2 pt-0.5 text-xs font-mono">
                        <span className="text-[#777777] font-sans">Enlace:</span>
                        <a
                          href={work.verifiedUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-800 underline decoration-blue-300 hover:decoration-blue-800 font-medium inline-flex items-center gap-1 transition-colors"
                        >
                          <span className="break-all">{work.verifiedUrl}</span>
                          <ExternalLink className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                        </a>
                      </div>
                    ) : (
                      <div className="pt-0.5 text-[11px] font-mono text-[#999999]">
                        (Documento no indexado en repositorio digital abierto)
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Sección ampliable: Recursos y desarrollos educativos */}
      <section className="pt-8 border-t border-[#E5E5E5] space-y-4">
        <button
          type="button"
          onClick={() => setIsEducationExpanded(!isEducationExpanded)}
          className="w-full p-5 bg-[#F9F9F9] border border-[#E5E5E5] hover:border-[#1A1A1A] transition-colors flex items-center justify-between text-left group"
        >
          <div>
            <span className="text-[10px] uppercase tracking-widest font-bold text-[#888888] font-mono block mb-1">
              Desarrollo Pedagógico
            </span>
            <h2 className="text-xl font-bold text-[#1A1A1A] tracking-tight group-hover:text-black">
              Recursos y desarrollos educativos
            </h2>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#666666]">
            <span>{isEducationExpanded ? 'Ocultar' : 'Desplegar'}</span>
            {isEducationExpanded ? (
              <ChevronUp className="w-4 h-4 text-[#1A1A1A]" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#1A1A1A]" />
            )}
          </div>
        </button>

        {isEducationExpanded && (
          <div className="p-6 border border-[#E5E5E5] bg-white space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {/* 1. Proyectos de Aula */}
              <div className="p-4 bg-[#FAFAFA] border border-[#EAEAEA] space-y-2.5 md:col-span-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#1A1A1A]">
                  <Layers className="w-4 h-4 text-[#666666]" />
                  <span>Experiencias de aula</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  <button type="button" onClick={() => emotionsDialogRef.current?.showModal()} aria-haspopup="dialog" className="p-2.5 bg-white border border-[#E5E5E5] text-xs font-medium text-[#246b73] flex items-center gap-2 text-left hover:bg-[#eef5f3] hover:border-[#246b73] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#246b73] transition-colors">
                    <span className="w-1.5 h-1.5 bg-[#1A1A1A] rounded-full flex-shrink-0" />
                    <span>Sumando Emociones</span>
                    <span className="ml-auto text-[11px] underline underline-offset-2">Visualizar</span>
                  </button>
                  <div className="p-2.5 bg-white border border-[#E5E5E5] text-xs font-medium text-[#1A1A1A] flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#1A1A1A] rounded-full flex-shrink-0" />
                    <span>Observatorio de Datos Educativos CVO</span>
                  </div>
                </div>
              </div>

              {/* 2. Páginas Web y Desarrollos Independientes */}
              <div className="p-4 bg-[#FAFAFA] border border-[#EAEAEA] space-y-2.5 md:col-span-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#1A1A1A]">
                  <Sparkles className="w-4 h-4 text-[#666666]" />
                  <span>Páginas web y desarrollos</span>
                </div>
                <p className="text-[11px] text-[#777777] leading-relaxed">
                  Módulos web autónomos para divulgación, visualización de datos y comunicación académica.
                </p>

                <div className="pt-1">
                  <div className="p-3 bg-white border border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                    <div className="space-y-1">
                      <div className="font-medium text-[#1A1A1A]">
                        Página desarrollada para el tercer encuentro de investigación de la Institución Carlos Vieco Ortiz año 2026
                      </div>
                      <a
                        href="https://danielbustosrios.github.io/III-ENCUENTRO-DE-INVESTIGACION-CVO/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 underline decoration-blue-300 font-mono text-[11px] inline-flex items-center gap-1"
                      >
                        <span className="break-all">https://danielbustosrios.github.io/III-ENCUENTRO-DE-INVESTIGACION-CVO/</span>
                        <ExternalLink className="w-3 h-3 text-blue-600 flex-shrink-0" />
                      </a>
                    </div>

                    <a
                      href="https://danielbustosrios.github.io/III-ENCUENTRO-DE-INVESTIGACION-CVO/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F9F9F9] hover:bg-[#1A1A1A] hover:text-white border border-[#E5E5E5] text-[11px] font-mono text-[#1A1A1A] transition-colors flex-shrink-0"
                    >
                      <span>Visitar sitio</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>

              {/* 3. Materiales y Guías Curriculares */}
              <div className="p-4 bg-[#FAFAFA] border border-[#EAEAEA] space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#1A1A1A]">
                  <BookOpen className="w-4 h-4 text-[#666666]" />
                  <span>Materiales y Guías Curriculares</span>
                </div>
                <p className="text-xs text-[#666666] leading-relaxed">
                  Documentos estructurados, notas pedagógicas y secuencias de aprendizaje orientadas a la construcción del pensamiento lógico y matemático.
                </p>
              </div>

              {/* 4. Video: Teorema del Coseno */}
              <div className="p-4 bg-[#FAFAFA] border border-[#EAEAEA] space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#1A1A1A]">
                    <Video className="w-4 h-4 text-red-600" />
                    <span>Video Educativo</span>
                  </div>
                  <span className="text-[10px] font-mono font-semibold text-[#888888] bg-white px-2 py-0.5 border border-[#E5E5E5]">
                    2026
                  </span>
                </div>

                <div className="p-3 bg-white border border-[#E5E5E5] space-y-2">
                  <div className="font-semibold text-xs text-[#1A1A1A]">
                    Teorema del coseno
                  </div>
                  <p className="text-[11px] text-[#666666] leading-relaxed font-sans">
                    Video creado por el docente a partir de la creación dada por los estudiantes del grado décimo 2026.
                  </p>
                  <div className="pt-1 flex items-center justify-between gap-2">
                    <a
                      href="https://youtu.be/OAs2q6m_q_U?si=f71kFfhrmlpxVP5m"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 underline decoration-blue-300 font-mono text-[11px] inline-flex items-center gap-1 font-medium"
                    >
                      <span>Ver en YouTube</span>
                      <ExternalLink className="w-3 h-3 text-blue-600 flex-shrink-0" />
                    </a>

                    <a
                      href="https://youtu.be/OAs2q6m_q_U?si=f71kFfhrmlpxVP5m"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#1A1A1A] hover:bg-black text-white text-[10px] font-mono transition-colors"
                    >
                      <Video className="w-3 h-3" />
                      <span>Reproducir</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
      <dialog ref={emotionsDialogRef} aria-labelledby="sumando-emociones-title" className="m-auto w-[calc(100%-2rem)] max-w-2xl max-h-[85dvh] overflow-y-auto rounded-2xl border border-[#E5E5E5] bg-[#faf9f6] p-6 sm:p-8 text-[#333333] shadow-xl backdrop:bg-black/40">
        <div className="flex items-start justify-between gap-4 mb-6">
          <h2 id="sumando-emociones-title" className="text-2xl font-semibold text-[#246b73]">Sumando Emociones</h2>
          <button type="button" autoFocus onClick={() => emotionsDialogRef.current?.close()} className="rounded-lg border border-[#246b73] px-3 py-2 text-sm text-[#246b73] hover:bg-[#eef5f3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#246b73]">Cerrar</button>
        </div>
        <div className="space-y-5 text-base leading-relaxed">
          <p><strong>Sumando Emociones</strong> es una experiencia liderada desde el área de Matemáticas por los docentes <strong>Derly Katherine Lopez y Daniel Bustos</strong>, que nace al reconocer que aprender matemáticas no depende solamente de comprender contenidos. La confianza, el miedo a equivocarse, la frustración, la persistencia y la forma como cada estudiante enfrenta las dificultades también están presentes en el aula. Por eso integramos el aprendizaje matemático con actividades que permiten trabajar las emociones, el autoconocimiento, el aprendizaje a partir del error y el proyecto de vida.</p>
          <p>La experiencia también se ha fortalecido mediante diferentes momentos de articulación con <strong>Psicología y la profesional PTA de la institución</strong>, quienes han realizado múltiples intervenciones y acompañamientos con los estudiantes. Además, se han generado espacios con las familias y otras actividades que buscan que los jóvenes no solo desarrollen herramientas para aprender matemáticas, sino también para conocerse, afrontar las dificultades con mayor seguridad y pensar de manera más consciente en su futuro.</p>
        </div>
      </dialog>
    </div>
  );
};

