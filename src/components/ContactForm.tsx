import { useId, useState, type FormEvent } from 'react'
import { Lock, Send } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { NativeSelect } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { hasContactEmail, site } from '@/config/site'
import { useCopy, type Localized } from '@/i18n/lang'

interface FormCopy {
  privacy: string
  topicContact: string
  topicFeedback: string
  choose: string
  contactOptions: string[]
  feedbackOptions: string[]
  message: string
  optional: string
  placeholderContact: string
  placeholderFeedback: string
  send: string
  demo: string
  needTopic: string
  demoStatus: string
  opened: string
}

const copy: Localized<FormCopy> = {
  en: {
    privacy: 'Please don’t include symptoms, medical records, ID or insurance numbers, or immigration details.',
    topicContact: 'I’m writing about',
    topicFeedback: 'My feedback is about',
    choose: 'Choose one',
    contactOptions: ['Partnering (community organization)', 'Volunteering', 'Being an adult advisor', 'Something else'],
    feedbackOptions: ['Hard to understand', 'Wrong or out of date', 'A resource to check', 'Accessibility', 'Spanish translation', 'Other'],
    message: 'Message',
    optional: '(optional)',
    placeholderContact: 'Who you are and how we can help.',
    placeholderFeedback: 'Which page, and what was the problem?',
    send: 'Write email',
    demo: 'Try the form (demo)',
    needTopic: 'Please choose a topic first.',
    demoStatus: 'Demo only: nothing was sent or saved. Our contact email isn’t set up yet.',
    opened: 'Your email app should open. Nothing is sent until you press send there.',
  },
  es: {
    privacy: 'Por favor no incluya síntomas, expedientes médicos, números de identificación o de seguro, ni datos de inmigración.',
    topicContact: 'Le escribo sobre',
    topicFeedback: 'Mi comentario es sobre',
    choose: 'Elija una opción',
    contactOptions: ['Una alianza (organización comunitaria)', 'Ser voluntario', 'Ser asesor adulto', 'Otra cosa'],
    feedbackOptions: ['Difícil de entender', 'Incorrecto o desactualizado', 'Un recurso para revisar', 'Accesibilidad', 'La traducción al español', 'Otro'],
    message: 'Mensaje',
    optional: '(opcional)',
    placeholderContact: 'Quién es usted y cómo podemos ayudar.',
    placeholderFeedback: '¿Qué página, y cuál fue el problema?',
    send: 'Escribir correo',
    demo: 'Probar el formulario (demostración)',
    needTopic: 'Primero elija un tema.',
    demoStatus: 'Solo demostración: no se envió ni guardó nada. Todavía no tenemos correo de contacto.',
    opened: 'Debe abrirse su aplicación de correo. No se envía nada hasta que usted lo envíe ahí.',
  },
}

/**
 * This form never sends data to a server.
 * - If `site.contactEmail` is set, it opens the visitor's own email app with the message filled in.
 * - If not, it stays in demo mode and says so clearly.
 */
export function ContactForm({ kind }: { kind: 'contact' | 'feedback' }) {
  const t = useCopy(copy)
  const id = useId()
  const [status, setStatus] = useState('')
  const options = kind === 'contact' ? t.contactOptions : t.feedbackOptions

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const topic = String(data.get('topic') || '')
    const message = String(data.get('message') || '')
    if (!topic) return setStatus(t.needTopic)
    if (!hasContactEmail) return setStatus(t.demoStatus)
    const subject = `[CarePath ${kind === 'contact' ? 'contact' : 'website feedback'}] ${topic}`
    window.location.href = `mailto:${site.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`
    setStatus(t.opened)
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <p className="flex gap-3 rounded-2xl bg-amber-soft p-4 text-ink">
        <Lock aria-hidden="true" className="mt-1 size-5 shrink-0" />
        {t.privacy}
      </p>
      <div className="space-y-2">
        <Label htmlFor={`${id}-topic`}>{kind === 'contact' ? t.topicContact : t.topicFeedback}</Label>
        <NativeSelect id={`${id}-topic`} name="topic" defaultValue="">
          <option value="" disabled>
            {t.choose}
          </option>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </NativeSelect>
      </div>
      <div className="space-y-2">
        <Label htmlFor={`${id}-message`}>
          {t.message} <span className="font-normal text-muted-foreground">{t.optional}</span>
        </Label>
        <Textarea
          id={`${id}-message`}
          name="message"
          rows={5}
          maxLength={1000}
          placeholder={kind === 'contact' ? t.placeholderContact : t.placeholderFeedback}
        />
      </div>
      <Button type="submit" size="lg">
        <Send aria-hidden="true" /> {hasContactEmail ? t.send : t.demo}
      </Button>
      <p role="status" className="min-h-7 font-semibold text-sage-text">
        {status}
      </p>
    </form>
  )
}
