import type { Metadata } from 'next'
import { withSocial } from '@/lib/social'
import LegalPage from '@/components/LegalPage'
import { SITE, whatsappLink } from '@/lib/site'

export const metadata: Metadata = withSocial({
  title: 'Shipping and Delivery Policy',
  description: 'Examstone sells only digital access. Passes and credits are added to your account instantly after payment. Nothing is shipped.',
  alternates: { canonical: '/shipping-policy/' },
}, '/shipping-policy/')

export default function ShippingPolicy() {
  return (
    <LegalPage
      title="Shipping and delivery policy"
      lede="Everything on Examstone is digital. Nothing is shipped: your pass or credits are added to your account as soon as your payment succeeds."
      updated="19 December 2026"
      facts={[
        ['Instant', 'access after a successful payment'],
        ['₹0', 'shipping or delivery charges'],
        ['Online', 'on phone, tablet or computer'],
        ['2 hours', 'to contact us if access is missing'],
      ]}
      sections={[
        {
          id: 'digital',
          h: 'Digital products only',
          body: <p>Examstone, a brand of {SITE.legalName}, sells online access to mock tests, writing practice and AI answer evaluation. We do not sell or ship any physical goods, books or printed material, so no delivery address is needed and no shipping charges apply.</p>,
        },
        {
          id: 'delivery',
          h: 'How your purchase is delivered',
          body: (
            <>
              <p>When your payment succeeds, the pass or credit pack is added to the Examstone account you were signed in to, usually within a few seconds. You also get a payment confirmation and a GST invoice by email.</p>
              <p>Sign in to the Examstone app with the same email or phone number to start using it. The validity of a pass is counted from the moment it is added to your account.</p>
            </>
          ),
        },
        {
          id: 'missing',
          h: 'If you do not see your purchase',
          body: (
            <>
              <p>First, sign out and sign in again, and check that you are using the account you paid from. If the pass is still missing 2 hours after payment, contact us with your payment ID:</p>
              <ul>
                <li>Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
                <li>WhatsApp or call <a href={whatsappLink('Hi, I paid but cannot see my Examstone pass.')}>{SITE.phone}</a></li>
              </ul>
              <p>We will add the purchase to your account or refund the payment in full, as set out in our <a href="/refund-policy/">refund policy</a>.</p>
            </>
          ),
        },
        {
          id: 'requirements',
          h: 'What you need',
          body: <p>A phone, tablet or computer with a recent browser and an internet connection. Examstone works on Android, iPhone, Windows and Mac without installing anything.</p>,
        },
      ]}
    />
  )
}
