# Examstone blog posts

Each post is one Markdown file in this folder. The file name is the address:
`allahabad-high-court-ro-aro-essay-writing.md` → `https://examstone.com/blog/allahabad-high-court-ro-aro-essay-writing/`.

Push a new file to GitHub and Railway rebuilds the site: the post appears on /blog/, in the sitemap and
in Google's structured data automatically. A file whose name starts with `_` is a draft and is not published.

## Header (front matter)

```yaml
---
title: Allahabad High Court RO/ARO Essay Writing 2026   # page heading (H1)
seoTitle: Allahabad HC RO/ARO Essay: Format and Topics   # Google title, under 49 characters (" | Examstone" is added)
description: One line for Google, 155 characters at most.
summary: Two sentences that answer the main question. Shown at the top and used by AI answers.
date: 2026-12-20        # first published
updated: 2026-12-20     # change whenever the post is edited
exam: allahabad-high-court-ro-aro   # a slug from lib/exams.ts, or general
skill: Essay            # Essay, Précis, Letter, Comprehension, Translation, Mock tests, Guide
cover: "Essay"          # optional: 1–2 words written large on the card (defaults to skill)
marks: "30 marks"       # optional: marks badge on the card
practice: /practice/essay-writing/  # practice page promoted in the side box
source:
  label: Advertisement No. 02/2026
  url: https://www.allahabadhighcourt.in/...
faqs:
  - q: A question students search for?
    a: A direct answer in one to three sentences.
---
```

## Writing rules

- Facts (marks, word limits, posts, dates) must match the exam page and the official notice. Link the notice in `source`.
- Use `##` for main sections (they become the "On this page" list) and `###` inside them.
- Tables are fine (`| a | b |`). Keep paragraphs short.
- Do not mention prices. Link to the practice page and the exam guide instead.
- Model answers and sample passages must be original, never copied from coaching books or past papers.
