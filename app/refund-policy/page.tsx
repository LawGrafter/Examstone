import type { Metadata } from 'next'
import { withSocial } from '@/lib/social'
import LegalPage from '@/components/LegalPage'
import { SITE, whatsappLink } from '@/lib/site'
import { GATEWAY_FEE_PERCENT } from '@/lib/exams'

export const metadata: Metadata = withSocial({
  title: 'Refund and Cancellation Policy',
  description: `Examstone refund policy: ask within 24 hours of payment, refund started within 24 to 48 hours, ${GATEWAY_FEE_PERCENT}% payment charge deducted.`,
  alternates: { canonical: '/refund-policy/' },
}, '/refund-policy/')

export default function RefundPolicy() {
  return (
    <LegalPage
      title="Refund and cancellation policy"
      lede={`If a pass is not right for you, ask for a refund within 24 hours of paying. We start the refund within 24 to 48 hours, minus a ${GATEWAY_FEE_PERCENT}% payment charge.`}
      updated="19 December 2026"
      facts={[
        ['24 hours', 'to ask for a refund after payment'],
        ['24 to 48 hours', 'for us to start the refund'],
        [`${GATEWAY_FEE_PERCENT}%`, 'payment gateway charge deducted'],
        ['No auto-renewal', 'passes never charge you again'],
      ]}
      sections={[
        {
          id: 'scope',
          h: 'What this policy covers',
          body: (
            <p>This policy applies to every paid product on Examstone, including exam passes and AI evaluation credit packs, bought on examstone.com or in the Examstone app. Examstone is a brand of {SITE.legalName}, and all payments are received by {SITE.legalName}.</p>
          ),
        },
        {
          id: 'eligibility',
          h: 'When you can get a refund',
          body: (
            <>
              <p>You can ask for a refund of any purchase within <strong>24 hours</strong> of a successful payment. The 24 hours are counted from the time shown on your payment receipt.</p>
              <p>After 24 hours, purchases are not refundable, because the pass gives immediate access to all its content.</p>
              <p>If you were charged twice for the same purchase, or charged but did not get access, the extra or failed payment is refunded in full, with no deduction, whenever you report it.</p>
            </>
          ),
        },
        {
          id: 'how',
          h: 'How to ask for a refund',
          body: (
            <>
              <p>Send us your registered email or phone number and the payment ID or order ID from your receipt, using any of these:</p>
              <ul>
                <li>Email <a href={`mailto:${SITE.email}?subject=Refund%20request`}>{SITE.email}</a> with the subject &ldquo;Refund request&rdquo;</li>
                <li>WhatsApp <a href={whatsappLink('Hi, I would like a refund for my Examstone purchase.')}>{SITE.phone}</a></li>
              </ul>
              <p>We confirm that we have received your request by the same channel.</p>
            </>
          ),
        },
        {
          id: 'amount',
          h: 'How much is refunded',
          body: (
            <p>We refund the amount you paid minus a <strong>{GATEWAY_FEE_PERCENT}% charge</strong>, which covers the fee the payment gateway keeps on every transaction. For example, on a ₹499 pass the refund is ₹489.02. The deduction does not apply to double or failed payments.</p>
          ),
        },
        {
          id: 'timeline',
          h: 'When the money reaches you',
          body: (
            <>
              <p>We start the refund within <strong>24 to 48 hours</strong> of receiving a valid request. The money goes back to the same account, card or UPI ID you paid with; we cannot send it anywhere else.</p>
              <p>After we start it, your bank or card company usually takes 5 to 7 working days to show it in your account. If it has not arrived after 7 working days, write to us and we will share the refund reference number with you.</p>
            </>
          ),
        },
        {
          id: 'access',
          h: 'What happens to your access',
          body: <p>When a refund is started, the pass or credits from that purchase are removed from your account. Your account itself, your free features and any other purchases stay as they are.</p>,
        },
        {
          id: 'cancel',
          h: 'Cancellation',
          body: <p>Passes are one-time payments for a fixed period and do not renew, so there is nothing to cancel. Your access simply ends when the period ends. You can ask us to close your account at any time.</p>,
        },
        {
          id: 'misuse',
          h: 'Fair use',
          body: <p>We may refuse a refund if the same person repeatedly buys and refunds passes, or if an account is used in breach of our <a href="/terms/">terms and conditions</a>, for example by sharing it or copying content.</p>,
        },
        {
          id: 'contact',
          h: 'Questions',
          body: <p>Write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or call or WhatsApp <a href={`tel:+${SITE.phoneRaw}`}>{SITE.phone}</a>. See our <a href="/contact/">contact page</a> for details.</p>,
        },
      ]}
    />
  )
}
