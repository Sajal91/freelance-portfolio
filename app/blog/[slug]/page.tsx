import { notFound } from 'next/navigation'
import { BlogPost } from '@/views/BlogPost'
import { blogPosts, getBlogPostBySlug } from '@/content/blog'
import { blogPostMetadata } from '@/lib/seo'

interface PageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const metadata = blogPostMetadata(slug)
  if (!metadata) return {}
  return metadata
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)
  if (!post) notFound()
  return <BlogPost post={post} />
}
