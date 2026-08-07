import {
  EnvelopeSimpleIcon,
  GithubLogoIcon,
  LinkedinLogoIcon,
  XLogoIcon,
} from "@phosphor-icons/react";

interface SocialsProps {
  email?: string;
  github?: string;
  linkedin?: string;
  xcom?: string;
}

const Socials = ({ email = "", github = "", linkedin = "", xcom = "" }: SocialsProps) => {
  // `external` controls target/rel - the mailto link must not open a new tab.
  const links = [
    { Icon: LinkedinLogoIcon, external: true, href: linkedin, label: "LinkedIn" },
    { Icon: GithubLogoIcon, external: true, href: github, label: "GitHub" },
    { Icon: XLogoIcon, external: true, href: xcom, label: "X" },
    {
      Icon: EnvelopeSimpleIcon,
      external: false,
      href: email && !email.startsWith("mailto:") ? `mailto:${email}` : email,
      label: "Email",
    },
  ].filter((link) => link.href !== "");

  return (
    <nav aria-label="Social links" className="flex items-center gap-3">
      {links.map(({ Icon, external, href, label }) => (
        <a
          aria-label={label}
          className="social-btn"
          href={href}
          key={label}
          rel={external ? "noopener noreferrer" : undefined}
          target={external ? "_blank" : undefined}
        >
          <Icon size={26} />
          <span aria-hidden="true" className="tooltip">
            {label}
          </span>
        </a>
      ))}
    </nav>
  );
};

export default Socials;
