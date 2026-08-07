import { NotFound } from '@/views/NotFound'
import { notFoundMetadata } from '@/lib/seo'

export const metadata = notFoundMetadata

export default function NotFoundPage() {
  return <NotFound />
}
