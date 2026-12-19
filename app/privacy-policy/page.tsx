import type { Metadata } from 'next'
import { withSocial } from '@/lib/social'
import LegalPage from '@/components/LegalPage'
import { SITE } from '@/lib/site'

export const metadata: Metadata = withSocial({
  title: 'Privacy Policy',
  description: 'How Examstone (Atvicon Technologies) collects, uses and protects your personal data, and your rights under Indian law.',
  alternates: { canonical: '/privacy-policy/' },
}, '/privacy-policy/')

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy policy"
      lede="What we collect when you use Examstone, why we collect it, who helps us process it, and how you can see, correct or delete it."
      updated="19 December 2026"
      facts={[
        ['Never sold', 'your data is not sold or rented'],
        ['No card data', 'payments are handled by Razorpay'],
        ['Your answers', 'used only to mark them and show progress'],
        ['Delete anytime', 'ask us to erase your account'],
      ]}
      sections={[
        {
          id: 'who',
          h: 'Who we are',
          body: <p>Examstone is a brand of <strong>{SITE.legalName}</strong> (GSTIN {SITE.gstin}), a proprietorship based in India. In this policy, &ldquo;we&rdquo; and &ldquo;us&rdquo; mean {SITE.legalName}, and &ldquo;you&rdquo; means anyone who visits examstone.com or uses the Examstone app. This policy follows the Information Technology Act, 2000 and its rules, and the Digital Personal Data Protection Act, 2023.</p>,
        },
        {
          id: 'collect',
          h: 'What we collect',
          body: (
            <ul>
              <li><strong>Account details:</strong> your name, email address and mobile number, and your Google account name and email if you sign in with Google.</li>
              <li><strong>Exam preferences:</strong> the exams you are preparing for and your language choice.</li>
              <li><strong>Your practice work:</strong> mock test answers, essays, précis, letters, translations and comprehension answers you submit, and the scores and feedback they receive.</li>
              <li><strong>Payment records:</strong> the plan bought, amount, date and payment ID. Card, UPI and bank details are entered on Razorpay&apos;s secure page and are never seen or stored by us.</li>
              <li><strong>Technical data:</strong> device and browser type, IP address, pages visited and error logs, used to keep the service working and secure.</li>
            </ul>
          ),
        },
        {
          id: 'use',
          h: 'How we use it',
          body: (
            <ul>
              <li>To create your account, sign you in and give you access to what you bought.</li>
              <li>To mark your answers, show your scores, progress and rank, and suggest what to practise next.</li>
              <li>To process payments, issue GST invoices and handle refunds.</li>
              <li>To send you messages about your account, purchases and practice, by email, SMS or WhatsApp. You can stop non-essential messages at any time.</li>
              <li>To fix problems, prevent fraud and account sharing, and improve our questions and marking.</li>
              <li>To meet legal, tax and accounting duties.</li>
            </ul>
          ),
        },
        {
          id: 'ai',
          h: 'AI evaluation of your answers',
          body: <p>When you submit a written answer, its text is sent to our AI service provider to be marked against the exam&apos;s scheme. We send only the answer and the question, not your name, email or phone number. Our provider processes it to return the evaluation and does not use it to train its models under our agreement with it.</p>,
        },
        {
          id: 'share',
          h: 'Who we share it with',
          body: (
            <>
              <p>We do not sell or rent your personal data. We share it only with service providers that help us run Examstone, and only what each needs:</p>
              <ul>
                <li>Cloud hosting and database providers, which store your account and practice data.</li>
                <li>Razorpay, which processes payments.</li>
                <li>An AI provider, which marks written answers.</li>
                <li>Email, SMS and WhatsApp messaging providers, which deliver our messages.</li>
              </ul>
              <p>Some of these providers may store or process data outside India, under safeguards that keep it protected. We may also disclose data when the law or a government authority requires it.</p>
            </>
          ),
        },
        {
          id: 'cookies',
          h: 'Cookies',
          body: <p>We use cookies and similar storage to keep you signed in, remember your settings and understand how the site is used. To understand how the site is used, we use Google Analytics through Google Tag Manager, which sets its own cookies and shares usage data (such as pages visited and device type) with Google. You can clear or block cookies in your browser, but you may then need to sign in again and some features may not work.</p>,
        },
        {
          id: 'keep',
          h: 'How long we keep it',
          body: <p>We keep your account and practice data while your account is active. If you ask us to delete your account, we erase your personal data within 30 days, except payment and invoice records, which we must keep for up to 8 years under tax law.</p>,
        },
        {
          id: 'security',
          h: 'How we protect it',
          body: <p>Data is sent over encrypted HTTPS connections, access to our systems is limited to people who need it, and passwords are stored only in protected form. No system is completely secure, so please keep your password private and tell us at once if you think your account has been used by someone else.</p>,
        },
        {
          id: 'rights',
          h: 'Your rights',
          body: (
            <>
              <p>You can ask us to:</p>
              <ul>
                <li>tell you what personal data we hold about you and how it is used;</li>
                <li>correct or update it;</li>
                <li>erase it and close your account;</li>
                <li>withdraw consent for messages or other optional uses;</li>
                <li>nominate another person to act for you in case of death or incapacity.</li>
              </ul>
              <p>Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> from your registered email address. We may ask you to confirm your identity first.</p>
            </>
          ),
        },
        {
          id: 'children',
          h: 'Children',
          body: <p>Examstone is meant for people aged 18 and above. If you are under 18, use it only with the consent and supervision of a parent or guardian. If we learn that we hold a child&apos;s data without that consent, we will delete it.</p>,
        },
        {
          id: 'complaints',
          h: 'Complaints',
          body: (
            <>
              <p>For any complaint about your personal data or this policy, contact us:</p>
              <ul>
                <li>Email <a href={`mailto:${SITE.email}?subject=Complaint`}>{SITE.email}</a> with the subject &ldquo;Complaint&rdquo;</li>
                <li>Phone or WhatsApp <a href={`tel:+${SITE.phoneRaw}`}>{SITE.phone}</a></li>
              </ul>
              <p>We acknowledge complaints within 48 hours and aim to resolve them within 30 days.</p>
            </>
          ),
        },
        {
          id: 'changes',
          h: 'Changes to this policy',
          body: <p>We may update this policy. The date at the top shows the latest version, and we will tell you by email or in the app about any important change.</p>,
        },
      ]}
    />
  )
}
