export function WipBadge() {
  return (
    <span style={{ display: 'inline-flex', gap: 6, alignItems: 'center', padding: '5px 11px', borderRadius: 999, background: '#171411', color: '#F7E3B8', letterSpacing: '0.12em', fontSize: 11 }}>
      <svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l7 18H5z" fill="#C4622D" /><path d="M8.5 12h7M7.2 16h9.6" stroke="#FFF7EE" strokeWidth="2" /><rect x="3" y="20" width="18" height="2.5" rx="1" fill="#C4622D" /></svg>
      WORK IN PROGRESS
    </span>
  )
}

export function AppProgress() {
  const steps = [['DONE', 'The idea'], ['DONE', 'Built the thing'], ['HAPPENING NOW', 'Inner circle testing'], ['NEXT', 'The App Store']]
  return (
    <ol aria-label="Where the app is at" className="g4" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
      {steps.map(([k, v], i) => (
        <li key={v} style={{ padding: '16px 18px', borderRadius: 20, fontSize: 15, background: i === 2 ? '#B4532A' : i === 3 ? 'transparent' : 'var(--card)', color: i === 2 ? '#FFF7EE' : undefined, border: i === 3 ? '1.5px dashed var(--quiet)' : undefined }}>
          <span style={{ display: 'block', fontSize: 12, letterSpacing: '0.14em', opacity: i === 2 ? 0.85 : 1 }} className={i === 2 ? undefined : 'quiet'}>{k}</span>
          <span className="head">{v}</span>
        </li>
      ))}
    </ol>
  )
}

export const Stripe = () => <div aria-hidden="true" style={{ height: 14, background: 'repeating-linear-gradient(-45deg, #B89050 0 18px, #171411 18px 36px)' }} />
