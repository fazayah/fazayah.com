/* Mechanical engineering catalog, MSc, PhD and exam courses: Spanish text, keyed by course code. */
Object.assign(window.FAZAYAH.mechanicalText.es, {
  "ME-501": {
    title: "Matemáticas avanzadas para ingeniería y métodos numéricos",
    summary: "Construye las herramientas matemáticas y computacionales de las que dependen todos los cursos de posgrado de mecánica, fluidos y calor.",
    prereq: "Un grado en ingeniería o ME-103, ME-201 y ME-203, además de cálculo, álgebra lineal y ecuaciones diferenciales ordinarias.",
    outcome: "Tus propios solvers para un problema de contorno y para una ecuación en derivadas parciales dependiente del tiempo, verificados con soluciones exactas.",
    modules: [
      ["Álgebra lineal para ingenieros", "Espacios vectoriales, problemas de autovalores, descomposición en valores singulares, condicionamiento de sistemas lineales"],
      ["Cálculo vectorial y tensorial", "Notación indicial, tensores y sus invariantes, gradiente, divergencia y rotacional, teoremas integrales"],
      ["Ecuaciones diferenciales ordinarias", "Sistemas de ecuaciones, plano de fases y estabilidad, problemas de Sturm-Liouville, funciones especiales"],
      ["Ecuaciones en derivadas parciales", "Clasificación; ecuaciones del calor, de ondas y de Laplace; separación de variables; transformadas de Fourier y de Laplace; funciones de Green"],
      ["Métodos variacionales y de perturbaciones", "Cálculo de variaciones, formulaciones débiles, perturbaciones regulares y singulares, desarrollos de capa límite"],
      ["Métodos numéricos", "Solvers lineales directos e iterativos, diferencias finitas, integración temporal y estabilidad, métodos espectrales, error y convergencia"]
    ]
  },
  "ME-502": {
    title: "Mecánica de medios continuos y elasticidad",
    summary: "Describe la deformación y la tensión en cualquier material con una única teoría coherente, y después resuelve los problemas clásicos de la elasticidad.",
    prereq: "ME-201 y ME-501.",
    outcome: "Soluciones analíticas de tres problemas de elasticidad, entre ellos una concentración de tensiones y un problema de contacto, comparadas con resultados de elementos finitos.",
    modules: [
      ["Cinemática de la deformación", "Movimiento y gradiente de deformación, medidas de deformación, velocidades de deformación, compatibilidad"],
      ["Tensión y leyes de balance", "Tensión de Cauchy, tensiones de Piola-Kirchhoff, conservación de la masa, de la cantidad de movimiento y de la energía, la desigualdad de la entropía"],
      ["Teoría constitutiva", "Indiferencia material respecto al sistema de referencia, simetría material, elasticidad lineal, hiperelasticidad, fluidos newtonianos"],
      ["Problemas planos de elasticidad", "Tensión plana y deformación plana, función de tensiones de Airy, concentración de tensiones en agujeros y entallas"],
      ["Torsión, flexión y contacto", "Torsión de Saint-Venant, flexión de placas, contacto de Hertz"],
      ["Energía y principios variacionales", "Trabajos virtuales, mínimo de la energía potencial, teoremas de Castigliano, método de Rayleigh-Ritz"]
    ]
  },
  "ME-503": {
    title: "Dinámica de fluidos avanzada",
    summary: "Recorre el camino desde las ecuaciones de gobierno hasta los flujos viscosos, no viscosos y compresibles, y hasta el punto en que los flujos se vuelven inestables.",
    prereq: "ME-203 y ME-501.",
    outcome: "Un análisis completo de un flujo, analítico y numérico: su capa límite, su estabilidad y sus pérdidas.",
    modules: [
      ["Ecuaciones de gobierno", "Deducción de las ecuaciones de Navier-Stokes, dinámica de la vorticidad, análisis de escalas y grupos adimensionales"],
      ["Soluciones exactas y a bajo número de Reynolds", "Flujos de Couette y de Poiseuille, flujo de Stokes, teoría de la lubricación"],
      ["Flujo potencial", "Función de corriente y potencial de velocidades, potencial complejo, sustentación y circulación, teoría de perfiles delgados"],
      ["Capas límite", "Ecuaciones de Prandtl, soluciones de Blasius y de Falkner-Skan, métodos integrales, desprendimiento"],
      ["Flujo compresible", "Flujo isentrópico, ondas de choque normales y oblicuas, abanicos de expansión, flujo con fricción y con transferencia de calor, toberas"],
      ["Estabilidad y transición", "Teoría de la estabilidad lineal, la ecuación de Orr-Sommerfeld, inestabilidades de Kelvin-Helmholtz y de Rayleigh-Taylor, rutas hacia la turbulencia"]
    ]
  },
  "ME-504": {
    title: "Termodinámica avanzada y combustión",
    summary: "Relaciona el comportamiento molecular con las propiedades de interés en ingeniería, y después analiza flujos reactivos, llamas y sus emisiones.",
    prereq: "ME-202 y ME-501.",
    outcome: "Un modelo de una cámara de combustión: productos de equilibrio, temperatura de llama, velocidad de llama y formación de contaminantes, con un estudio de sensibilidad.",
    modules: [
      ["Relaciones termodinámicas y fluidos reales", "Relaciones de Maxwell, ecuaciones de estado, funciones de discrepancia, equilibrio de fases de mezclas"],
      ["Termodinámica estadística", "Microestados y entropía, funciones de partición, propiedades de los gases ideales, teoría cinética"],
      ["Termodinámica química", "Estequiometría, entalpía de formación, temperatura adiabática de llama, equilibrio químico"],
      ["Cinética química", "Velocidades de reacción, reacciones en cadena, mecanismos de reacción y su reducción, ignición"],
      ["Llamas", "Llamas laminares de premezcla y de difusión, velocidad de llama, límites de inflamabilidad, regímenes de combustión turbulenta"],
      ["Motores, emisiones y combustibles bajos en carbono", "Formación de óxidos de nitrógeno y de hollín, postratamiento, hidrógeno, amoniaco y combustibles sintéticos"]
    ]
  },
  "ME-505": {
    title: "Transferencia de calor y de masa avanzada",
    summary: "Resuelve problemas de conducción, convección, radiación y transferencia de masa que las correlaciones de grado no permiten abordar.",
    prereq: "ME-302 y ME-501. Se recomienda ME-503.",
    outcome: "Un estudio de diseño térmico de un sistema de refrigeración que combina análisis, simulación numérica y una estimación de la incertidumbre.",
    modules: [
      ["Conducción multidimensional y transitoria", "Separación de variables, transformadas integrales, fronteras móviles y cambio de fase, problemas inversos"],
      ["Convección laminar", "Ecuación de la energía, soluciones de semejanza e integrales, flujos internos, convección natural"],
      ["Convección turbulenta", "Analogía de Reynolds, difusividad turbulenta, funciones de pared, intensificación de la transferencia de calor"],
      ["Radiación", "Propiedades espectrales y direccionales, análisis de recintos, medios participativos, la ecuación de transferencia radiativa"],
      ["Transferencia de masa", "Ley de Fick, difusión con convección, la analogía entre la transferencia de calor y la de masa, evaporación y secado"],
      ["Cambio de fase y transferencia de calor bifásica", "Ebullición nucleada y en flujo, condensación, flujo de calor crítico, tubos de calor y refrigeración de equipos electrónicos"]
    ]
  },
  "ME-506": {
    title: "Dinámica avanzada y vibraciones no lineales",
    summary: "Modela sistemas multicuerpo con la mecánica analítica y comprende las vibraciones cuando la teoría lineal deja de ser válida.",
    prereq: "ME-303 y ME-501.",
    outcome: "Las ecuaciones del movimiento y una simulación de una máquina multicuerpo, y un análisis de vibraciones no lineales que muestra fenómenos de salto y de bifurcación.",
    modules: [
      ["Dinámica tridimensional del sólido rígido", "Matrices de rotación, ángulos de Euler y cuaterniones, ecuaciones de Euler, efectos giroscópicos"],
      ["Mecánica analítica", "Coordenadas generalizadas, ligaduras, ecuaciones de Lagrange, principio de Hamilton"],
      ["Vibraciones de sistemas continuos", "Cuerdas, barras, vigas y placas, desarrollo modal, métodos aproximados"],
      ["Vibraciones no lineales", "El oscilador de Duffing, métodos de perturbaciones, fenómenos de salto, vibraciones paramétricas y autoexcitadas"],
      ["Estabilidad, bifurcación y caos", "Retratos de fases, estabilidad de Lyapunov, bifurcaciones, aplicaciones de Poincaré"],
      ["Vibraciones aleatorias y dinámica de rotores", "Densidad espectral de potencia, respuesta a cargas aleatorias, precesión (whirl) y velocidades críticas, el diagrama de Campbell"]
    ]
  },
  "ME-507": {
    title: "Fractura, fatiga y materiales compuestos",
    summary: "Predice cuándo fallan las estructuras fisuradas y sometidas a cargas cíclicas, y diseña con materiales compuestos reforzados con fibras.",
    prereq: "ME-201 y ME-301. Se recomienda ME-502.",
    outcome: "Una evaluación de tolerancia al daño de un componente fisurado y un laminado de material compuesto diseñado y comprobado frente a criterios de fallo.",
    modules: [
      ["Mecánica de la fractura elástica lineal", "Tasa de liberación de energía, factores de intensidad de tensiones, tenacidad a la fractura y cómo se ensaya"],
      ["Fractura elastoplástica", "Plasticidad en el fondo de la fisura, desplazamiento de apertura del fondo de la fisura, la integral J, curvas de resistencia"],
      ["Crecimiento de fisuras por fatiga", "La ley de Paris, cierre de fisura, cargas de amplitud variable, diseño tolerante al daño"],
      ["Fatiga avanzada", "Métodos de deformación-vida, fatiga multiaxial, fatiga de uniones soldadas, fatiga a muy alto número de ciclos"],
      ["Mecánica de los materiales compuestos", "Micromecánica, rigidez de la lámina, teoría clásica de laminados, efectos higrotérmicos"],
      ["Fallo y fabricación de materiales compuestos", "Criterios de fallo, delaminación, daño por impacto, procesos de fabricación, inspección no destructiva"]
    ]
  },
  "ME-508": {
    title: "Control moderno, estimación y robótica",
    summary: "Diseña controladores y estimadores multivariables, y aplícalos a robots manipuladores y a robots móviles.",
    prereq: "ME-303 y ME-305, además de álgebra lineal.",
    outcome: "Un estimador de estado y un controlador óptimo para un robot, ensayados en simulación con ruido, perturbaciones y errores de modelo.",
    modules: [
      ["Análisis en espacio de estados", "Controlabilidad y observabilidad, formas canónicas, asignación de polos, observadores"],
      ["Control óptimo", "El regulador lineal cuadrático, el principio del mínimo, programación dinámica"],
      ["Estimación", "Mínimos cuadrados, el filtro de Kalman, filtros extendido y unscented, fusión de sensores"],
      ["Control robusto y no lineal", "Incertidumbre y márgenes de robustez, nociones de control H-infinito, diseño por Lyapunov, linealización por realimentación, control en modo deslizante"],
      ["Control predictivo basado en modelo", "Optimización con horizonte deslizante, restricciones, estabilidad, implementación en tiempo real"],
      ["Dinámica y control de robots", "Dinámica de manipuladores, control por par calculado y control de impedancia, nociones de localización y construcción de mapas"]
    ]
  },
  "ME-509": {
    title: "Métodos de investigación y el trabajo de fin de máster",
    summary: "Planifica, lleva a cabo y redacta un trabajo de investigación con el nivel exigido a un trabajo de fin de máster.",
    prereq: "Cuatro cursos cualesquiera de nivel de máster.",
    outcome: "Una propuesta de trabajo de fin de máster, una revisión bibliográfica y una memoria completa, con formato de tesis, sobre un proyecto propio.",
    modules: [
      ["Plantear una pregunta de investigación", "Encontrar una laguna, objetivos e hipótesis, alcance, ética e integridad en la investigación"],
      ["Revisión bibliográfica", "Búsqueda en bases de datos, lectura crítica, gestión de referencias, redacción de una revisión"],
      ["Diseño experimental", "Diseño de experimentos, instrumentación y calibración, incertidumbre de medida"],
      ["Análisis de datos", "Inferencia estadística, regresión, contrastes de hipótesis, análisis reproducible"],
      ["Estudios de modelización", "Verificación y validación, análisis de sensibilidad, presentación de trabajos de simulación"],
      ["Redacción y defensa", "Estructura de la memoria, figuras y tablas, escritura académica, exposición y respuesta a preguntas"]
    ]
  },
  "ME-701": {
    title: "Turbulencia: teoría, modelización y simulación",
    summary: "Estudia la turbulencia desde sus fundamentos estadísticos hasta los modelos y las simulaciones que se emplean en la investigación actual.",
    prereq: "ME-503.",
    outcome: "Una comparación crítica de modelos de turbulencia con datos de simulación numérica directa para un flujo, redactada como un artículo de investigación.",
    modules: [
      ["Descripción estadística", "Promediado, correlaciones y espectros, las ecuaciones promediadas de Reynolds, el problema de cierre"],
      ["Escalas de la turbulencia", "La cascada de energía, las hipótesis de Kolmogorov, intermitencia"],
      ["Flujos de cortadura libres", "Chorros, estelas y capas de mezcla, autosemejanza, arrastre de fluido exterior"],
      ["Flujos de pared", "La ley de la pared, estructura del flujo en canales y en capas límite, estructuras coherentes, rugosidad"],
      ["Modelización con las ecuaciones promediadas de Reynolds", "Modelos de viscosidad turbulenta, modelos de transporte de las tensiones de Reynolds, dónde falla cada uno"],
      ["Simulación con resolución de escalas", "Simulación de grandes escalas y modelos de submalla, métodos híbridos, simulación numérica directa, cierres basados en datos"]
    ]
  },
  "ME-702": {
    title: "Mecánica de sólidos no lineal y computacional",
    summary: "Formula e implementa los modelos de material y estructurales en los que se basan los códigos de elementos finitos de investigación.",
    prereq: "ME-502 y ME-304.",
    outcome: "Tu propia implementación de un modelo de material no lineal en un código de elementos finitos, verificada con problemas de referencia.",
    modules: [
      ["Formulación no lineal de elementos finitos", "Formulaciones lagrangianas total y actualizada, linealización, métodos de Newton y de longitud de arco"],
      ["Plasticidad", "Superficies de fluencia, reglas de flujo, endurecimiento isótropo y cinemático, algoritmos de retorno"],
      ["Inelasticidad en grandes deformaciones", "Descomposición multiplicativa, derivadas objetivas de la tensión, viscoplasticidad y fluencia lenta"],
      ["Daño y fractura", "Mecánica del daño continuo, zonas cohesivas, el método de los elementos finitos extendido, fractura por campo de fase"],
      ["Mecánica multiescala", "Homogeneización, elementos de volumen representativos, plasticidad cristalina"],
      ["Dinámica, contacto e inestabilidad", "Integración temporal explícita, algoritmos de contacto, pandeo y pospandeo"]
    ]
  },
  "ME-703": {
    title: "Flujo multifásico y transporte a micro y nanoescala",
    summary: "Modela flujos con interfases, partículas y cambio de fase, y el transporte a escalas en las que las hipótesis del medio continuo dejan de cumplirse.",
    prereq: "ME-503 y ME-505.",
    outcome: "Un estudio de simulación de un problema multifásico o de microescala, validado con experimentos publicados.",
    modules: [
      ["Interfases y capilaridad", "Tensión superficial, mojado y líneas de contacto, flujos capilares, inestabilidades interfaciales"],
      ["Flujos dispersos", "Gotas, burbujas y partículas; fuerzas de resistencia y de sustentación; modelos Euler-Euler y Euler-Lagrange"],
      ["Métodos con resolución de la interfase", "Métodos de volumen de fluido, de level-set y de seguimiento de frente, el método de lattice Boltzmann"],
      ["Flujos con cambio de fase", "Ebullición y condensación a la escala de la interfase, cavitación, esprays y atomización"],
      ["Microfluídica", "Flujo a bajo número de Reynolds en canales, electrocinética, microfluídica de gotas, deslizamiento y rarefacción"],
      ["Transporte de energía a nanoescala", "Fonones y electrones, la ecuación de transporte de Boltzmann, resistencia térmica de contorno, dinámica molecular"]
    ]
  },
  "ME-704": {
    title: "Aprendizaje automático científico, optimización e incertidumbre",
    summary: "Combina datos, modelos físicos y optimización para diseñar y predecir en condiciones de incertidumbre.",
    prereq: "ME-501 y programación en Python.",
    outcome: "Un modelo sustituto, un diseño optimizado y un análisis de incertidumbre de un sistema de ingeniería, con código reproducible.",
    modules: [
      ["Aprendizaje estadístico para ingenieros", "Regresión y regularización, procesos gaussianos, selección de modelos, validación"],
      ["Modelos de orden reducido y modelos sustitutos", "Descomposición ortogonal propia, descomposición en modos dinámicos, modelos basados en proyección"],
      ["Redes neuronales para sistemas físicos", "Entrenamiento y generalización, redes informadas por la física, operadores neuronales, dónde fallan"],
      ["Optimización del diseño", "Métodos basados en gradiente, sensibilidades por el método adjunto, restricciones, optimización multiobjetivo"],
      ["Optimización topológica y de forma", "Métodos de densidad y de level-set, restricciones de fabricación, diseño para la fabricación aditiva"],
      ["Cuantificación de la incertidumbre", "Métodos de muestreo, caos polinómico, inferencia y calibración bayesianas, análisis de fiabilidad"]
    ]
  },
  "ME-705": {
    title: "Investigación doctoral: de la propuesta a la tesis",
    summary: "Recorre las etapas de un doctorado: definir una contribución original, publicarla y defenderla.",
    prereq: "ME-509 o un máster con trabajo de investigación.",
    outcome: "Una propuesta completa de investigación doctoral y un manuscrito con formato de artículo de revista, ambos revisados tras una revisión por pares estructurada.",
    modules: [
      ["Una contribución original", "Trazar el mapa de un campo, identificar problemas abiertos, novedad y relevancia"],
      ["La propuesta de investigación", "Objetivos, métodos, riesgos y alternativas, cronograma, recursos y financiación"],
      ["Rigor y reproducibilidad", "Rigor experimental y computacional, gestión de datos, código abierto, estadística bien hecha"],
      ["Publicar", "Elegir una revista, escribir un artículo, responder a los revisores, autoría y ética de la investigación"],
      ["Comunicar la investigación", "Ponencias y pósteres en congresos, escribir para no especialistas, docencia"],
      ["La tesis y la defensa", "Estructura de la tesis, tesis por compendio de publicaciones, preparación del examen oral, salidas profesionales tras el doctorado"]
    ]
  },
  "ME-901": {
    title: "Preparación de exámenes: matemáticas para ingeniería y aptitud",
    summary: "Repasa las secciones de matemáticas y de razonamiento comunes a los exámenes competitivos de ingeniería y a las pruebas de admisión a posgrado.",
    prereq: "Matemáticas universitarias de primer y segundo curso.",
    outcome: "Puntuaciones cronometradas en tres exámenes completos de matemáticas y aptitud, con una lista personal de temas flojos que repasar.",
    modules: [
      ["Álgebra lineal y cálculo", "Matrices y autovalores, límites, derivación e integración, integrales múltiples, cálculo vectorial"],
      ["Ecuaciones diferenciales y transformadas", "Ecuaciones de primer orden y de orden superior, transformadas de Laplace, nociones de ecuaciones en derivadas parciales"],
      ["Probabilidad y estadística", "Variables aleatorias, distribuciones habituales, media y varianza, regresión, contrastes de hipótesis"],
      ["Métodos numéricos y variable compleja", "Cálculo de raíces, integración numérica, resolución numérica de ecuaciones diferenciales, funciones analíticas y residuos"],
      ["Razonamiento cuantitativo y lógico", "Aritmética e interpretación de datos, razonamiento lógico y espacial, aptitud verbal"],
      ["Técnica de examen", "Lectura del temario y de los criterios de puntuación, reparto del tiempo, puntuación negativa, práctica con la calculadora y con el manual de referencia"]
    ]
  },
  "ME-902": {
    title: "Preparación de exámenes: mecánica, materiales y diseño",
    summary: "Practica las preguntas de mecánica aplicada y de diseño que se plantean en exámenes como el GATE Mechanical y los exámenes FE y PE Mechanical.",
    prereq: "ME-103, ME-201, ME-205 y ME-301, o los cursos universitarios equivalentes.",
    outcome: "Pruebas parciales cronometradas de cada tema y una hoja de repaso de fórmulas y resultados habituales escrita por ti.",
    modules: [
      ["Mecánica", "Equilibrio, armaduras y bastidores, rozamiento, cinemática y cinética, trabajo-energía e impulso-cantidad de movimiento"],
      ["Resistencia de materiales", "Tensión y deformación, torsión, flexión y cortante, flecha, columnas, recipientes a presión, círculo de Mohr"],
      ["Teoría de máquinas", "Mecanismos, análisis de velocidades y aceleraciones, engranajes y trenes de engranajes, volantes de inercia, reguladores, equilibrado"],
      ["Vibraciones", "Vibraciones libres y forzadas, amortiguamiento, velocidades críticas, aislamiento de vibraciones"],
      ["Diseño de máquinas", "Teorías de fallo, fatiga, uniones atornilladas y soldadas, ejes, rodamientos, engranajes, embragues y frenos"],
      ["Práctica combinada y repaso", "Problemas que combinan varios temas, preguntas de respuesta numérica, errores frecuentes, plan de repaso final"]
    ]
  },
  "ME-903": {
    title: "Preparación de exámenes: ciencias térmicas y de fluidos",
    summary: "Practica las preguntas de termodinámica, mecánica de fluidos y transferencia de calor que más puntos valen en los exámenes competitivos.",
    prereq: "ME-202, ME-203 y ME-302, o los cursos universitarios equivalentes.",
    outcome: "Pruebas parciales cronometradas de cada tema y una hoja de repaso de fórmulas, diagramas y resultados habituales escrita por ti.",
    modules: [
      ["Termodinámica", "Propiedades y procesos, la primera y la segunda ley, entropía, exergía"],
      ["Ciclos de potencia y de refrigeración", "Ciclos Rankine, Otto, Diesel y Brayton, refrigeración por compresión de vapor, psicrometría"],
      ["Mecánica de fluidos", "Estática de fluidos, la ecuación de Bernoulli, análisis de cantidad de movimiento, flujo viscoso en tuberías, capas límite"],
      ["Turbomáquinas", "Triángulos de velocidades, turbinas Pelton, Francis y Kaplan, bombas y compresores centrífugos"],
      ["Transferencia de calor", "Conducción y aletas, correlaciones de convección, intercambio de radiación, análisis de intercambiadores de calor"],
      ["Práctica combinada y repaso", "Problemas que combinan varios temas, uso rápido de tablas y diagramas, errores frecuentes, plan de repaso final"]
    ]
  },
  "ME-904": {
    title: "Preparación de exámenes: fabricación, ingeniería industrial y simulacros",
    summary: "Cubre el temario de producción y de ingeniería industrial, y después haz simulacros de examen completos en condiciones reales.",
    prereq: "ME-204, o el curso universitario equivalente. Cursa antes los cursos ME-901 a ME-903.",
    outcome: "Cinco simulacros de examen completos con análisis de puntuaciones, y un plan de preparación para las últimas semanas antes de tu examen.",
    modules: [
      ["Materiales de ingeniería", "Estructura y propiedades, diagramas de fases, tratamientos térmicos, ensayos mecánicos"],
      ["Fundición, conformado y unión", "Diseño de piezas fundidas y defectos de fundición, cálculos de laminación, forja, extrusión y trabajo de chapa, procesos de soldadura"],
      ["Mecanizado y metrología", "Mecánica del corte, vida de la herramienta y economía del mecanizado, mecanizado no convencional, límites, ajustes y medición"],
      ["Planificación de la producción e investigación operativa", "Previsión, modelos de inventario, programación de la producción, programación lineal, teoría de colas, redes de proyecto (PERT y CPM)"],
      ["Simulacros de examen completos", "Exámenes cronometrados con el formato de tu examen, análisis de puntuaciones, repaso a partir de tu registro de errores"],
      ["Entrevistas y admisiones", "Entrevistas técnicas, solicitudes de admisión a posgrado, cartas de motivación, elección de un programa"]
    ]
  }
});
