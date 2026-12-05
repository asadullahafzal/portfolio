import { profile } from "@/data/profile";
import Reveal from "@/components/motion/Reveal";
import SplitHeading from "@/components/motion/SplitHeading";
import AskAIButton from "@/components/chat/AskAIButton";
import { DownloadIcon, GitHubIcon, InstagramIcon, LinkedInIcon, LinktreeIcon, MailIcon } from "@/components/ui/Icons";
import ContactForm from "./ContactForm";

export default function Contact() {
  const links = [
    { href: `mailto:${profile.email}`, label: profile.email, Icon: MailIcon },
    { href: profile.socials.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
    { href: profile.socials.github, label: "GitHub", Icon: GitHubIcon },
    { href: profile.socials.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: profile.socials.linktree, label: "Linktree", Icon: LinktreeIcon },
  ];

  return (
    <section id="contact" className="relative scroll-mt-16 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-16">
        <Reveal className="card relative overflow-hidden px-6 py-12 sm:px-12 sm:py-16">
          <div aria-hidden className="absolute inset-0 -z-10">
          </div>

          <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <div>
              <p className="eyebrow mb-4">
                Get in touch
              </p>
              <SplitHeading className="text-[30px] font-black leading-tight text-ink xs:text-[40px] sm:text-[50px] md:text-[60px]">
                Contact.
              </SplitHeading>
              <p className="mt-5 text-lg text-muted">
                I&apos;m open to freelance projects and full-time roles. Tell me what you&apos;re working on and I&apos;ll get back to you.
              </p>

              <ul className="mt-8 space-y-3 text-sm">
                {links.map(({ href, label, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noopener" : undefined}
                      className="inline-flex items-center gap-3 text-muted transition hover:text-accent"
                    >
                      <span className="grid size-9 place-items-center rounded-full border border-line bg-surface/60">
                        <Icon width={16} height={16} />
                      </span>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href={profile.cv} download className="btn btn-ghost">
                  <DownloadIcon width={16} height={16} /> Download CV
                </a>
                <AskAIButton question="Is Asadullah available for hire?" />
              </div>
            </div>

            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
