import { SplitHeading, Reveal } from './Reveal.jsx'
import { profile } from '../data.js'

export default function Contact() {
  return (
    <footer id="contact" className="contact section">
      <div className="wrap">
        <Reveal as="p" className="eyebrow">Contact</Reveal>
        <SplitHeading as="h2" className="display h2" text="Let’s talk about what you’re building." />
        <Reveal>
          <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
        </Reveal>
        <div className="foot">
          <span>© {new Date().getFullYear()} {profile.name} · {profile.location}</span>
          <ul>
            {profile.links.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
