import type { Resource, ResourceCategory } from '../types'

/**
 * Spanish text for directory listings, keyed by listing id. Only translatable fields go here;
 * phone numbers, addresses and verification details always come from `../resources.json`.
 * A listing with no entry here is shown in English.
 */
export const resourceText: Record<string, Partial<Pick<Resource, 'name' | 'description' | 'service_area' | 'eligibility' | 'cost'>>> = {
  'sample-community-clinic': {
    name: 'Ejemplo: Centro de Salud Comunitario',
    description: 'Ejemplo de cómo se verá una clínica. No es una organización real.',
    service_area: 'Ejemplo: oeste de Houston',
    eligibility: 'Ejemplo: todas las edades; no se necesita seguro',
    cost: 'Ejemplo: tarifa según ingresos',
  },
  'sample-hospital-financial-help': {
    name: 'Ejemplo: Oficina de Asistencia Financiera de un Hospital',
    description: 'Ejemplo de cómo se verá un programa de asistencia financiera. No es una organización real.',
    service_area: 'Ejemplo: residentes del condado de Harris',
    eligibility: 'Ejemplo: según ingresos; hay que llenar una solicitud',
    cost: 'Solicitar es gratis',
  },
  'sample-language-line': {
    name: 'Ejemplo: Línea para Pedir Intérprete',
    description: 'Ejemplo de cómo se verá un servicio de idiomas. No es una organización real.',
    service_area: 'Ejemplo: zona de Katy',
    eligibility: 'Ejemplo: pacientes de clínicas aliadas',
    cost: 'Gratis',
  },
  'sample-rides': {
    name: 'Ejemplo: Programa de Transporte a Citas',
    description: 'Ejemplo de cómo se verá un programa de transporte. No es una organización real.',
    service_area: 'Ejemplo: condados de Harris y Fort Bend',
    eligibility: 'Ejemplo: miembros de Medicaid; reservar con 2 días hábiles',
    cost: 'Ejemplo: gratis para miembros que califican',
  },
  'sample-enrollment': {
    name: 'Ejemplo: Ayudantes de Inscripción en Seguros',
    description: 'Ejemplo de cómo se verá un servicio de ayuda con la inscripción. No es una organización real.',
    service_area: 'Ejemplo: área de Houston',
    eligibility: 'Ejemplo: cualquier persona',
    cost: 'Gratis',
  },
  'sample-food': {
    name: 'Ejemplo: Banco de Comida con Ayuda de Salud',
    description: 'Ejemplo de cómo se verá un programa de necesidades básicas. No es una organización real.',
    service_area: 'Ejemplo: Katy',
    eligibility: 'Ejemplo: se atiende sin cita',
    cost: 'Gratis',
  },
}

export const categoryLabels: Record<ResourceCategory, string> = {
  'Clinics & health centers': 'Clínicas y centros de salud',
  'Bills & financial help': 'Facturas y ayuda financiera',
  'Language help': 'Ayuda con el idioma',
  Transportation: 'Transporte',
  'Insurance & enrollment help': 'Ayuda con seguros e inscripción',
  'Food & basic needs': 'Comida y necesidades básicas',
}

export const languageLabels: Record<string, string> = {
  English: 'Inglés',
  Spanish: 'Español',
  Vietnamese: 'Vietnamita',
  Arabic: 'Árabe',
  Dari: 'Darí',
  Pashto: 'Pastún',
  Swahili: 'Suajili',
  Chinese: 'Chino',
}

export const barrierLabels = {
  awareness: 'Saber cómo funciona el sistema',
  financial: 'Costos y facturas',
  staff: 'Hablar con el personal',
  language: 'Idioma',
  referrals: 'Referencias y seguimiento',
  access: 'Portales y papeles',
} as const
