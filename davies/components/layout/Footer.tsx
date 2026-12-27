import { CalendarDays, CodeXml, ContactRound, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-gray-200 px-6 py-6 text-sm text-gray-500">
      <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-6">
        <p>© Davies Gotosa</p>
        <nav aria-label="Social links" className="flex items-center gap-4">
          <a
            href="https://github.com/daviesgotosa"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="transition-colors hover:text-gray-900"
          >
            <CodeXml aria-hidden="true" size={18} />
          </a>
          <a
            href="mailto:daviess.gotosa@gmail.com"
            aria-label="Email"
            className="transition-colors hover:text-gray-900"
          >
            <Mail aria-hidden="true" size={18} />
          </a>
          <a
            href="https://calendly.com/daviess-gotosa"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Calendly"
            className="transition-colors hover:text-gray-900"
          >
            <CalendarDays aria-hidden="true" size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/davies-gotosa/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="transition-colors hover:text-gray-900"
          >
            <ContactRound aria-hidden="true" size={18} />
          </a>
        </nav>
      </div>
    </footer>
  );
}
