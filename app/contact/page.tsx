import { Suspense } from 'react'
import { Contact } from '@/views/Contact'
import { contactMetadata } from '@/lib/seo'

export const metadata = contactMetadata

export default function ContactPage() {
  return (
    <Suspense fallback={null}>
      <Contact />
    </Suspense>
  )
}
