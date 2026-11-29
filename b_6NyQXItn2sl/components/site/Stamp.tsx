export function Stamp({ word, art, size = 'md', fill = 'var(--peach)' }: { word: string; art: string; size?: 'md' | 'sm'; fill?: string }) {
  const sm = size === 'sm'
  return (
    <div aria-hidden="true" className="stamp" style={{ width: sm ? 62 : 86, height: sm ? 74 : 104 }}>
      <div style={{ background: fill }}>
        <img src={`/art/${art}.webp`} alt="" style={{ width: sm ? 32 : 46, height: sm ? 32 : 46 }} />
        <span style={{ fontSize: sm ? 7 : 9 }}>{word}</span>
      </div>
    </div>
  )
}
