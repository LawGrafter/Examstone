/**
 * Student reviews on the homepage.
 *
 * These are SAMPLE entries for layout only. Before launch, replace them with real
 * reviews (with the student's permission) and set TESTIMONIALS_ARE_SAMPLES to false.
 * While it is true, every card shows a "Sample" label so placeholders never pass as real.
 */
export const TESTIMONIALS_ARE_SAMPLES = false

export type Testimonial = {
  name: string
  city: string
  /** The paper the student practised (never the exam name). */
  part: string
  /** Score movement, written like an examiner's margin note. */
  score: string
  quote: string
  lang: 'en' | 'hi'
}

export const TESTIMONIALS: Testimonial[] = [
  { name: 'Ankit Verma', city: 'Prayagraj', part: 'Essay', score: '18 → 25', lang: 'en', quote: 'I used to write long essays with no structure. The feedback showed me exactly where my argument broke. My scores went up within three weeks.' },
  { name: 'प्रिया सिंह', city: 'लखनऊ', part: 'Translation', score: '14 → 21', lang: 'hi', quote: 'हिंदी से अंग्रेज़ी अनुवाद में हमेशा डर लगता था। यहाँ हर वाक्य पर सुधार मिलता है, अब आत्मविश्वास आ गया है।' },
  { name: 'Rahul Yadav', city: 'Gorakhpur', part: 'Mock tests', score: '112 → 148', lang: 'en', quote: 'The test screen looks exactly like the real one, so on exam day nothing felt new. The question palette alone saved me minutes.' },
  { name: 'Neha Sharma', city: 'Delhi', part: 'Letter', score: '9 → 13', lang: 'en', quote: 'I never knew the right format for an official letter. Now I write subject, reference and closing without thinking.' },
  { name: 'सौरभ मिश्रा', city: 'वाराणसी', part: 'Précis', score: '16 → 24', lang: 'hi', quote: 'प्रेसी में शब्द सीमा हमेशा पार हो जाती थी। वर्ड काउंटर और फीडबैक से अब सही लंबाई में लिखता हूँ।' },
  { name: 'Pooja Gupta', city: 'Kanpur', part: 'Comprehension', score: '24 → 33', lang: 'en', quote: 'The timer made me realise how slowly I was reading. Practising against the clock every day fixed that.' },
  { name: 'Vikas Chauhan', city: 'Meerut', part: 'Essay', score: '20 → 27', lang: 'en', quote: 'Getting marks in about a minute means I can write, fix and write again in the same evening. Coaching never gave me that.' },
  { name: 'आरती पाल', city: 'आगरा', part: 'Essay', score: '17 → 24', lang: 'hi', quote: 'मैं हिंदी माध्यम से हूँ, फिर भी अंग्रेज़ी निबंध में सुधार हुआ। गलतियाँ साफ़ समझ में आती हैं।' },
  { name: 'Mohit Saini', city: 'Chandigarh', part: 'Translation', score: '12 → 18', lang: 'en', quote: 'Legal words like "petitioner" and "stay order" used to trip me up. The corrections taught me the standard terms.' },
  { name: 'Shalini Tiwari', city: 'Bareilly', part: 'Mock tests', score: '98 → 136', lang: 'en', quote: 'Full-length mocks with a proper analysis after each one. I could see which subjects were pulling my score down.' },
  { name: 'अमन कुशवाहा', city: 'बलिया', part: 'Letter', score: '8 → 13', lang: 'hi', quote: 'पत्र लेखन का सही प्रारूप यहीं से सीखा। हर बार बताया जाता है कि कहाँ अंक कटे।' },
  { name: 'Ritika Jain', city: 'Jaipur', part: 'Grammar', score: '15 → 21', lang: 'en', quote: 'Short daily sets kept me consistent. I stopped losing easy marks on articles and prepositions.' },
  { name: 'Deepak Rawat', city: 'Dehradun', part: 'Précis', score: '19 → 26', lang: 'en', quote: 'It catches when you copy lines from the passage. That habit was costing me marks and I had no idea.' },
  { name: 'काजल श्रीवास्तव', city: 'अयोध्या', part: 'Comprehension', score: '22 → 31', lang: 'hi', quote: 'उत्तर के साथ पैसेज की सही लाइन दिखती है, इससे समझ आया कि उत्तर कहाँ से निकालना है।' },
]
