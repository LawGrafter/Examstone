import type { Metadata } from 'next'
import { withSocial } from '@/lib/social'
import LegalPage from '@/components/LegalPage'
import { SITE } from '@/lib/site'
import { GATEWAY_FEE_PERCENT } from '@/lib/exams'

export const metadata: Metadata = withSocial({
  title: 'Terms and Conditions',
  description: 'The terms for using Examstone, a brand of Atvicon Technologies: accounts, passes, payments, AI evaluation, acceptable use and liability.',
  alternates: { canonical: '/terms/' },
}, '/terms/')

export default function Terms() {
  return (
    <LegalPage
      title="Terms and conditions"
      lede="The rules for using examstone.com and the Examstone app. By creating an account or buying a pass, you agree to them."
      updated="19 December 2026"
      facts={[
        ['One person', 'per account, no sharing'],
        ['One-time', 'payments, no auto-renewal'],
        ['Practice only', 'AI marks are not official results'],
        ['Indian law', 'governs these terms'],
      ]}
      sections={[
        {
          id: 'about',
          h: 'About these terms',
          body: <p>Examstone is owned and run by <strong>{SITE.legalName}</strong> (GSTIN {SITE.gstin}), a proprietorship in India. These terms are an agreement between you and {SITE.legalName}. Our <a href="/privacy-policy/">privacy policy</a>, <a href="/refund-policy/">refund policy</a> and <a href="/shipping-policy/">delivery policy</a> form part of them.</p>,
        },
        {
          id: 'service',
          h: 'What Examstone provides',
          body: (
            <>
              <p>Examstone is an online practice platform for court and government recruitment exams. It offers mock tests, writing practice for descriptive papers, AI evaluation of written answers, and progress reports.</p>
              <p>Examstone is <strong>independent</strong>. It is not connected with, approved by or acting for any High Court, recruitment board or exam conducting body. Exam names are used only to describe what our practice covers. Always check dates, syllabus and rules in the official notification.</p>
            </>
          ),
        },
        {
          id: 'account',
          h: 'Your account',
          body: (
            <ul>
              <li>You must give correct details when you register, and keep them up to date.</li>
              <li>An account is for one person only. Do not share your login or let others use your pass.</li>
              <li>Keep your password private. You are responsible for activity on your account.</li>
              <li>If you are under 18, use Examstone only with a parent&apos;s or guardian&apos;s consent.</li>
            </ul>
          ),
        },
        {
          id: 'payments',
          h: 'Passes, prices and payment',
          body: (
            <>
              <p>Prices are shown in Indian rupees on our website and in the app before you pay. A pass gives access to the content listed for it for the period you choose, counted from when it is added to your account. Passes and credit packs are one-time payments and do not renew automatically.</p>
              <p>Payments are processed by Razorpay. A payment gateway charge of {GATEWAY_FEE_PERCENT}% may be added at checkout. A GST invoice is issued by {SITE.legalName} for every purchase. Coupon discounts apply only as stated in the app and cannot be exchanged for cash.</p>
              <p>We may change prices or plans for future purchases. A change never affects a pass you have already bought.</p>
            </>
          ),
        },
        {
          id: 'refunds',
          h: 'Refunds',
          body: <p>You can ask for a refund within 24 hours of payment. We start eligible refunds within 24 to 48 hours, minus a {GATEWAY_FEE_PERCENT}% payment charge. The full rules are in our <a href="/refund-policy/">refund and cancellation policy</a>.</p>,
        },
        {
          id: 'ai',
          h: 'AI evaluation',
          body: <p>Written answers are marked by an AI system against the marking scheme of the exam you choose. The marks and feedback are a practice guide to help you improve. They are not official results and do not predict your actual exam score. The AI can make mistakes, so use its feedback alongside your own judgement.</p>,
        },
        {
          id: 'use',
          h: 'Acceptable use',
          body: (
            <>
              <p>You agree not to:</p>
              <ul>
                <li>copy, download, record, sell or share our questions, passages, model answers or feedback;</li>
                <li>share your account, or create accounts to get free features again and again;</li>
                <li>use bots, scripts or other tools to access the service, or try to break its security;</li>
                <li>submit anything unlawful, abusive or that infringes someone else&apos;s rights.</li>
              </ul>
              <p>We may suspend or close an account that breaks these rules, without a refund.</p>
            </>
          ),
        },
        {
          id: 'content',
          h: 'Ownership of content',
          body: <p>All questions, passages, model answers, software, design and the Examstone name and logo belong to {SITE.legalName} or its licensors. Your own answers remain yours; you allow us to store and process them to mark them, show your progress and improve the service.</p>,
        },
        {
          id: 'availability',
          h: 'Availability',
          body: <p>We aim to keep Examstone available at all times, but it may be unavailable for maintenance or for reasons outside our control. We may add, change or remove features to improve the service, without reducing what a paid pass includes during its validity.</p>,
        },
        {
          id: 'liability',
          h: 'Limitation of liability',
          body: <p>Examstone is provided for practice. We do not guarantee that you will be selected in any exam. To the extent the law allows, our total liability to you for any claim is limited to the amount you paid for the purchase the claim relates to, and we are not liable for indirect losses.</p>,
        },
        {
          id: 'law',
          h: 'Governing law and disputes',
          body: <p>These terms are governed by the laws of India. Please contact us first so we can try to resolve any problem. Any dispute that cannot be settled will be subject to the jurisdiction of the courts of Uttar Pradesh, India.</p>,
        },
        {
          id: 'contact',
          h: 'Contact and complaints',
          body: <p>Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or call or WhatsApp <a href={`tel:+${SITE.phoneRaw}`}>{SITE.phone}</a>. We acknowledge complaints within 48 hours and aim to resolve them within 30 days.</p>,
        },
        {
          id: 'changes',
          h: 'Changes to these terms',
          body: <p>We may update these terms. The date at the top shows the latest version. Continuing to use Examstone after a change means you accept the updated terms.</p>,
        },
      ]}
    />
  )
}
