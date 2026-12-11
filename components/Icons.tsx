import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faDiscord, faLinkedin, faXTwitter } from "@fortawesome/free-brands-svg-icons";

const map = { github: faGithub, x: faXTwitter, discord: faDiscord, linkedin: faLinkedin } as const;

export function BrandIcon({ name, className }: { name: keyof typeof map; className?: string }) {
  return <FontAwesomeIcon icon={map[name]} className={className} fixedWidth />;
}
