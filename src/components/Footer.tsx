import { ExternalLink, Globe, Mail, MessageSquare } from "lucide-react";
import { Container } from "@/src/components/ui/Container";

const productLinks = ["Submersible Pumps", "Motor Solutions", "Service Plans", "After Sales"];
const companyLinks = ["About Us", "Infrastructure", "Global Presence", "Blog"];

export default function Footer() {
  return (
    <footer className="border-t border-[color:var(--border-dark)] bg-[color:var(--surface-dark)] text-[color:var(--text-dark-card)]">
      <Container className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.35em] text-[color:var(--accent)]">SLEKA Industries</p>
          <p className="max-w-sm text-sm leading-7 text-[color:var(--text-dark-card)]">
            17 Industrial Avenue, Kandla Port, Gujarat, India
          </p>
          <p className="text-sm leading-7">CIN: U29120GJ2025PTC012345</p>
          <p className="text-sm leading-7">+91 22 1234 5678</p>
          <p className="text-sm leading-7">sales@slekaindustries.com</p>
        </div>

        <div>
          <p className="mb-4 text-sm uppercase tracking-[0.35em] text-[color:var(--accent)]">Products</p>
          <ul className="space-y-3 text-sm text-[color:var(--text-dark-card)]">
            {productLinks.map((item) => (
              <li key={item}>
                <a href="#" className="transition hover:text-[color:var(--text-light)]">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 text-sm uppercase tracking-[0.35em] text-[color:var(--accent)]">Company</p>
          <ul className="space-y-3 text-sm text-[color:var(--text-dark-card)]">
            {companyLinks.map((item) => (
              <li key={item}>
                <a href="#" className="transition hover:text-[color:var(--text-light)]">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <p className="mb-4 text-sm uppercase tracking-[0.35em] text-[color:var(--accent)]">Connect</p>
          <div className="flex items-center gap-4 text-[color:var(--text-light)]">
            <a href="#" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--border-dark)] bg-[rgba(255,255,255,0.05)] transition hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]">
              <Globe size={18} />
            </a>
            <a href="#" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--border-dark)] bg-[rgba(255,255,255,0.05)] transition hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]">
              <ExternalLink size={18} />
            </a>
            <a href="#" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--border-dark)] bg-[rgba(255,255,255,0.05)] transition hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]">
              <Mail size={18} />
            </a>
            <a href="#" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--border-dark)] bg-[rgba(255,255,255,0.05)] transition hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]">
              <MessageSquare size={18} />
            </a>
          </div>
        </div>
      </Container>

      <div className="border-t border-[color:var(--border-dark)] py-6">
        <Container className="flex flex-col gap-3 text-sm text-[color:var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} SLEKA Industries. All rights reserved.</p>
          <p>Built for demanding submersible pump applications.</p>
        </Container>
      </div>
    </footer>
  );
}
