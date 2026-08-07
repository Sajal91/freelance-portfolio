import { Blog } from '@/views/Blog'
import { blogMetadata } from '@/lib/seo'

export const metadata = blogMetadata

export default function BlogPage() {
  return <Blog />
}
