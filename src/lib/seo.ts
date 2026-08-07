import type { Metadata } from 'next'
import { aboutPage } from '@/content/about'
import { blogPage, blogPosts, getBlogPostBySlug } from '@/content/blog'
import { caseStudies, caseStudiesPage, getCaseStudyBySlug } from '@/content/caseStudies'
import { contactPage } from '@/content/contact'
import { privacyPolicyPage } from '@/content/privacyPolicy'
import { servicesPage } from '@/content/services'
import { siteConfig } from '@/content/site'

const defaultDescription =
  'The Automation Hub - full-stack development and AI automation for Indian startups and MSMEs. Custom web apps, dashboards, and workflow systems - based in India, priced in INR.'

const notFoundDescription =
  'The page you requested could not be found on The Automation Hub. Browse our services, case studies, or contact us for help.'

/** Build Next.js Metadata for a pathname */
export function buildPageMetadata(pathname: string, overrides?: {
  title: string
  description: string
}): Metadata {
  const canonicalPath = pathname === '/' ? '/' : pathname
  const canonical = `${siteConfig.url}${canonicalPath}`
  const title = overrides?.title
  const description = overrides?.description

  if (!title || !description) {
    throw new Error(`Missing SEO overrides for ${pathname}`)
  }

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: siteConfig.name,
      type: 'website',
    },
  }
}

export const homeMetadata = buildPageMetadata('/', {
  title: `${siteConfig.name} - ${siteConfig.tagline} for Indian Businesses`,
  description: defaultDescription,
})

export const aboutMetadata = buildPageMetadata('/about', {
  title: `${aboutPage.headline} | ${siteConfig.name}`,
  description: aboutPage.subheadline,
})

export const servicesMetadata = buildPageMetadata('/services', {
  title: `${servicesPage.headline} | ${siteConfig.name}`,
  description: servicesPage.subheadline,
})

export const caseStudiesMetadata = buildPageMetadata('/case-studies', {
  title: `${caseStudiesPage.headline} | ${siteConfig.name}`,
  description: caseStudiesPage.subheadline,
})

export const blogMetadata = buildPageMetadata('/blog', {
  title: `${blogPage.headline} | ${siteConfig.name}`,
  description: blogPage.subheadline,
})

export const contactMetadata = buildPageMetadata('/contact', {
  title: `${contactPage.headline} | ${siteConfig.name}`,
  description: contactPage.subheadline,
})

export const privacyPolicyMetadata = buildPageMetadata('/privacy-policy', {
  title: `${privacyPolicyPage.headline} | ${siteConfig.name}`,
  description: privacyPolicyPage.subheadline,
})

export function caseStudyMetadata(slug: string): Metadata | null {
  const study = getCaseStudyBySlug(slug)
  if (!study) return null
  return buildPageMetadata(`/case-studies/${slug}`, {
    title: `${study.title} | ${siteConfig.name}`,
    description: study.summary,
  })
}

export function blogPostMetadata(slug: string): Metadata | null {
  const post = getBlogPostBySlug(slug)
  if (!post) return null
  return buildPageMetadata(`/blog/${slug}`, {
    title: `${post.title} | ${siteConfig.name}`,
    description: post.excerpt,
  })
}

export const notFoundMetadata: Metadata = {
  title: `Page Not Found | ${siteConfig.name}`,
  description: notFoundDescription,
  robots: { index: false, follow: false },
}

/** Known static routes for sitemap */
export const staticRoutes = [
  '/',
  '/about',
  '/services',
  '/case-studies',
  '/blog',
  '/contact',
  '/privacy-policy',
  ...caseStudies.map((study) => `/case-studies/${study.slug}`),
  ...blogPosts.map((post) => `/blog/${post.slug}`),
]
