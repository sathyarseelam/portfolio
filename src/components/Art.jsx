// Image slot. Shows the real image if provided; otherwise a generated,
// clearly-labelled placeholder so nothing is mistaken for real work.
const PALETTE = {
  ink: ['#d9c9a8', '#c8623f', '#7d8f6a'],
  clay: ['#1d1b18', '#f4efe6', '#d9c9a8'],
  sage: ['#1d1b18', '#f4efe6', '#d9c9a8'],
  sand: ['#c8623f', '#1d1b18', '#7d8f6a'],
}

export default function Art({ tone = 'ink', image, alt = '', seed = 0, label = 'Image placeholder' }) {
  if (image) {
    return (
      <div className="art real">
        <img src={image} alt={alt} loading="lazy" />
      </div>
    )
  }
  const p = PALETTE[tone] || PALETTE.ink
  const r = (n) => {
    const x = Math.sin((seed + 1) * 997 + n * 131) * 10000
    return x - Math.floor(x)
  }
  return (
    <div className={`art ${tone}`} role="img" aria-label={label}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <circle cx={60 + r(1) * 280} cy={60 + r(2) * 180} r={60 + r(3) * 70} fill={p[0]} />
        <circle cx={60 + r(4) * 280} cy={60 + r(5) * 180} r={34 + r(6) * 56} fill={p[1]} opacity="0.92" />
        <circle cx={60 + r(7) * 280} cy={60 + r(8) * 180} r={50 + r(9) * 60} fill="none" stroke={p[2]} strokeWidth="2" />
        <circle cx={30 + r(10) * 340} cy={30 + r(11) * 240} r="7" fill={p[2]} />
      </svg>
      <span className="art-label">{label}</span>
    </div>
  )
}
