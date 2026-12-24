import type { Journey } from '../types'

/**
 * Spanish versions of the guides in `../journeys.ts`.
 *
 * DRAFT: this translation has not yet been reviewed by a qualified medical translator.
 * Keep the same slugs, order and number of steps as the English file. When the English
 * changes, update this file in the same commit, and have a qualified translator review it.
 */
export const journeys: Journey[] = [
  {
    slug: 'referral',
    title: 'Me dieron una referencia a un especialista',
    summary: 'Qué pasa después de que el médico dice “le voy a referir”, y cómo asegurarse de que se convierta en una cita.',
    barrier: 'referrals',
    whatThisIs:
      'Una referencia es una solicitud del consultorio de su médico para que otra oficina (un especialista, un laboratorio o un programa) lo atienda. Muchas referencias se pierden entre oficinas, y puede que nadie le llame. Preguntar por ella es normal y esperado.',
    steps: [
      {
        title: 'Antes de salir de la cita, pregunte tres cosas',
        body: 'Pregunte: “¿A dónde va la referencia? ¿Quién la envía? ¿Cuándo debo tener noticias?” Anote el nombre y el teléfono del especialista si se los pueden dar.',
        who: 'Usted',
        timing: 'El mismo día',
      },
      {
        title: 'El consultorio de su médico envía la referencia',
        body: 'El consultorio envía su información al especialista. Algunos seguros también tienen que aprobarla primero. Esto se llama autorización previa.',
        who: 'El consultorio de su médico',
        timing: 'Por lo general, de 1 a 5 días hábiles',
      },
      {
        title: 'La oficina del especialista debe comunicarse con usted',
        body: 'Por lo general llaman para hacer la cita. Conteste llamadas de números desconocidos en estos días o revise su buzón de voz. Algunas oficinas esperan que usted las llame.',
        who: 'La oficina del especialista',
        timing: 'Por lo general, en 1 a 2 semanas',
      },
      {
        title: 'Si nadie llama, llame usted',
        body: 'Llame primero al especialista: “¿Recibieron una referencia para mí?” Si dicen que no, llame al consultorio de su médico y pida que la envíen otra vez y que le digan la fecha en que la enviaron.',
        who: 'Usted',
        timing: 'Después de 1 semana sin llamada',
      },
      {
        title: 'Haga la cita y confírmela',
        body: 'Anote la fecha, la hora, la dirección y qué debe llevar (identificación, tarjeta del seguro, lista de medicinas y el número de referencia si lo hay). Pida intérprete y pregunte por estacionamiento o transporte ahora, no el mismo día.',
        who: 'Usted',
      },
      {
        title: 'Después de la cita, cierre el ciclo',
        body: 'Pida a la oficina del especialista que envíe un informe a su médico de cabecera. Pregunte en las dos oficinas: “¿Cuál es el siguiente paso y quién lo hace?”',
        who: 'La oficina del especialista',
      },
    ],
    ifStuck: [
      'El especialista dice que nunca la recibió: pida al consultorio de su médico la fecha de envío o de fax, y pida que la envíen otra vez mientras usted está en la llamada.',
      'El seguro no la ha aprobado: pregunte al consultorio de su médico: “¿Ya enviaron la autorización previa? ¿Cuál es el número de referencia?”',
      'La espera es muy larga: pida que lo pongan en una lista de cancelaciones, y pregunte a su médico si hay otro especialista que acepte su seguro.',
      'El especialista no acepta su seguro, o usted no tiene seguro: pregunte por una tarifa según ingresos o por el programa de asistencia financiera del hospital antes de hacer la cita.',
    ],
    scripts: [
      {
        situation: 'Para llamar al especialista',
        say: 'Hola, me llamo ___. Mi médico, el Dr. ___, envió una referencia para mí. ¿Pueden revisar si la recibieron? ¿Cuál es el siguiente paso para hacer la cita?',
      },
      {
        situation: 'Para llamar a su médico cuando la referencia parece perdida',
        say: 'El especialista dice que todavía no tiene mi referencia. ¿Me puede decir la fecha en que la enviaron y enviarla otra vez? ¿Me da el número de referencia o de autorización?',
      },
      {
        situation: 'Para pedir más ayuda',
        say: 'Tengo problemas para hacer la cita de esta referencia. ¿Hay un coordinador de referencias o un navegador de pacientes con quien pueda hablar?',
      },
    ],
    rights: [
      'Puede preguntar a dónde y cuándo se envió su referencia.',
      'Puede pedir el nombre y el teléfono del especialista.',
      'Puede pedir un número de referencia o de autorización.',
      'Puede pedir hablar con un coordinador de referencias, un navegador de pacientes o el gerente de la oficina.',
    ],
    terms: ['referral', 'specialist', 'prior-authorization', 'primary-care', 'in-network'],
    resourceCategory: 'Clinics & health centers',
  },

  {
    slug: 'medical-bill',
    title: 'Recibí una factura médica que no puedo pagar',
    summary: 'Cómo revisar una factura, pedir asistencia financiera y hacer un plan de pagos antes de que pase a cobranza.',
    barrier: 'financial',
    whatThisIs:
      'Las facturas médicas muchas veces tienen errores, y muchos hospitales y clínicas tienen programas que bajan o eliminan las facturas de personas con pocos ingresos. Por lo general hay que pedirlo. No ignore la factura, pero tampoco se apure a pagarla.',
    steps: [
      {
        title: 'Vea qué tipo de papel es',
        body: 'Un papel de su seguro que dice “Esto no es una factura” es una Explicación de Beneficios (EOB). Muestra lo que pagó el seguro. La factura real viene del hospital o la clínica.',
        who: 'Usted',
      },
      {
        title: 'Pida una factura detallada',
        body: 'Llame al número de facturación que aparece en la factura y pida una factura detallada. Muestra cada cargo. Busque cosas que no recibió o cargos repetidos.',
        who: 'La clínica o el hospital',
        timing: 'Por lo general llega en 1 a 3 semanas',
      },
      {
        title: 'Pregunte por asistencia financiera antes de pagar',
        body: 'Pregunte: “¿Tienen una política de asistencia financiera o de atención caritativa? ¿Me pueden enviar la solicitud?” Los hospitales sin fines de lucro deben tener una. Pregunte qué papeles necesitan.',
        who: 'Usted',
      },
      {
        title: 'Pida que pausen la factura mientras usted solicita',
        body: 'Pregunte: “¿Pueden poner mi cuenta en espera mientras revisan mi solicitud?” Anote el nombre de la persona y la fecha.',
        who: 'La clínica o el hospital',
      },
      {
        title: 'Si todavía debe dinero, pida un plan de pagos',
        body: 'Pida una cantidad mensual que de verdad pueda pagar. Muchas oficinas ofrecen planes sin intereses. Pida el plan por escrito.',
        who: 'Usted',
      },
    ],
    ifStuck: [
      'Dicen que no hay asistencia financiera: pida hablar con un consejero financiero o un defensor del paciente, y pida la política por escrito.',
      'La factura pasó a cobranza: todavía puede preguntar al hospital por asistencia financiera. Pregunte al hospital, no solo a la agencia de cobranza.',
      'No tenía seguro y recibió una factura mucho más alta que el estimado: pregunte por su derecho a un Estimado de Buena Fe y por el proceso para disputarla.',
    ],
    scripts: [
      {
        situation: 'Para llamar a facturación',
        say: 'Hola, recibí una factura con el número de cuenta ___. ¿Me pueden enviar una factura detallada? También quiero solicitar asistencia financiera. ¿Me envían la solicitud?',
      },
      {
        situation: 'Para pedir que pausen la factura',
        say: 'Estoy solicitando asistencia financiera. ¿Pueden poner mi cuenta en espera hasta que la revisen? ¿Pueden anotarlo en mi cuenta?',
      },
      {
        situation: 'Para hacer un plan de pagos',
        say: 'No puedo pagar todo. ¿Puedo hacer un plan de pagos mensual? Puedo pagar unos $___ al mes.',
      },
    ],
    rights: [
      'Puede pedir una factura detallada.',
      'Puede pedir a un hospital sin fines de lucro su política y solicitud de asistencia financiera.',
      'Si no tiene seguro o paga por su cuenta, puede pedir un Estimado de Buena Fe antes de un servicio programado.',
      'Puede pedir un plan de pagos.',
    ],
    terms: ['itemized-bill', 'eob', 'financial-assistance', 'sliding-scale', 'copay', 'deductible', 'good-faith-estimate'],
    localNotes: [
      {
        text: 'Harris Health (el sistema de salud público del condado de Harris) tiene su propio programa de asistencia financiera para residentes del condado. Confirme las reglas actuales y cómo solicitar antes de compartir esta información.',
        verified: false,
      },
      {
        text: 'Los residentes del condado de Fort Bend (incluida parte de Katy) pueden tener otros programas del condado. Primero confirme en qué condado vive la familia.',
        verified: false,
      },
    ],
    resourceCategory: 'Bills & financial help',
  },

  {
    slug: 'interpreter',
    title: 'Necesito un intérprete',
    summary: 'Cómo pedir ayuda gratuita con el idioma para citas, llamadas y formularios, y qué hacer si le dicen que no.',
    barrier: 'language',
    whatThisIs:
      'Muchas clínicas y hospitales que reciben fondos federales (incluidos Medicare o Medicaid) deben ofrecer ayuda con el idioma sin costo para usted. Puede ser un intérprete en persona, por teléfono o por video. No debería depender de su hijo o de un familiar para interpretar.',
    steps: [
      {
        title: 'Pídalo cuando haga la cita',
        body: 'Diga: “Necesito un intérprete de ___ para mi cita.” Pida que lo anoten en su expediente para no tener que pedirlo cada vez.',
        who: 'Usted',
      },
      {
        title: 'Confírmelo el día anterior',
        body: 'Llame y pregunte: “¿Hay un intérprete programado para mi cita de mañana?”',
        who: 'Usted',
        timing: '1 día antes',
      },
      {
        title: 'Al registrarse, pídalo otra vez',
        body: 'Muestre una tarjeta o diga el nombre de su idioma. Muchas oficinas pueden conectar un intérprete por teléfono o video en pocos minutos.',
        who: 'La clínica o el hospital',
      },
      {
        title: 'Pida papeles en su idioma',
        body: 'Pregunte si los formularios, las instrucciones y los resultados pueden estar en su idioma, o si un intérprete se los puede leer.',
        who: 'Usted',
      },
    ],
    ifStuck: [
      'El personal dice que no tiene intérprete: pida que usen un servicio de intérpretes por teléfono o video.',
      'El personal le pide a su hijo que interprete: puede decir que no y pedir un intérprete profesional.',
      'Todavía se lo niegan: pida hablar con el gerente de la oficina o con relaciones con el paciente. Anote la fecha, la hora y el nombre de la persona.',
    ],
    scripts: [
      {
        situation: 'Al hacer la cita',
        say: 'Necesito un intérprete de español (o de ___) para esta cita. ¿Lo pueden anotar en mi expediente?',
      },
      {
        situation: 'Si el personal dice que no',
        say: 'Necesito un intérprete profesional para entender mi atención. ¿Pueden usar un intérprete por teléfono o video? ¿Puedo hablar con el gerente de la oficina?',
      },
      {
        situation: 'Una tarjeta para mostrar (en inglés)',
        say: 'I speak ___. I need an interpreter, please. I do not want my child or family member to interpret.',
      },
    ],
    rights: [
      'Puede pedir un intérprete profesional.',
      'Puede decir que no a que un niño o familiar interprete.',
      'Puede pedir formularios e instrucciones en su idioma.',
      'Puede pedir hablar con relaciones con el paciente si le niegan la ayuda con el idioma.',
    ],
    terms: ['interpreter', 'patient-relations'],
    resourceCategory: 'Language help',
  },

  {
    slug: 'where-to-go',
    title: '¿A dónde voy para recibir atención?',
    summary: 'La diferencia entre la sala de emergencias, la atención urgente, una clínica regular y un centro de salud comunitario.',
    barrier: 'awareness',
    whatThisIs:
      'Hay distintos lugares para recibir atención. Cuestan diferente y hacen cosas diferentes. Esta guía explica los tipos de lugares. No puede decirle qué es lo correcto para un problema de salud. Si cree que puede ser una emergencia, llame al 911.',
    steps: [
      {
        title: 'Sala de emergencias',
        body: 'Para emergencias, abierta las 24 horas. Las salas de emergencias de los hospitales deben revisar y estabilizar a cualquier persona, aunque no tenga seguro ni dinero. Por lo general es el lugar más caro para lo que no es una emergencia.',
      },
      {
        title: 'Atención urgente',
        body: 'Para problemas que necesitan atención pronto pero no son emergencias, muchas veces con horario de noche y fines de semana. Muchas no atienden a personas sin seguro a menos que paguen al llegar. Llame antes para preguntar el costo.',
      },
      {
        title: 'Una clínica regular (atención primaria)',
        body: 'Un médico o clínica que visita para chequeos y atención continua. Tener una facilita mucho las referencias, los expedientes y el seguimiento. Los pacientes nuevos pueden esperar semanas para la primera cita.',
      },
      {
        title: 'Centro de salud comunitario',
        body: 'Clínicas que atienden a personas con o sin seguro y por lo general cobran según los ingresos. Muchas ofrecen intérpretes, y algunas ayudan con dental, salud mental e inscripción en seguros.',
      },
    ],
    ifStuck: [
      'No tiene una clínica regular: pregunte a un centro de salud comunitario cómo hacerse paciente nuevo y por la tarifa según ingresos.',
      'No consigue cita de paciente nuevo pronto: pida que lo pongan en una lista de cancelaciones y pregunte si atienden sin cita o el mismo día.',
    ],
    scripts: [
      {
        situation: 'Para hacerse paciente nuevo',
        say: 'Hola, quiero hacerme paciente nuevo. ¿Están aceptando pacientes nuevos? ¿Tienen tarifa según ingresos? ¿Qué necesito llevar?',
      },
    ],
    rights: [
      'Puede preguntar el costo antes de una visita que no es de emergencia.',
      'Puede preguntar a un centro de salud comunitario por su tarifa según ingresos.',
    ],
    terms: ['primary-care', 'community-health-center', 'sliding-scale', 'urgent-care'],
    resourceCategory: 'Clinics & health centers',
  },

  {
    slug: 'talking-with-staff',
    title: 'Hablar por teléfono con el personal de la clínica',
    summary: 'Qué anotar en cada llamada, cómo pedir las cosas con claridad y cómo pedir con amabilidad a alguien que pueda ayudar.',
    barrier: 'staff',
    whatThisIs:
      'Mucha de la atención médica pasa por teléfono con el personal de recepción, citas y facturación. Están ocupados y pueden hablar rápido. Estar preparado, anotar todo y saber por quién preguntar hace que las llamadas funcionen mejor.',
    steps: [
      {
        title: 'Antes de llamar',
        body: 'Tenga a la mano: su nombre completo, fecha de nacimiento, tarjeta del seguro (si tiene) y el motivo de su llamada en una oración. Tenga papel y lápiz.',
        who: 'Usted',
      },
      {
        title: 'Anote cada llamada',
        body: 'Fecha y hora, el nombre de la persona, lo que dijo y el siguiente paso. Si le prometen algo, pregunte: “¿Cuándo debo esperarlo?”',
        who: 'Usted',
      },
      {
        title: 'Repita lo que escuchó',
        body: 'Diga: “Entonces el siguiente paso es ___, y usted va a ___ para el ___. ¿Es correcto?” Así se corrigen errores.',
        who: 'Usted',
      },
      {
        title: 'Si no funciona, pida a la persona indicada',
        body: 'Pida con amabilidad un navegador de pacientes, un coordinador de referencias, un consejero financiero o el gerente de la oficina. Ellos resuelven lo que recepción no puede.',
        who: 'Usted',
      },
    ],
    ifStuck: [
      'Hablan muy rápido: “¿Puede hablar más despacio, por favor? Quiero anotarlo.”',
      'No entiende una palabra: “¿Qué significa ___?” Siempre está bien preguntar.',
      'Lo transfieren y se corta la llamada: pida un número directo al empezar la llamada.',
    ],
    scripts: [
      {
        situation: 'Al empezar la llamada',
        say: 'Hola, me llamo ___. Llamo por ___. Antes de empezar, ¿me da su nombre y un número directo por si se corta la llamada?',
      },
      {
        situation: 'Para pedir más ayuda',
        say: 'Gracias por intentarlo. ¿Hay un navegador de pacientes, un consejero financiero o un gerente con quien pueda hablar de esto?',
      },
      {
        situation: 'Al terminar la llamada',
        say: 'Solo para confirmar: el siguiente paso es ___, y debo tener noticias para el ___. ¿Es correcto?',
      },
    ],
    rights: [
      'Puede preguntarle su nombre a cualquier persona.',
      'Puede pedir que hablen más despacio o que expliquen una palabra.',
      'Puede pedir un intérprete por teléfono.',
      'Puede pedir hablar con un supervisor o un navegador de pacientes.',
    ],
    terms: ['patient-navigator', 'patient-relations', 'financial-counselor'],
  },

  {
    slug: 'patient-portal',
    title: 'Crear y usar un portal del paciente',
    summary: 'Cómo entrar al sitio web o la aplicación de su clínica para ver resultados, mensajes y citas, y cómo mantenerlo seguro.',
    barrier: 'access',
    whatThisIs:
      'Un portal del paciente es un sitio web o una aplicación de su clínica u hospital. Ahí puede ver citas, resultados y facturas, y enviar mensajes. Por lo general cada clínica tiene su propio portal, así que puede tener más de uno.',
    steps: [
      {
        title: 'Pida un código de activación',
        body: 'Pregunte al registrarse o por teléfono: “¿Me dan un código para crear mi portal del paciente?” Puede estar en los papeles de su visita.',
        who: 'La clínica o el hospital',
      },
      {
        title: 'Cree su cuenta',
        body: 'Use su propio correo electrónico si puede. Elija una contraseña que solo usted sepa y guárdela en un lugar seguro en casa.',
        who: 'Usted',
      },
      {
        title: 'Conozca los botones principales',
        body: 'Busque: Citas, Mensajes, Resultados, Facturación. Muchos portales se pueden cambiar a español y a otros idiomas en la configuración.',
        who: 'Usted',
      },
      {
        title: 'Para un familiar',
        body: 'Pregunte en la clínica por el “acceso de representante” (proxy access). Permite que un padre o cuidador vea el portal de un familiar con su propio usuario, de forma segura y oficial.',
        who: 'La clínica o el hospital',
      },
    ],
    ifStuck: [
      'No puede entrar: use “Olvidé mi contraseña” o llame al número de ayuda del portal (muchas veces está en la página de inicio).',
      'No encuentra un resultado: los resultados pueden tardar unos días en aparecer. Llame a la clínica si le preocupa.',
      'No tiene correo ni teléfono inteligente: pida a la clínica que le envíe o imprima sus expedientes, o que le explique los resultados por teléfono.',
    ],
    scripts: [
      {
        situation: 'Para pedir acceso',
        say: '¿Me puede ayudar a crear mi portal del paciente? ¿Me da un código de activación?',
      },
      {
        situation: 'Para pedir expedientes',
        say: 'Quiero una copia de mis expedientes de mi visita del ___. ¿Cómo los puedo pedir?',
      },
    ],
    rights: [
      'Puede pedir una copia de sus propios expedientes médicos.',
      'Puede preguntar cómo dar acceso de representante a un familiar.',
      'Nunca comparta la contraseña de su portal, ni siquiera con voluntarios o navegadores. Los voluntarios de CarePath nunca se la pedirán.',
    ],
    terms: ['patient-portal', 'proxy-access'],
  },
]
