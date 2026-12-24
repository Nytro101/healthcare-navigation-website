import type { Topic } from '../topics'

/** Spanish quick-guide topics. Same ids and order as `../topics.ts`. DRAFT: pending review by a qualified translator. */
export const topics: Topic[] = [
  {
    id: 'start',
    label: 'No sé por dónde empezar',
    hint: 'Un primer paso sencillo',
    questions: [
      '¿Tengo una clínica o un médico de siempre? Si no, ¿cómo me hago paciente nuevo en algún lugar?',
      '¿Tengo seguro, Medicaid, CHIP o nada? (Una clínica o un ayudante de inscripción le puede ayudar a revisarlo.)',
      '¿Qué es lo primero en lo que necesito ayuda: una cita, una factura, una referencia o ayuda con el idioma?',
      '¿Hay un navegador de pacientes o un trabajador social en mi clínica a quien pueda preguntar?',
    ],
    journey: 'where-to-go',
    resourceCategory: 'Clinics & health centers',
  },
  {
    id: 'referral',
    label: 'Referencias y especialistas',
    hint: 'Convertir una referencia en una cita',
    questions: [
      '¿A dónde se envió mi referencia y en qué fecha?',
      '¿Quién tiene que llamar a quién para hacer la cita?',
      '¿Se necesita aprobación del seguro (autorización previa)? ¿Ya la enviaron?',
      '¿A quién llamo si no tengo noticias en una semana?',
    ],
    journey: 'referral',
    resourceCategory: 'Clinics & health centers',
  },
  {
    id: 'costs',
    label: 'Facturas y costos',
    hint: 'Ayuda financiera y planes de pago',
    questions: [
      '¿Ofrecen tarifa según ingresos o asistencia financiera? ¿Cómo la solicito?',
      '¿Me pueden dar una factura detallada?',
      '¿Pueden poner mi factura en espera mientras solicito ayuda?',
      '¿Puedo hacer un plan de pagos que pueda pagar?',
    ],
    journey: 'medical-bill',
    resourceCategory: 'Bills & financial help',
  },
  {
    id: 'language',
    label: 'Ayuda con el idioma',
    hint: 'Intérpretes gratis y formularios traducidos',
    questions: [
      '¿Me pueden dar un intérprete profesional sin costo?',
      '¿Pueden anotar mi idioma en mi expediente para que esté listo cada vez?',
      '¿Me pueden dar formularios e instrucciones en mi idioma?',
      '¿Con quién hablo si no me dan ayuda con el idioma?',
    ],
    journey: 'interpreter',
    resourceCategory: 'Language help',
  },
  {
    id: 'staff',
    label: 'Hablar con el personal',
    hint: 'Llamadas y cómo pedir ayuda',
    questions: [
      '¿Me da su nombre y un número de teléfono directo?',
      '¿Puede hablar más despacio para que lo anote?',
      '¿Cuál es el siguiente paso y quién lo hace?',
      '¿Hay un navegador de pacientes o un gerente con quien pueda hablar?',
    ],
    journey: 'talking-with-staff',
  },
  {
    id: 'transport',
    label: 'Llegar a las citas',
    hint: 'Transporte y viajes',
    questions: [
      '¿Mi seguro o plan de Medicaid ofrece transporte gratis a las citas? ¿Con cuánto tiempo hay que pedirlo?',
      '¿La clínica está cerca de una parada de autobús o tren?',
      '¿Hay estacionamiento gratis o barato?',
      '¿Se puede hacer esta cita por teléfono o video?',
    ],
    resourceCategory: 'Transportation',
  },
  {
    id: 'portal',
    label: 'Papeles y portales del paciente',
    hint: 'Formularios, expedientes y cuentas en línea',
    questions: [
      '¿Qué papeles o identificación debo llevar?',
      '¿Puedo llenar los formularios antes de la visita, o recibir ayuda con ellos?',
      '¿Cómo creo mi portal del paciente? ¿Me dan un código de activación?',
      '¿Cómo puede un familiar tener su propio acceso oficial (acceso de representante)?',
    ],
    journey: 'patient-portal',
  },
]
