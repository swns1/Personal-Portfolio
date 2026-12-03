import { profile } from "@/content/profile";

export function SiteFooter() {
  return (
    <footer id="contact" tabIndex={-1}>
      <div className="wrap footer-grid">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Get in touch.</h2>
          <a className="email" href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
        <nav aria-label="Contact links">
          <a href={profile.github}>GitHub</a>
          <a href={profile.linkedin}>LinkedIn</a>
          <a href={profile.resume} download>Download résumé</a>
        </nav>
      </div>
    </footer>
  );
}
