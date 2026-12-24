import { Mail, Phone } from 'lucide-react'

import { ContactForm } from '@/components/ContactForm'
import { SpotPhone } from '@/components/illustrations'
import { Container, PageHero } from '@/components/section'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { TintCard } from '@/components/visuals'
import { hasContactEmail, site } from '@/config/site'
import { useCopy, type Localized } from '@/i18n/lang'

const copy: Localized<{
  title: string
  intro: string
  email: string
  emailSoon: string
  now: string
  medical: string
  crisis: string
  contact: string
  feedback: string
}> = {
  en: {
    title: 'Write to us',
    intro: 'For organizations, advisors and volunteers. We can’t give medical, legal or immigration advice.',
    email: 'Email',
    emailSoon: 'We’re setting up a monitored email. Until then, the form is a demo.',
    now: 'Need help right now?',
    medical: 'Medical emergency: call',
    crisis: 'Mental health crisis: call or text',
    contact: 'Contact us',
    feedback: 'Website feedback',
  },
  es: {
    title: 'Escríbanos',
    intro: 'Para organizaciones, asesores y voluntarios. No podemos dar consejos médicos, legales ni de inmigración.',
    email: 'Correo',
    emailSoon: 'Estamos preparando un correo atendido. Mientras tanto, el formulario es una demostración.',
    now: '¿Necesita ayuda ahora?',
    medical: 'Emergencia médica: llame al',
    crisis: 'Crisis de salud mental: llame o envíe un texto al',
    contact: 'Contáctenos',
    feedback: 'Comentarios del sitio',
  },
}

export default function Contact() {
  const t = useCopy(copy)
  return (
    <>
      <PageHero title={t.title} intro={t.intro} art={<SpotPhone className="size-48" />} />
      <Container className="grid gap-8 pb-14 lg:grid-cols-[1fr_1.5fr]">
        <div className="space-y-6">
          <TintCard title={t.email} icon={<Mail className="size-5 text-ink" />}>
            {hasContactEmail ? (
              <a href={`mailto:${site.contactEmail}`} className="text-lg font-semibold text-ink underline underline-offset-4">
                {site.contactEmail}
              </a>
            ) : (
              <p className="text-lg text-muted-foreground">{t.emailSoon}</p>
            )}
          </TintCard>
          <TintCard tone="terracotta" title={t.now} icon={<Phone className="size-5 text-ink" />}>
            <p className="text-lg">
              {t.medical}{' '}
              <a href="tel:911" className="font-bold underline">
                911
              </a>
            </p>
            <p className="mt-1 text-lg">
              {t.crisis}{' '}
              <a href="tel:988" className="font-bold underline">
                988
              </a>
            </p>
          </TintCard>
        </div>

        <div className="paper-card p-5 sm:p-8">
          <Tabs defaultValue="contact">
            <TabsList>
              <TabsTrigger value="contact">{t.contact}</TabsTrigger>
              <TabsTrigger value="feedback">{t.feedback}</TabsTrigger>
            </TabsList>
            <TabsContent value="contact">
              <ContactForm kind="contact" />
            </TabsContent>
            <TabsContent value="feedback">
              <ContactForm kind="feedback" />
            </TabsContent>
          </Tabs>
        </div>
      </Container>
    </>
  )
}
