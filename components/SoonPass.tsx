import { appLink, whatsappLink } from '@/lib/site'
import { MRP } from '@/lib/exams'

/**
 * Pricing stub for an exam whose pass is not on sale yet. Shows the durations the pass
 * will come in and the starting price of the live passes, with free registration as the CTA.
 */
export default function SoonPass({ exam, from = 299 }: { exam: string; from?: number }) {
  return (
    <div className="sp">
      <div className="sp-head">
        <div>
          <small>Pass launching</small>
          <p className="sp-soon">Soon</p>
        </div>
        <p className="sp-from">Live passes start at <b>₹{from}</b><s>₹{MRP[0]}</s><span>for 1 month</span></p>
      </div>
      <ol className="sp-steps" aria-label="How it works">
        <li><b>Register for free</b><span>Takes a minute, no card needed</span></li>
        <li><b>Get the launch message</b><span>On WhatsApp and email</span></li>
        <li><b>Practise in the app</b><span>1, 2 or 3 month pass</span></li>
      </ol>
      <a className="btn btn-sun sp-cta" href={appLink('/signup')}>Register for free</a>
      <a className="sp-wa" href={whatsappLink(`Hi, please tell me when the ${exam} pass opens on Examstone.`)}>Or ask us on WhatsApp</a>
    </div>
  )
}
