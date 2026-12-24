import type * as en from '../content'

/** Spanish versions of `../content.ts`. Same shape and order. DRAFT: pending review by a qualified translator. */

export const followUpProtocol: typeof en.followUpProtocol = [
  {
    when: 'Día 0',
    title: 'Presentación por una organización',
    body: 'Un aliado nos presenta a una familia, que acepta el seguimiento.',
  },
  {
    when: 'Día 0',
    title: 'Hacemos un plan juntos',
    body: 'Acordamos el siguiente paso y cómo mantenernos en contacto.',
  },
  {
    when: 'Día 2',
    title: 'Primera llamada de seguimiento',
    body: '¿Llamó la oficina? Ayudamos si algo se atora.',
  },
  {
    when: 'Día 7',
    title: 'Revisión de una semana',
    body: '¿Hay fecha? ¿Intérprete o transporte?',
  },
  {
    when: 'Después de la cita',
    title: 'Confirmamos la conexión',
    body: '¿Ocurrió la cita? Anotamos el resultado.',
  },
]

export const connectedDefinition: typeof en.connectedDefinition = [
  'Una cita confirmada que de verdad se hizo',
  'Un intérprete que de verdad se proporcionó',
  'Una solicitud de asistencia financiera que de verdad se envió',
  'Un transporte que de verdad se reservó para una cita',
]

export const statusBoard: typeof en.statusBoard = {
  now: {
    title: 'Disponible ahora',
    items: [
      'Guías paso a paso y guiones para llamar que cualquiera puede usar o imprimir',
      'Un glosario de palabras de salud en lenguaje sencillo',
      'Un directorio de recursos (con ejemplos mientras verificamos los reales)',
    ],
  },
  developing: {
    title: 'En desarrollo',
    items: [
      'Un piloto pequeño y supervisado (3 a 5 familias) con una organización aliada',
      'Llamadas de seguimiento de referencias, con supervisión de adultos',
      'Los primeros 5 a 10 recursos verificados en Houston y Katy',
    ],
  },
  future: {
    title: 'Planes futuros',
    items: [
      'Apoyo individual, solo cuando haya supervisión, capacitación y reglas de privacidad',
      'Guías traducidas y revisadas por traductores calificados',
      'Compartir lo que aprendamos sobre dónde se pierden las referencias',
    ],
  },
}

export const whatWeDontDo: typeof en.whatWeDontDo = [
  'Diagnosticar, dar consejos médicos o decir si algo es una emergencia',
  'Decidir si alguien califica para seguro, Medicaid o ayuda financiera',
  'Dar consejos de inmigración o legales',
  'Entrar a portales o cuentas de las familias, o pedir contraseñas',
  'Recopilar datos médicos, fechas de nacimiento o números de identificación en este sitio',
  'Reemplazar al personal, los trabajadores sociales o los navegadores que las familias ya tienen',
]

export const volunteerRoles: typeof en.volunteerRoles = [
  {
    title: 'Alcance comunitario',
    body: 'Ayude a crear relaciones con organizaciones aliadas. Asista a eventos con un adulto responsable y escuche primero.',
  },
  {
    title: 'Verificación de recursos',
    body: 'Llame a organizaciones para confirmar horarios, requisitos, costos e idiomas, y anote la fecha en que lo revisó.',
  },
  {
    title: 'Sitio web y guías',
    body: 'Mantenga el sitio correcto y fácil de usar. Ayude a convertir las guías en hojas para imprimir y para el celular.',
  },
  {
    title: 'Traducción (solo calificados)',
    body: 'Traductores calificados y con fluidez ayudan a traducir las guías. Una segunda persona calificada revisa cada traducción antes de publicarla.',
  },
  {
    title: 'Coordinación del piloto',
    body: 'Ayude a programar las llamadas de seguimiento y a mantener al día el registro, con supervisión de adultos.',
  },
  {
    title: 'Investigación comunitaria',
    body: 'Ayude a resumir lo que aprendemos de las organizaciones sobre dónde se pierden las referencias, sin datos personales.',
  },
]

export const volunteerLimits: typeof en.volunteerLimits = {
  can: [
    'Compartir las guías y los guiones de CarePath',
    'Ayudar a una familia a preparar preguntas antes de una llamada',
    'Hacer llamadas de seguimiento en el horario acordado con la organización',
    'Ayudar a buscar y verificar información general de recursos',
  ],
  mustHandOff: [
    'Cualquier pregunta de salud o síntoma: a la clínica de la familia (o al 911 / 988 en una emergencia)',
    'Preguntas de seguro, requisitos o legales: al personal de la organización',
    'Cualquier señal de peligro, abuso o crisis: avise de inmediato a su supervisor adulto',
  ],
  never: [
    'Entrar al portal o las cuentas de una familia, o pedir contraseñas',
    'Anotar diagnósticos, fechas de nacimiento o números de identificación o de seguro',
    'Guardar información de las familias en teléfonos o cuentas personales',
    'Prometer que alguien va a calificar para un programa',
  ],
}
