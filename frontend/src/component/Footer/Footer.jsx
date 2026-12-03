
import { STORE_INFO } from "../Constant/constant";
import "./Footer.css";

const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/bewket27dev" },
  { label: "Instagram", href: "https://www.instagram.com/bewket.sr/" },
  { label: "Telegram", href: "https://t.me/bewket1500671" },
  { label: "TikTok", href: "https://www.tiktok.com/@beki_s2727" },
  { label: "X", href: "https://x.com/bewket-mengie" },
];

function SocialIcon({ name }) {
  const iconProps = {
    className: "social-icon",
    viewBox: "0 0 20 20",
    "aria-hidden": true,
    focusable: "false",
  };

  switch (name) {
    case "Facebook":
      return (
        <svg {...iconProps}>
          <path d="M11.5 17v-6h2l.3-2.4h-2.3V7.1c0-.7.2-1.1 1.2-1.1H14V3.9c-.2 0-1-.1-1.9-.1-1.9 0-3.2 1.2-3.2 3.3v1.5H7v2.4h1.9v6h2.6Z" />
        </svg>
      );
    case "Instagram":
      return (
        <svg {...iconProps} fill="none" stroke="currentColor" strokeWidth="1.7">
          <rect x="2.5" y="2.5" width="15" height="15" rx="4" />
          <circle cx="10" cy="10" r="3.5" />
          <circle cx="14.8" cy="5.4" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case "Telegram":
      return (
        <svg {...iconProps}>
          <path d="M18 3 2 9.5l5.8 1.9L15 6l-5.3 6.4.2 4.1 3-3.1 3.8 2.8L18 3Z" />
        </svg>
      );
    case "TikTok":
      return (
        <svg {...iconProps}>
          <path d="M12.1 2h2.7c.2 2 1.3 3.3 3.2 3.5v2.7a8.6 8.6 0 0 1-3.2-.9v5.9a5.4 5.4 0 1 1-5.4-5.4c.4 0 .8 0 1.2.1v2.9a2.6 2.6 0 1 0 1.5 2.4V2Z" />
        </svg>
      );
    case "X":
      return (
        <svg {...iconProps}>
          <path d="M3 2h4.5l9.5 16h-4.5L3 2Zm.3 16 5.8-6.8 1.4 2.3L6.2 18H3.3Zm8.2-10.2 1.5 2.4L17 6.1V2.8l-5.5 5Z" />
        </svg>
      );
    default:
      return null;
  }
}

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="store-footer">
      <div className="footer-content">
        <div>
          <h2>{STORE_INFO.name}</h2>
          <p>{STORE_INFO.description}</p>
        </div>

        <div className="footer-links">
          <a href="#top">Back to Top</a>
          <a href="mailto:support@example.com">Contact</a>
        </div>

        <nav className="footer-social" aria-label="Social media">
          <h3>Follow us</h3>
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <SocialIcon name={link.label} />
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="footer-bottom">
        <p>
          © {year} {STORE_INFO.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
