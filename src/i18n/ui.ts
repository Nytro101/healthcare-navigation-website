import type { Localized } from './lang'

/**
 * Words used across the whole site (menus, buttons, footer). Page-specific copy lives
 * at the top of each page file in the same `{ en, es }` shape.
 * Spanish is a DRAFT pending review by a qualified translator.
 */
const en = {
  skip: 'Skip to content',
  nav: {
    home: 'Home',
    guides: 'Guides',
    resources: 'Resources',
    organizations: 'For organizations',
    involved: 'Get involved',
    about: 'About',
    contact: 'Contact',
  },
  search: 'Search',
  contactUs: 'Contact us',
  openMenu: 'Open menu',
  menu: 'Menu',
  language: 'Language',
  switchTo: 'Español',
  switchToLabel: 'Ver en español',
  emergency: { medical: 'Medical emergency? Call', crisis: 'Mental health crisis? Call or text' },
  footer: {
    about: 'A student-led project in Houston and Katy, Texas, helping healthcare referrals turn into real appointments.',
    emailSoon: 'A monitored contact email is being set up.',
    email: 'Email',
    pages: 'Pages',
    privacy: 'Privacy',
    privacyText: 'No cookies, analytics or tracking. Nothing you choose on this site is saved or sent.',
    translation: 'Translation',
    translationText: 'Spanish pages are a draft and are being reviewed by a qualified translator.',
    rights: 'A student-led project in development.',
    notAdvice: 'Nonmedical information only. Not medical, legal, or immigration advice.',
  },
  common: {
    readGuide: 'Open guide',
    allGuides: 'All guides',
    print: 'Print',
    copy: 'Copy',
    copied: 'Copied',
    share: 'Share',
    who: 'Who',
    when: 'When',
    back: 'Back',
    step: 'Step',
    of: 'of',
  },
  search_: {
    placeholder: 'Search guides and words…',
    guides: 'Guides',
    pages: 'Pages',
    words: 'Words',
    none: 'Nothing found. Try another word.',
    close: 'Close search',
    hint: 'Use the arrow keys, then Enter.',
  },
}

const es: typeof en = {
  skip: 'Saltar al contenido',
  nav: {
    home: 'Inicio',
    guides: 'Guías',
    resources: 'Recursos',
    organizations: 'Para organizaciones',
    involved: 'Participe',
    about: 'Nosotros',
    contact: 'Contacto',
  },
  search: 'Buscar',
  contactUs: 'Contáctenos',
  openMenu: 'Abrir menú',
  menu: 'Menú',
  language: 'Idioma',
  switchTo: 'English',
  switchToLabel: 'View in English',
  emergency: { medical: '¿Emergencia médica? Llame al', crisis: '¿Crisis de salud mental? Llame o envíe un texto al' },
  footer: {
    about: 'Un proyecto dirigido por estudiantes en Houston y Katy, Texas, para que las referencias médicas se conviertan en citas reales.',
    emailSoon: 'Estamos preparando un correo de contacto que alguien revise.',
    email: 'Correo',
    pages: 'Páginas',
    privacy: 'Privacidad',
    privacyText: 'Sin cookies, análisis ni rastreo. Nada de lo que elija en este sitio se guarda ni se envía.',
    translation: 'Traducción',
    translationText: 'Las páginas en español son un borrador y un traductor calificado las está revisando.',
    rights: 'Un proyecto estudiantil en desarrollo.',
    notAdvice: 'Solo información no médica. No es consejo médico, legal ni de inmigración.',
  },
  common: {
    readGuide: 'Abrir guía',
    allGuides: 'Todas las guías',
    print: 'Imprimir',
    copy: 'Copiar',
    copied: 'Copiado',
    share: 'Compartir',
    who: 'Quién',
    when: 'Cuándo',
    back: 'Atrás',
    step: 'Paso',
    of: 'de',
  },
  search_: {
    placeholder: 'Buscar guías y palabras…',
    guides: 'Guías',
    pages: 'Páginas',
    words: 'Palabras',
    none: 'No encontramos nada. Pruebe otra palabra.',
    close: 'Cerrar búsqueda',
    hint: 'Use las flechas y luego Enter.',
  },
}

export type UiCopy = typeof en
export const ui: Localized<UiCopy> = { en, es }
