import { Fragment } from 'react'

// A tiny renderer for the postcard files: ## headings, > quotes, - and 1. lists,
// **bold**, *italic*, [links](url) and images: ![alt](src "caption"). Line breaks inside a paragraph are kept.
function inline(text: string, key: string) {
  const out: React.ReactNode[] = []
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*/g
  let last = 0, m: RegExpExecArray | null, i = 0
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index))
    if (m[1]) out.push(<a key={`${key}-${i++}`} href={m[2]} {...(m[2].startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}>{m[1]}</a>)
    else if (m[3]) out.push(<strong key={`${key}-${i++}`}>{m[3]}</strong>)
    else if (m[4]) out.push(<em key={`${key}-${i++}`}>{m[4]}</em>)
    last = re.lastIndex
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

function lines(text: string, key: string) {
  return text.split('\n').map((l, i, a) => <Fragment key={`${key}-l${i}`}>{inline(l, `${key}-${i}`)}{i < a.length - 1 && <br />}</Fragment>)
}

export function Prose({ text }: { text: string }) {
  const blocks = text.split(/\n{2,}/)
  return (
    <>
      {blocks.map((b, k) => {
        const key = `b${k}`
        const img = b.match(/^!\[([^\]]*)\]\((\S+)(?: "([^"]*)")?\)$/)
        if (img) return <figure key={key} className="prose-fig"><img src={img[2]} alt={img[1]} loading="lazy" />{img[3] && <figcaption>{img[3]}</figcaption>}</figure>
        if (b.startsWith('## ')) return <h2 key={key} className="head">{b.slice(3)}</h2>
        if (b.startsWith('> ')) return <blockquote key={key}>{lines(b.replace(/^> /gm, ''), key)}</blockquote>
        if (/^- /.test(b)) return <ul key={key}>{b.split('\n').map((l, i) => <li key={i}>{inline(l.replace(/^- /, ''), `${key}-${i}`)}</li>)}</ul>
        if (/^\d+\. /.test(b)) return <ol key={key}>{b.split('\n').map((l, i) => <li key={i}>{inline(l.replace(/^\d+\. /, ''), `${key}-${i}`)}</li>)}</ol>
        return <p key={key}>{lines(b, key)}</p>
      })}
    </>
  )
}
