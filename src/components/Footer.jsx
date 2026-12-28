import { S } from "../settings";
import { Github, Linkedin, Instagram, Mail, Phone } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const links = [
    ["LinkedIn", S.linkedin, Linkedin],
    ["GitHub", S.github, Github],
    ["Instagram", S.instagram, Instagram],
    ["Email", S.email && `mailto:${S.email}`, Mail],
    ["Phone", S.phone && `tel:${S.phone}`, Phone],
  ].filter(([, url]) => url);

  return (
    <footer id="Contact" className="pt-10 text-center">
      <div className="flex flex-wrap justify-center gap-4 px-5">
        {links.map(([label, url, Icon]) => (
          <a
            key={label}
            href={url}
            target={url.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-indigo-600/30 transition"
          >
            <Icon className="w-5 h-5" />
          </a>
        ))}
      </div>
      <hr className="my-6 border-gray-400 opacity-15" />
      <span className="block text-sm pb-4 text-gray-400">
        © {currentYear} {S.name}. All Rights Reserved.
      </span>
    </footer>
  );
};

export default Footer;
