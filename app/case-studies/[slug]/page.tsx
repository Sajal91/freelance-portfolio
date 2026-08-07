import { notFound } from 'next/navigation'
import { CaseStudyDetail } from '@/views/CaseStudyDetail'
import { caseStudies, getCaseStudyBySlug } from '@/content/caseStudies'
import { caseStudyMetadata } from '@/lib/seo'

interface PageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }))
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const metadata = caseStudyMetadata(slug)
  if (!metadata) return {}
  return metadata
}

export default async function CaseStudyDetailPage({ params }: PageProps) {
  const { slug } = await params
  const study = getCaseStudyBySlug(slug)
  if (!study) notFound()
  return <CaseStudyDetail study={study} />
}
