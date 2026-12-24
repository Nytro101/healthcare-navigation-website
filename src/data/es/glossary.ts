import type { GlossaryTerm } from '../glossary'

/** Spanish glossary. Same ids and order as `../glossary.ts`. DRAFT: pending review by a qualified translator. */
export const glossary: GlossaryTerm[] = [
  { id: 'referral', term: 'Referencia', definition: 'Una solicitud del consultorio de un médico para que otra oficina o especialista lo atienda.' },
  { id: 'specialist', term: 'Especialista', definition: 'Un médico que se dedica a un área, como el corazón, la piel o los huesos. Muchas veces necesita una referencia para verlo.' },
  { id: 'primary-care', term: 'Atención primaria', definition: 'Su médico o clínica de siempre, para chequeos y atención diaria. Por lo general ellos envían las referencias.' },
  { id: 'prior-authorization', term: 'Autorización previa', definition: 'Cuando su seguro tiene que aprobar un servicio antes de que lo reciba. Por lo general la pide el consultorio de su médico.' },
  { id: 'in-network', term: 'Dentro de la red', definition: 'Médicos y clínicas que tienen contrato con su seguro. Ir dentro de la red por lo general le cuesta menos.' },
  { id: 'copay', term: 'Copago', definition: 'Una cantidad fija que paga por una visita o medicina, como $20, si tiene seguro.' },
  { id: 'deductible', term: 'Deducible', definition: 'Lo que usted paga cada año antes de que su seguro empiece a pagar la mayoría de los servicios.' },
  { id: 'sliding-scale', term: 'Tarifa según ingresos', definition: 'Un precio más bajo si sus ingresos son más bajos. Los centros de salud comunitarios muchas veces la usan.' },
  { id: 'financial-assistance', term: 'Asistencia financiera (atención caritativa)', definition: 'Un programa de un hospital o clínica que baja o elimina facturas a quienes califican. Por lo general hay que solicitarlo.' },
  { id: 'itemized-bill', term: 'Factura detallada', definition: 'Una factura que muestra cada cargo, para que pueda revisar si hay errores.' },
  { id: 'eob', term: 'Explicación de Beneficios (EOB)', definition: 'Un papel de su seguro que muestra lo que pagó. Por lo general dice “Esto no es una factura”.' },
  { id: 'good-faith-estimate', term: 'Estimado de Buena Fe', definition: 'Un estimado por escrito de los costos que puede pedir antes de un servicio programado si no tiene seguro o paga por su cuenta.' },
  { id: 'community-health-center', term: 'Centro de salud comunitario', definition: 'Una clínica que atiende a personas con o sin seguro, por lo general con precios según los ingresos.' },
  { id: 'urgent-care', term: 'Atención urgente', definition: 'Una clínica sin cita para problemas que necesitan atención pronto pero no son emergencias.' },
  { id: 'interpreter', term: 'Intérprete', definition: 'Una persona capacitada que repite lo que se dice en otro idioma, en persona, por teléfono o por video.' },
  { id: 'patient-navigator', term: 'Navegador de pacientes', definition: 'Un empleado cuyo trabajo es ayudar a los pacientes con citas, referencias y papeles.' },
  { id: 'financial-counselor', term: 'Consejero financiero', definition: 'Un empleado del hospital o la clínica que ayuda con facturas, seguros y asistencia financiera.' },
  { id: 'patient-relations', term: 'Relaciones con el paciente', definition: 'La oficina de un hospital o clínica que atiende quejas y problemas con la atención o el servicio.' },
  { id: 'patient-portal', term: 'Portal del paciente', definition: 'El sitio web o la aplicación de una clínica donde puede ver citas, resultados y mensajes.' },
  { id: 'proxy-access', term: 'Acceso de representante', definition: 'Permiso oficial para que un padre o cuidador use el portal de un familiar con su propio usuario.' },
]
