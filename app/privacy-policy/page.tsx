import { PrivacyPolicy } from '@/views/PrivacyPolicy'
import { privacyPolicyMetadata } from '@/lib/seo'

export const metadata = privacyPolicyMetadata

export default function PrivacyPolicyPage() {
  return <PrivacyPolicy />
}
