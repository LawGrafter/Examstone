/** SEO info boxes under each home page section. Facts must match lib/exams.ts and the 2026 notifications. */
export type SeoBoxData = {
  icon: 'mock' | 'paper' | 'essay' | 'precis' | 'reading' | 'translate' | 'letter'
  title: string
  facts: [value: string, label: string][]
  text: string
  tags: string[]
}

export const SEO: Record<string, SeoBoxData> = {
  stage1: {
    icon: 'mock',
    title: 'Online mock tests for High Court exams',
    facts: [['200', 'questions in a Stage 1 mock'], ['2', 'languages, Hindi and English']],
    text: 'Online mock tests for the Allahabad High Court RO/ARO and Delhi High Court PA/SPA exams, on the latest pattern. Stage 1 papers have 200 questions across general knowledge, current affairs, UP GK, Hindi, English, computer awareness, reasoning and maths, with negative marking as in the real exam. Every test is available in Hindi and English, can be paused and resumed, and ends with explanations, a wrong-answer list and your rank on the leaderboard.',
    tags: ['Negative marking', 'Pause and resume', 'Explanations', 'Leaderboard rank'],
  },
  stage2: {
    icon: 'paper',
    title: 'Descriptive paper practice',
    facts: [['5', 'written sections to practise'], ['150', 'marks in the RO/ARO paper']],
    text: 'Descriptive paper practice for court recruitment exams, covering every written section: essay writing, précis writing, comprehension, Hindi–English translation and official letter writing. You type your answer as you would in a computer-based exam, and AI evaluation returns marks with written feedback, so you can practise a new topic every day instead of waiting days for a teacher to check your copy.',
    tags: ['Essay', 'Précis', 'Comprehension', 'Translation', 'Letter'],
  },
  marking: {
    icon: 'essay',
    title: 'Essay writing practice',
    facts: [['4', 'marking criteria'], ['30 / 40', 'marks in RO/ARO and PA/SPA']],
    text: 'Essay writing practice for RO/ARO and PA/SPA exams. Choose a topic on law and governance, technology, environment, economy or social issues, write within the word and time limit, and get marks on conceptual accuracy, relevance, structure and language, with notes on what to add or cut. Every score is saved, so you can see your essays improve topic by topic.',
    tags: ['Law and governance', 'Technology', 'Environment', 'Economy', 'Social issues'],
  },
  precis: {
    icon: 'precis',
    title: 'Précis writing practice online',
    facts: [['1/3', 'of the passage length'], ['30', 'marks in the RO/ARO paper']],
    text: 'Précis writing practice online with exam-length passages. The evaluation checks your word count against the one-third rule, whether the central ideas survive, whether any sentence is copied from the passage, and whether your title fits. It is the quickest way to learn the précis format that court exams mark strictly.',
    tags: ['Word count', 'Meaning kept', 'Copied lines', 'Title'],
  },
  comprehension: {
    icon: 'reading',
    title: 'Comprehension practice for High Court exams',
    facts: [['15', 'minute timer per passage'], ['40', 'marks in the RO/ARO paper']],
    text: 'Comprehension practice for High Court exams, with legal and general passages, multiple-choice questions, a 15-minute timer and a 40-mark scheme, as in the AHC RO/ARO Stage 2 paper. After each attempt you see which questions you missed and the exact line of the passage that holds each answer.',
    tags: ['Legal passages', 'General passages', 'Answer lines shown'],
  },
  translation: {
    icon: 'translate',
    title: 'Hindi–English legal translation practice',
    facts: [['2', 'directions, scored separately'], ['25 + 25', 'marks in the RO/ARO paper']],
    text: 'Hindi to English and English to Hindi translation practice built on court and legal passages. Each answer is checked for legal terminology, meaning, grammar and natural phrasing, with separate analytics for each direction and a library of tough legal words to revise before the exam.',
    tags: ['Legal terms', 'Meaning', 'Grammar', 'Tough words library'],
  },
  letter: {
    icon: 'letter',
    title: 'Official letter writing practice',
    facts: [['8', 'format parts checked'], ['15', 'marks in the PA/SPA paper']],
    text: "Official letter writing practice for the Delhi High Court PA/SPA paper and other court exams. The evaluation checks the format of a government letter part by part, from the sender's address and date to the complimentary close and designation, then marks the tone, content and language of the body.",
    tags: ['Format', 'Tone', 'Content', 'Language'],
  },
}
