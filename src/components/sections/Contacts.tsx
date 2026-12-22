import type { Dictionary } from "@/i18n/dictionaries";
import { contactLinks } from "@/data/contacts";
import Reveal from "@/components/ui/Reveal";

export default function Contacts({ dictionary }: { dictionary: Dictionary }) {
  return (
    <section id="contact" className="content-section contact-section">
      <Reveal>
        <p className="eyebrow">{dictionary.contact.eyebrow}</p>
        <div className="contact-layout">
          <div>
            <h2 className="contact-title">{dictionary.contact.title}</h2>
            <p className="section-description contact-description">{dictionary.contact.description}</p>
            <a className="contact-cta" href="mailto:hello@example.com">{dictionary.contact.write}<span> ↗</span></a>
          </div>
          <div className="contact-links-wrap">
            <p className="eyebrow">{dictionary.contact.socials}</p>
            <div className="contact-links">
              {contactLinks.map((link) => (
                <a key={link.label} href={link.href} target={link.href.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer">
                  <span>{link.label}</span><span>{link.value} ↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
