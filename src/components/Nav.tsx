import GlassSurface from "./GlassSurface";

const NAV_LINKS = [
  { href: "/#home", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#education", label: "Education" },
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/#photos", label: "Photos" },
  { href: "/#expertise", label: "Expertise" },
  { href: "/models", label: "3D Models" },
];

export default function Nav() {
  return (
    <nav className="sticky top-0 z-50 w-full px-4 pt-4 sm:px-6">
      <GlassSurface
        width="100%"
        height={64}
        borderRadius={32}
        backgroundOpacity={0.15}
        className="bg-white/10 border border-white/10 shadow-lg shadow-black/50"
      >
        <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-zinc-300 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </GlassSurface>
    </nav>
  );
}
