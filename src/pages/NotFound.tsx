import { Link } from 'react-router-dom'

import { SpotReferral } from '@/components/illustrations'
import { Container } from '@/components/section'
import { Button } from '@/components/ui/button'
import { useCopy, type Localized } from '@/i18n/lang'

const copy: Localized<{ title: string; line: string; home: string }> = {
  en: { title: 'This page doesn’t exist', line: 'The link may be old or mistyped.', home: 'Go to the home page' },
  es: { title: 'Esta página no existe', line: 'El enlace puede ser viejo o estar mal escrito.', home: 'Ir a la página principal' },
}

export default function NotFound() {
  const t = useCopy(copy)
  return (
    <Container className="flex flex-col items-center py-24 text-center">
      <SpotReferral className="size-32" />
      <h1 className="mt-6 text-[clamp(2.4rem,5vw,3.6rem)]">{t.title}</h1>
      <p className="mt-3 text-lg text-muted-foreground">{t.line}</p>
      <Button asChild size="lg" className="mt-8">
        <Link to="/">{t.home}</Link>
      </Button>
    </Container>
  )
}
