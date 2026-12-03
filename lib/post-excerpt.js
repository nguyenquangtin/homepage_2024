// Builds the one-line preview for a Coder Horizon post from its RSS item.
// Substack puts the subtitle in `contentSnippet`; a few posts have a generic
// subtitle or Substack's subscribe boilerplate there instead, so those fall
// back to the first real paragraph of the article body.
const BOILERPLATE = [
  /^thanks for reading coder horizon!?(\s*subscribe[^.]*\.)?/i,
  /^insights from silicon valley insider/i
]

// Leading emoji (and the space after it) at the start of a post body
const LEADING_EMOJI = /^(?:[\p{Extended_Pictographic}‍️]+\s*)+/u

const clean = text =>
  BOILERPLATE.reduce((t, re) => t.replace(re, ''), (text || '').trim())
    .trim()
    .replace(LEADING_EMOJI, '')
    .trim()

export const postExcerpt = (item, max = 200) => {
  const subtitle = clean(item.contentSnippet)
  if (subtitle) return subtitle.slice(0, max)
  // First non-empty paragraph of the body
  const body = (item['content:encodedSnippet'] || '')
    .split('\n')
    .map(clean)
    .find(Boolean)
  return (body || '').slice(0, max)
}
